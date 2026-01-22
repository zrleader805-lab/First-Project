// Preloader
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 800);
    }
});

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    if (themeToggle) {
        if (theme === 'dark') {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.setAttribute('aria-label', 'Switch to light theme');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            themeToggle.setAttribute('aria-label', 'Switch to dark theme');
        }
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

// Initialize theme
const savedTheme = localStorage.getItem('theme') || 
                  (prefersDarkScheme.matches ? 'dark' : 'light');
setTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
}

// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mobileToggle.contains(e.target) && 
            !navMenu.contains(e.target) && 
            navMenu.classList.contains('active')) {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// Search Toggle
const searchToggle = document.getElementById('searchToggle');
const searchBox = document.getElementById('searchBox');

if (searchToggle && searchBox) {
    searchToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        searchBox.classList.toggle('active');
        
        // Close mobile menu if open
        if (mobileToggle && mobileToggle.classList.contains('active')) {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Focus on search input
        const searchInput = searchBox.querySelector('.search-input');
        if (searchInput && searchBox.classList.contains('active')) {
            setTimeout(() => {
                searchInput.focus();
            }, 100);
        }
    });
    
    // Close search when clicking outside
    document.addEventListener('click', (e) => {
        if (searchBox && searchBox.classList.contains('active') &&
            !searchToggle.contains(e.target) && 
            !searchBox.contains(e.target)) {
            searchBox.classList.remove('active');
        }
    });
}

// Sticky Header
const header = document.querySelector('.header');

if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Animated Counter
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            if (target % 1 !== 0) {
                element.textContent = target.toFixed(1) + 'x';
            } else {
                element.textContent = target;
            }
            clearInterval(timer);
        } else {
            if (target % 1 !== 0) {
                element.textContent = current.toFixed(1) + 'x';
            } else {
                element.textContent = Math.floor(current);
            }
        }
    }, 16);
}

// Initialize counters
document.addEventListener('DOMContentLoaded', () => {
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseFloat(element.getAttribute('data-count'));
                if (!element.classList.contains('animated')) {
                    animateCounter(element, target);
                    element.classList.add('animated');
                }
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    });
    
    statNumbers.forEach(number => {
        observer.observe(number);
    });
});

// Blog Filtering
function filterBlogs(category) {
    const articles = document.querySelectorAll('.blog-article');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Update active button
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === category) {
            btn.classList.add('active');
        }
    });
    
    // Filter articles
    articles.forEach(article => {
        const articleCategory = article.getAttribute('data-category');
        
        if (category === 'all' || articleCategory === category) {
            article.style.display = 'block';
            setTimeout(() => {
                article.style.opacity = '1';
                article.style.transform = 'translateY(0)';
                article.style.visibility = 'visible';
            }, 10);
        } else {
            article.style.opacity = '0';
            article.style.transform = 'translateY(10px)';
            setTimeout(() => {
                article.style.display = 'none';
                article.style.visibility = 'hidden';
            }, 300);
        }
    });
}

// Initialize blog filtering
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const category = button.getAttribute('data-filter');
            filterBlogs(category);
            
            // Update URL hash
            if (category !== 'all') {
                window.location.hash = category;
            }
        });
    });
    
    // Check URL hash on page load
    const hash = window.location.hash.substring(1);
    if (hash && ['seo', 'social', 'content', 'analytics'].includes(hash)) {
        const filterBtn = document.querySelector(`.filter-btn[data-filter="${hash}"]`);
        if (filterBtn) {
            filterBtn.click();
        }
    }
});

// Form Validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Newsletter Form Submission (FIXED)
const newsletterForms = document.querySelectorAll('.newsletter-form, .widget-form');

newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const emailInput = form.querySelector('input[type="email"]');
        const submitBtn = form.querySelector('button[type="submit"]');
        
        if (!emailInput || !submitBtn) return;
        
        const email = emailInput.value.trim();
        
        if (!email) {
            showNotification('Please enter your email address.', 'error');
            emailInput.focus();
            return;
        }
        
        if (!validateEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            emailInput.focus();
            return;
        }
        
        // Save original content
        const originalHTML = submitBtn.innerHTML;
        const originalText = submitBtn.querySelector('.subscribe-text')?.textContent || 'Subscribe';
        
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Show success state
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
            submitBtn.style.background = 'var(--accent)';
            
            // Show success message
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            
            // Reset form
            emailInput.value = '';
            
            // Reset button after delay
            setTimeout(() => {
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                
                // Ensure subscribe text is properly displayed
                const subscribeText = submitBtn.querySelector('.subscribe-text');
                if (subscribeText) {
                    subscribeText.textContent = originalText;
                }
            }, 2000);
        }, 1500);
    });
});

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => {
        notification.remove();
    });
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--accent)' : 'var(--danger)'};
        color: white;
        padding: 16px 20px;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-xl);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 12px;
        animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 4.7s;
        max-width: 400px;
        font-weight: 500;
        border-left: 4px solid ${type === 'success' ? 'var(--accent-dark)' : '#dc2626'};
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: transparent;
        border: none;
        color: white;
        cursor: pointer;
        padding: 4px;
        margin-left: auto;
        opacity: 0.7;
        transition: opacity 0.2s;
    `;
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.opacity = '1';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.opacity = '0.7';
    });
    
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#' || href.startsWith('#')) {
            e.preventDefault();
            
            const targetId = href;
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                if (mobileToggle && mobileToggle.classList.contains('active')) {
                    mobileToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
                
                // Calculate header height
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without page jump
                history.pushState(null, null, targetId);
            }
        }
    });
});

// Add animation to elements on scroll
const animatedElements = document.querySelectorAll('.service-card, .insight-card, .blog-article, .feature');

const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('slide-up');
            elementObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

animatedElements.forEach(element => {
    elementObserver.observe(element);
});

// Pagination
document.addEventListener('DOMContentLoaded', () => {
    const paginationBtns = document.querySelectorAll('.pagination-btn');
    
    paginationBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!btn.classList.contains('active') && !btn.classList.contains('next')) {
                paginationBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Simulate page change (in a real app, you would load new content)
                const page = btn.textContent;
                console.log(`Navigating to page ${page}`);
                
                // Add visual feedback
                btn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    btn.style.transform = '';
                }, 150);
            }
        });
    });
});

// Initialize tooltips for interactive elements
document.addEventListener('DOMContentLoaded', () => {
    // Add tooltip to theme toggle
    if (themeToggle) {
        themeToggle.setAttribute('title', 'Toggle theme');
        themeToggle.setAttribute('aria-label', 'Toggle theme');
    }
    
    // Add tooltip to search toggle
    if (searchToggle) {
        searchToggle.setAttribute('title', 'Search');
        searchToggle.setAttribute('aria-label', 'Search');
    }
    
    // Add tooltip to mobile toggle
    if (mobileToggle) {
        mobileToggle.setAttribute('title', 'Menu');
        mobileToggle.setAttribute('aria-label', 'Menu');
    }
});

// Search functionality for blog
document.addEventListener('DOMContentLoaded', () => {
    const searchForms = document.querySelectorAll('.search-form');
    
    searchForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const searchInput = form.querySelector('.search-input');
            const searchTerm = searchInput.value.trim().toLowerCase();
            
            if (!searchTerm) {
                showNotification('Please enter a search term.', 'error');
                return;
            }
            
            // Get all articles
            const articles = document.querySelectorAll('.blog-article');
            let foundCount = 0;
            
            articles.forEach(article => {
                const title = article.querySelector('.article-title').textContent.toLowerCase();
                const excerpt = article.querySelector('.article-excerpt').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
                    article.style.display = 'block';
                    article.style.opacity = '1';
                    article.style.transform = 'translateY(0)';
                    article.style.border = '2px solid var(--primary)';
                    article.style.boxShadow = 'var(--shadow-primary)';
                    foundCount++;
                    
                    // Scroll to first found article
                    if (foundCount === 1) {
                        setTimeout(() => {
                            const headerHeight = header ? header.offsetHeight : 0;
                            const articlePosition = article.offsetTop - headerHeight - 20;
                            window.scrollTo({
                                top: articlePosition,
                                behavior: 'smooth'
                            });
                        }, 100);
                    }
                } else {
                    article.style.display = 'none';
                    article.style.border = '';
                    article.style.boxShadow = '';
                }
            });
            
            // Show search results notification
            if (foundCount > 0) {
                showNotification(`Found ${foundCount} article${foundCount > 1 ? 's' : ''} matching "${searchTerm}"`, 'success');
            } else {
                showNotification(`No articles found matching "${searchTerm}"`, 'error');
                
                // Show all articles if no results
                setTimeout(() => {
                    articles.forEach(article => {
                        article.style.display = 'block';
                        article.style.opacity = '1';
                        article.style.transform = 'translateY(0)';
                        article.style.border = '';
                        article.style.boxShadow = '';
                    });
                }, 3000);
            }
            
            // Clear search input
            searchInput.value = '';
        });
    });
});

// Back to top button
const backToTop = document.createElement('button');
backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
backToTop.className = 'back-to-top';
backToTop.setAttribute('aria-label', 'Back to top');

// Style back to top button
backToTop.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    color: white;
    border: none;
    border-radius: var(--radius-lg);
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    z-index: 999;
    box-shadow: var(--shadow-lg);
    transition: all var(--transition-base);
`;

backToTop.addEventListener('mouseenter', () => {
    backToTop.style.transform = 'translateY(-2px)';
    backToTop.style.boxShadow = 'var(--shadow-xl)';
});

backToTop.addEventListener('mouseleave', () => {
    backToTop.style.transform = '';
    backToTop.style.boxShadow = 'var(--shadow-lg)';
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

document.body.appendChild(backToTop);

// Show/hide back to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.style.display = 'flex';
    } else {
        backToTop.style.display = 'none';
    }
});

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    console.log('Growthify Marketing Agency initialized');
    
    // Add fade-in animation to main content
    const mainContent = document.querySelector('main, .hero-content');
    if (mainContent) {
        mainContent.classList.add('fade-in');
    }
});