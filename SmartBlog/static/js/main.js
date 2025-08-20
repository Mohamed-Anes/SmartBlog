// Main JavaScript file for the blog platform

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeSearch();
    initializeLikeButtons();
    initializeCommentForms();
    initializeImageLazyLoading();
});

// Search functionality
function initializeSearch() {
    const searchForm = document.querySelector('form[action*="search"]');
    const searchInput = searchForm?.querySelector('input[name="q"]');
    
    if (searchInput) {
        // Add search suggestions (placeholder for future enhancement)
        searchInput.addEventListener('input', debounce(function(e) {
            const query = e.target.value.trim();
            if (query.length > 2) {
                // Future: Implement search suggestions
                console.log('Search query:', query);
            }
        }, 300));
    }
}

// Like button functionality
function initializeLikeButtons() {
    const likeButtons = document.querySelectorAll('[data-post-slug]');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const slug = this.dataset.postSlug;
            const isLiked = this.classList.contains('text-red-600');
            
            // Add loading state
            const originalContent = this.innerHTML;
            this.innerHTML = '<div class="loading"></div>';
            this.disabled = true;
            
            fetch(`/api/posts/${slug}/like/`, {
                method: 'POST',
                headers: {
                    'X-CSRFToken': getCsrfToken(),
                    'X-Requested-With': 'XMLHttpRequest'
                }
            })
            .then(response => response.json())
            .then(data => {
                const likeCount = this.querySelector('#like-count') || 
                                 this.querySelector('.like-count');
                
                if (likeCount) {
                    likeCount.textContent = data.like_count;
                }
                
                // Update button state
                if (data.liked) {
                    this.classList.remove('bg-gray-100', 'text-gray-600');
                    this.classList.add('bg-red-100', 'text-red-600');
                    
                    const svg = this.querySelector('svg');
                    if (svg) svg.setAttribute('fill', 'currentColor');
                    
                    const text = this.querySelector('span:last-child');
                    if (text) text.textContent = 'Liked';
                } else {
                    this.classList.remove('bg-red-100', 'text-red-600');
                    this.classList.add('bg-gray-100', 'text-gray-600');
                    
                    const svg = this.querySelector('svg');
                    if (svg) svg.setAttribute('fill', 'none');
                    
                    const text = this.querySelector('span:last-child');
                    if (text) text.textContent = 'Like';
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showNotification('Error updating like status', 'error');
            })
            .finally(() => {
                this.innerHTML = originalContent;
                this.disabled = false;
            });
        });
    });
}

// Comment form functionality
function initializeCommentForms() {
    const commentForms = document.querySelectorAll('form[action*="comment"]');
    
    commentForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const textarea = form.querySelector('textarea');
            const submitBtn = form.querySelector('button[type="submit"]');
            
            if (textarea.value.trim().length < 3) {
                e.preventDefault();
                showNotification('Comment must be at least 3 characters long', 'error');
                return;
            }
            
            // Add loading state
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Adding...';
            }
        });
    });
}

// Lazy loading for images
function initializeImageLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function getCsrfToken() {
    const token = document.querySelector('[name=csrfmiddlewaretoken]');
    return token ? token.value : '';
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
        type === 'error' ? 'bg-red-100 text-red-700 border border-red-300' :
        type === 'success' ? 'bg-green-100 text-green-700 border border-green-300' :
        'bg-blue-100 text-blue-700 border border-blue-300'
    }`;
    
    notification.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" 
                    class="ml-4 text-gray-400 hover:text-gray-600">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Reading progress indicator
function initializeReadingProgress() {
    const article = document.querySelector('article');
    if (!article) return;
    
    const progressBar = document.createElement('div');
    progressBar.className = 'fixed top-0 left-0 w-full h-1 bg-blue-500 z-50 transform origin-left scale-x-0 transition-transform duration-150';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = scrollTop / docHeight;
        
        progressBar.style.transform = `scaleX(${Math.min(scrollPercent, 1)})`;
    });
}

// Initialize reading progress on post detail pages
if (document.querySelector('article')) {
    initializeReadingProgress();
}