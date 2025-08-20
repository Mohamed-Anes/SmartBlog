from django import forms
from crispy_forms.helper import FormHelper
from crispy_forms.layout import Submit, Layout, Field, Div, HTML
from crispy_forms.bootstrap import FormActions
from .models import Post, Comment


class PostForm(forms.ModelForm):
    publish_now = forms.BooleanField(required=False, initial=False)

    class Meta:
        model = Post
        fields = [
            'title', 'content', 'excerpt', 'category', 'tags', 'featured_image', 'meta_title', 'meta_description',
        ]

        widgets = {
            'tags': forms.CheckboxSelectMultiple(),
            'excerpt': forms.Textarea(attrs={'rows': 3}),
            'meta_title': forms.TextInput(attrs={'maxlength': 60}),
            'meta_description': forms.TextInput(attrs={'maxlength': 160}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.helper = FormHelper()
        self.helper.form_method = 'post'
        self.helper.form_enctype = 'multipart/form-data'

        self.helper.layout = Layout(
            Div(
                Field('title', css_class='w-full'),
                css_class='mb-4'
            ),
            Div(
                Field('content', css_class='w-full'),
                css_class='mb-4'
            ),
            Div(
                Field('excerpt', css_class='w-full'),
                css_class='mb-4'
            ),
            Div(
                Field('category', css_class='w-full'),
                Field('tags', css_class='w-full mt-2'),
                css_class='mb-4 grid grid-cols-1 md:grid-cols-2 gap-4'
            ),
            Div(
                Field('featured_image', css_class='w-full'),
                css_class='mb-4'
            ),
            Div(
                HTML('<h3 class="text-lg font-semibold mb-2">SEO Settings</h3>'),
                Field('meta_title', css_class='w-full'),
                Field('meta_description', css_class='w-full mt-2'),
                css_class='mb-4'
            ),
            Div(
                Field('publish_now', css_class='mr-2'),
                css_class='mb-4'
            ),
            FormActions(
                Submit('submit', 'Save Post', css_class='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded'),
            ),
        )


class CommentForm(forms.ModelForm):
    class Meta:
        model = Comment
        fields = ['content',]

        widgets = {
            'content': forms.Textarea(
                attrs={
                    'rows': 4,
                    'placeholder': 'Write your comment...',
                    'class': 'w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500',
                })
            }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.helper = FormHelper()
        self.helper.form_method = 'post'
        self.helper.layout = Layout(
            Field('content'),
            Submit('submit', 'Add Comment', css_class='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded mt-2')
        )



