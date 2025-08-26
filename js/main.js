// Main JavaScript for Engineer Organization Diagnosis LP

// Track page load time for performance metrics
window.addEventListener('load', function() {
    if (typeof gtag !== 'undefined') {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        gtag('event', 'page_load_time', {
            'event_category': 'performance',
            'value': loadTime
        });
    }
});

// Floating CTA visibility based on scroll
const floatingCTA = document.getElementById('floating-cta');
if (floatingCTA) {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            floatingCTA.style.display = 'block';
        } else {
            floatingCTA.style.display = 'none';
        }
    });
}

// Smooth scroll to form
function scrollToForm() {
    const form = document.getElementById('diagnosis-form');
    if (form) {
        form.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Track and redirect function for diagnosis buttons
function trackAndRedirect(eventLabel) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'cta_click', {
            'event_category': 'engagement',
            'event_label': eventLabel,
            'event_callback': function() {
                scrollToForm();
            }
        });
    } else {
        scrollToForm();
    }
}

// A/B Testing Setup (for LeanCanvas validation)
function getVariant() {
    // Get or set variant from localStorage
    let variant = localStorage.getItem('ab_variant');
    if (!variant) {
        // 50/50 split for A/B test
        variant = Math.random() < 0.5 ? 'A' : 'B';
        localStorage.setItem('ab_variant', variant);
        
        // Track variant assignment
        if (typeof gtag !== 'undefined') {
            gtag('event', 'experiment_impression', {
                'event_category': 'ab_test',
                'event_label': variant
            });
        }
    }
    return variant;
}

// Apply A/B test variations
document.addEventListener('DOMContentLoaded', function() {
    const variant = getVariant();
    
    if (variant === 'B') {
        // Variant B: More urgent messaging
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            heroTitle.innerHTML = `
                <span class="text-accent">87%</span>のエンジニアマネージャーが<br>
                組織課題に悩んでいます<br>
                あなたは大丈夫ですか？
            `;
        }
    }
    
    // Track variant view
    document.body.setAttribute('data-variant', variant);
});

// Form field tracking for conversion optimization
const formFields = document.querySelectorAll('.diagnosis-request-form input, .diagnosis-request-form select, .diagnosis-request-form textarea');
formFields.forEach(field => {
    // Track field focus (engagement)
    field.addEventListener('focus', function() {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'form_field_focus', {
                'event_category': 'form_engagement',
                'event_label': field.name || field.id
            });
        }
    }, { once: true });
    
    // Track field completion
    field.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_field_complete', {
                    'event_category': 'form_engagement',
                    'event_label': field.name || field.id
                });
            }
        }
    });
});

// Track time on page
let startTime = Date.now();
let timeTracked = false;

function trackTimeOnPage() {
    if (!timeTracked) {
        const timeSpent = Math.floor((Date.now() - startTime) / 1000);
        if (typeof gtag !== 'undefined') {
            gtag('event', 'time_on_page', {
                'event_category': 'engagement',
                'value': timeSpent
            });
        }
        timeTracked = true;
    }
}

// Track when user leaves
window.addEventListener('beforeunload', trackTimeOnPage);
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        trackTimeOnPage();
    }
});

// Exit intent detection (for LeanCanvas validation)
let exitIntentShown = false;
document.addEventListener('mouseout', function(e) {
    if (e.clientY <= 0 && !exitIntentShown) {
        exitIntentShown = true;
        
        // Track exit intent
        if (typeof gtag !== 'undefined') {
            gtag('event', 'exit_intent', {
                'event_category': 'engagement',
                'event_label': 'mouse_leave_top'
            });
        }
        
        // You could show a popup here if needed
        // showExitPopup();
    }
});

// Track FAQ interactions
document.querySelectorAll('.faq-item').forEach((item, index) => {
    item.addEventListener('toggle', function() {
        if (this.open) {
            if (typeof gtag !== 'undefined') {
                gtag('event', 'faq_open', {
                    'event_category': 'engagement',
                    'event_label': `question_${index + 1}`
                });
            }
        }
    });
});

// Track scroll depth
let scrollDepthTracked = {
    25: false,
    50: false,
    75: false,
    90: false,
    100: false
};

function trackScrollDepth() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollPercent = (scrollTop + windowHeight) / documentHeight * 100;
    
    Object.keys(scrollDepthTracked).forEach(depth => {
        if (scrollPercent >= depth && !scrollDepthTracked[depth]) {
            scrollDepthTracked[depth] = true;
            
            if (typeof gtag !== 'undefined') {
                gtag('event', 'scroll_depth', {
                    'event_category': 'engagement',
                    'event_label': `${depth}%`
                });
            }
        }
    });
}

window.addEventListener('scroll', throttle(trackScrollDepth, 500));

// Throttle function for performance
function throttle(func, wait) {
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

// Track monitor message visibility
const monitorMessage = document.querySelector('.monitor-message');
if (monitorMessage) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'monitor_message_view', {
                        'event_category': 'engagement',
                        'event_label': 'monitor_recruitment'
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    });
    observer.observe(monitorMessage);
}

// Monitor message emphasis animation
const monitorNote = document.querySelector('.monitor-note');
if (monitorNote) {
    // Add subtle animation to draw attention without urgency
    setTimeout(() => {
        monitorNote.style.animation = 'subtle-pulse 2s ease-in-out';
    }, 3000);
}

// Form validation enhancement
const diagnosisForm = document.querySelector('.diagnosis-request-form');
if (diagnosisForm) {
    diagnosisForm.addEventListener('submit', function(e) {
        const email = this.querySelector('#email').value;
        const position = this.querySelector('#position').value;
        const teamSize = this.querySelector('#team-size').value;
        
        // Track form submission attempt
        if (typeof gtag !== 'undefined') {
            gtag('event', 'form_submit_attempt', {
                'event_category': 'conversion',
                'event_label': `${position}_${teamSize}`
            });
        }
        
        // Additional validation if needed
        if (!email.includes('@')) {
            e.preventDefault();
            alert('正しいメールアドレスを入力してください');
            return false;
        }
    });
}

// Heat map tracking (simplified version)
let clickData = [];
document.addEventListener('click', function(e) {
    const data = {
        x: e.pageX,
        y: e.pageY,
        element: e.target.tagName,
        class: e.target.className,
        timestamp: Date.now()
    };
    
    clickData.push(data);
    
    // Send data in batches
    if (clickData.length >= 10) {
        if (typeof gtag !== 'undefined') {
            gtag('event', 'heatmap_data', {
                'event_category': 'interaction',
                'event_label': JSON.stringify(clickData.slice(0, 5)) // Send first 5 only to avoid size limits
            });
        }
        clickData = [];
    }
});

// Session recording simulation (for needs validation)
let sessionActions = [];
function recordAction(action, details) {
    sessionActions.push({
        action: action,
        details: details,
        timestamp: Date.now() - startTime
    });
    
    // Store in localStorage for analysis
    localStorage.setItem('session_actions', JSON.stringify(sessionActions));
}

// Record key actions
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-primary')) {
        recordAction('cta_click', e.target.textContent);
    }
});

// Log for debugging (remove in production)
console.log('📊 Diagnosis LP Analytics Active');
console.log('Variant:', getVariant());
console.log('Session Start:', new Date().toISOString());