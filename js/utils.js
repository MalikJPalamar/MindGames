/**
 * MindForge: The 12 Chambers of Logic - Utility Functions
 */

// Utility namespace
const Utils = {
    /**
     * Generate a unique ID
     */
    generateId: () => {
        return 'id_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
    },

    /**
     * Shuffle an array using Fisher-Yates algorithm
     */
    shuffleArray: (array) => {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },

    /**
     * Get a random integer between min and max (inclusive)
     */
    randomInt: (min, max) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    /**
     * Get a random element from an array
     */
    randomChoice: (array) => {
        return array[Math.floor(Math.random() * array.length)];
    },

    /**
     * Deep clone an object
     */
    deepClone: (obj) => {
        if (obj === null || typeof obj !== 'object') return obj;
        if (obj instanceof Date) return new Date(obj.getTime());
        if (obj instanceof Array) return obj.map(item => Utils.deepClone(item));
        if (typeof obj === 'object') {
            const cloned = {};
            Object.keys(obj).forEach(key => {
                cloned[key] = Utils.deepClone(obj[key]);
            });
            return cloned;
        }
    },

    /**
     * Debounce function to limit function calls
     */
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    /**
     * Format time in MM:SS format
     */
    formatTime: (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    },

    /**
     * Calculate percentage
     */
    percentage: (part, total) => {
        if (total === 0) return 0;
        return Math.round((part / total) * 100);
    },

    /**
     * Animate number counting
     */
    animateNumber: (element, start, end, duration = 1000) => {
        const startTime = performance.now();
        const range = end - start;

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function for smooth animation
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (range * easeOut));

            element.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    },

    /**
     * Create a delay/sleep function
     */
    sleep: (ms) => {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    /**
     * Validate email format
     */
    isValidEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    /**
     * Sanitize HTML string
     */
    sanitizeHtml: (str) => {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    /**
     * Get relative time (e.g., "2 days ago")
     */
    getRelativeTime: (date) => {
        const now = new Date();
        const diffInSeconds = Math.floor((now - date) / 1000);

        const intervals = [
            { label: 'year', seconds: 31536000 },
            { label: 'month', seconds: 2592000 },
            { label: 'week', seconds: 604800 },
            { label: 'day', seconds: 86400 },
            { label: 'hour', seconds: 3600 },
            { label: 'minute', seconds: 60 }
        ];

        for (const interval of intervals) {
            const count = Math.floor(diffInSeconds / interval.seconds);
            if (count >= 1) {
                return `${count} ${interval.label}${count > 1 ? 's' : ''} ago`;
            }
        }

        return 'just now';
    },

    /**
     * Check if device is mobile
     */
    isMobile: () => {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },

    /**
     * Check if device has touch capability
     */
    hasTouchCapability: () => {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    },

    /**
     * Get user's preferred color scheme
     */
    getPreferredColorScheme: () => {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    },

    /**
     * Check if user prefers reduced motion
     */
    prefersReducedMotion: () => {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },

    /**
     * Local storage helper with error handling
     */
    storage: {
        get: (key, defaultValue = null) => {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch (error) {
                console.warn('Error reading from localStorage:', error);
                return defaultValue;
            }
        },

        set: (key, value) => {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (error) {
                console.warn('Error writing to localStorage:', error);
                return false;
            }
        },

        remove: (key) => {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (error) {
                console.warn('Error removing from localStorage:', error);
                return false;
            }
        },

        clear: () => {
            try {
                localStorage.clear();
                return true;
            } catch (error) {
                console.warn('Error clearing localStorage:', error);
                return false;
            }
        }
    },

    /**
     * DOM manipulation helpers
     */
    dom: {
        /**
         * Create element with attributes and children
         */
        create: (tag, attributes = {}, children = []) => {
            const element = document.createElement(tag);

            Object.keys(attributes).forEach(key => {
                if (key === 'className') {
                    element.className = attributes[key];
                } else if (key === 'dataset') {
                    Object.keys(attributes[key]).forEach(dataKey => {
                        element.dataset[dataKey] = attributes[key][dataKey];
                    });
                } else {
                    element.setAttribute(key, attributes[key]);
                }
            });

            children.forEach(child => {
                if (typeof child === 'string') {
                    element.appendChild(document.createTextNode(child));
                } else if (child instanceof Element) {
                    element.appendChild(child);
                }
            });

            return element;
        },

        /**
         * Find element with error handling
         */
        find: (selector, parent = document) => {
            try {
                return parent.querySelector(selector);
            } catch (error) {
                console.warn('Error finding element:', selector, error);
                return null;
            }
        },

        /**
         * Find all elements with error handling
         */
        findAll: (selector, parent = document) => {
            try {
                return Array.from(parent.querySelectorAll(selector));
            } catch (error) {
                console.warn('Error finding elements:', selector, error);
                return [];
            }
        },

        /**
         * Add event listener with error handling
         */
        on: (element, event, handler, options = false) => {
            try {
                if (element && typeof handler === 'function') {
                    element.addEventListener(event, handler, options);
                    return true;
                }
            } catch (error) {
                console.warn('Error adding event listener:', error);
            }
            return false;
        },

        /**
         * Remove event listener with error handling
         */
        off: (element, event, handler, options = false) => {
            try {
                if (element && typeof handler === 'function') {
                    element.removeEventListener(event, handler, options);
                    return true;
                }
            } catch (error) {
                console.warn('Error removing event listener:', error);
            }
            return false;
        },

        /**
         * Toggle class on element
         */
        toggleClass: (element, className) => {
            if (element && element.classList) {
                element.classList.toggle(className);
                return element.classList.contains(className);
            }
            return false;
        },

        /**
         * Add class to element
         */
        addClass: (element, className) => {
            if (element && element.classList) {
                element.classList.add(className);
                return true;
            }
            return false;
        },

        /**
         * Remove class from element
         */
        removeClass: (element, className) => {
            if (element && element.classList) {
                element.classList.remove(className);
                return true;
            }
            return false;
        },

        /**
         * Check if element has class
         */
        hasClass: (element, className) => {
            return element && element.classList && element.classList.contains(className);
        }
    },

    /**
     * Accessibility helpers
     */
    a11y: {
        /**
         * Announce message to screen readers
         */
        announce: (message, priority = 'polite') => {
            const announcer = document.createElement('div');
            announcer.setAttribute('aria-live', priority);
            announcer.setAttribute('aria-atomic', 'true');
            announcer.className = 'sr-only';
            announcer.textContent = message;

            document.body.appendChild(announcer);

            // Remove after announcement
            setTimeout(() => {
                document.body.removeChild(announcer);
            }, 1000);
        },

        /**
         * Set focus on element
         */
        focus: (element) => {
            if (element && typeof element.focus === 'function') {
                // Small delay to ensure element is ready
                setTimeout(() => element.focus(), 100);
                return true;
            }
            return false;
        },

        /**
         * Trap focus within an element
         */
        trapFocus: (element) => {
            const focusableElements = element.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );

            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            const handleKeyDown = (e) => {
                if (e.key === 'Tab') {
                    if (e.shiftKey) {
                        if (document.activeElement === firstElement) {
                            lastElement.focus();
                            e.preventDefault();
                        }
                    } else {
                        if (document.activeElement === lastElement) {
                            firstElement.focus();
                            e.preventDefault();
                        }
                    }
                }
            };

            element.addEventListener('keydown', handleKeyDown);

            // Return function to remove trap
            return () => {
                element.removeEventListener('keydown', handleKeyDown);
            };
        }
    },

    /**
     * Performance helpers
     */
    performance: {
        /**
         * Measure execution time
         */
        measure: (fn, label = 'Function') => {
            const start = performance.now();
            const result = fn();
            const end = performance.now();
            console.log(`${label} execution time: ${(end - start).toFixed(2)}ms`);
            return result;
        },

        /**
         * Throttle function calls
         */
        throttle: (func, limit) => {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        }
    },

    /**
     * Color helpers
     */
    color: {
        /**
         * Convert hex to RGB
         */
        hexToRgb: (hex) => {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : null;
        },

        /**
         * Get contrast color (black or white)
         */
        getContrastColor: (hex) => {
            const rgb = Utils.color.hexToRgb(hex);
            if (!rgb) return '#000000';

            const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
            return brightness > 128 ? '#000000' : '#FFFFFF';
        }
    }
};

// Make Utils globally available
window.Utils = Utils;