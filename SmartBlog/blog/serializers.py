from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Post, Category, Tag, Comment, Like

User = get_user_model()

class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'profile_picture', 'is_verified_author']

class CategorySerializer(serializers.ModelSerializer):
    post_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'color', 'post_count']
    
    def get_post_count(self, obj):
        return obj.posts.filter(status='published').count()

class TagSerializer(serializers.ModelSerializer):
    post_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Tag
        fields = ['id', 'name', 'slug', 'post_count']
    
    def get_post_count(self, obj):
        return obj.posts.filter(status='published').count()

class CommentSerializer(serializers.ModelSerializer):
    author = AuthorSerializer(read_only=True)
    replies = serializers.SerializerMethodField()
    
    class Meta:
        model = Comment
        fields = ['id', 'content', 'author', 'created_at', 'replies']
    
    def get_replies(self, obj):
        if obj.comment_set.exists():
            return CommentSerializer(
                obj.comment_set.filter(is_approved=True), 
                many=True
            ).data
        return []

class PostListSerializer(serializers.ModelSerializer):
    author = AuthorSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    like_count = serializers.SerializerMethodField()
    comment_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Post
        fields = [
            'id', 'title', 'slug', 'excerpt', 'featured_image',
            'author', 'category', 'tags', 'created_at', 'published_at',
            'reading_time', 'view_count', 'like_count', 'comment_count'
        ]
    
    def get_like_count(self, obj):
        return obj.likes.count()
    
    def get_comment_count(self, obj):
        return obj.comments.filter(is_approved=True).count()

class PostDetailSerializer(PostListSerializer):
    comments = serializers.SerializerMethodField()
    related_posts = serializers.SerializerMethodField()
    
    class Meta(PostListSerializer.Meta):
        fields = PostListSerializer.Meta.fields + [
            'content', 'meta_title', 'meta_description', 
            'comments', 'related_posts'
        ]
    
    def get_comments(self, obj):
        comments = obj.comments.filter(
            is_approved=True, 
            parent=None
        ).order_by('created_at')
        return CommentSerializer(comments, many=True).data
    
    def get_related_posts(self, obj):
        related = Post.objects.filter(
            category=obj.category,
            status='published'
        ).exclude(pk=obj.pk)[:3]
        return PostListSerializer(related, many=True).data

# Alias for backwards compatibility
PostSerializer = PostListSerializer