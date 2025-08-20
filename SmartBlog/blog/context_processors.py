from .models import Category, Tag

def blog_context(request):
    """Add blog-related context to all templates"""
    categories = Category.objects.all()[:10]  # Limit for performance
    popular_tags = Tag.objects.all()[:15]  # You can add ordering by post count later
    
    return {
        'categories': categories,
        'popular_tags': popular_tags,
    }