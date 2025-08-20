from django.urls import path
from . import api_views

urlpatterns = [
    path('posts/<slug:slug>/like/', api_views.toggle_like, name='api_toggle_like'),
    path('posts/', api_views.PostListAPIView.as_view(), name='api_post_list'),
    path('posts/<slug:slug>/', api_views.PostDetailAPIView.as_view(), name='api_post_detail'),
    path('categories/', api_views.CategoryListAPIView.as_view(), name='api_category_list'),
    path('tags/', api_views.TagListAPIView.as_view(), name='api_tag_list'),
]