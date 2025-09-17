/**
 * MindForge: The 12 Chambers of Logic - Accessibility Features
 */

class AccessibilityManager {
    constructor() {
        this.focusTrap = null;
        this.announcements = [];
        this.keyboardShortcuts = {};
        this.screenReaderMode = false;
        this.reducedMotion = false;
        this.highContrast = false;
        this.fontSize = 'medium';

        this.init();
    }

    init() {
        this.loadSettings();
        this.setupKeyboardNavigation();
        this.setupScreenReaderSupport();
        this.setupFocusManagement();
        this.setupAnnouncements();
        this.bindEvents();
        this.addSkipNavigation();
    }

    loadSettings() {
        // Load accessibility settings from storage
        this.highContrast = StorageManager.getSetting('accessibility.highContrast') || false;
        this.fontSize = StorageManager.getSetting('accessibility.fontSize') || 'medium';
        this.reducedMotion = StorageManager.getSetting('accessibility.reduceMotion') || Utils.prefersReducedMotion();
        this.screenReaderMode = StorageManager.getSetting('accessibility.screenReaderOptimized') || false;

        // Apply settings
        this.applyAccessibilitySettings();
    }

    applyAccessibilitySettings() {
        // High contrast mode
        document.body.classList.toggle('high-contrast', this.highContrast);

        // Font size
        document.body.className = document.body.className.replace(/font-size-\w+/g, '');
        document.body.classList.add(`font-size-${this.fontSize}`);

        // Reduced motion
        document.body.classList.toggle('reduce-motion', this.reducedMotion);

        // Screen reader optimizations
        document.body.classList.toggle('screen-reader-mode', this.screenReaderMode);
    }

    setupKeyboardNavigation() {
        this.keyboardShortcuts = {
            // Global shortcuts
            'Escape': () => this.handleEscape(),
            'F1': () => this.showKeyboardHelp(),
            '?': () => this.showKeyboardHelp(),

            // Navigation shortcuts (with Ctrl/Cmd)
            'Ctrl+1': () => GameState.showView('chambers'),
            'Ctrl+2': () => GameState.showView('progress'),
            'Ctrl+3': () => GameState.showView('achievements'),
            'Ctrl+4': () => GameState.showView('settings'),

            // Puzzle shortcuts
            'h': () => this.handleHintShortcut(),
            's': () => this.handleSubmitShortcut(),
            'r': () => this.handleRestartShortcut(),
            'n': () => this.handleNextShortcut(),

            // Accessibility shortcuts
            'Alt+h': () => this.toggleHighContrast(),
            'Alt+r': () => this.toggleReducedMotion(),
            'Alt++': () => this.increaseFontSize(),
            'Alt+-': () => this.decreaseFontSize()
        };

        Utils.dom.on(document, 'keydown', (e) => {
            this.handleKeyboardShortcut(e);
        });

        // Add keyboard navigation to interactive elements
        this.enhanceKeyboardNavigation();
    }

    handleKeyboardShortcut(e) {
        const key = this.getKeyCombo(e);
        const shortcut = this.keyboardShortcuts[key];

        if (shortcut && typeof shortcut === 'function') {
            // Check if shortcut should be active in current context
            if (this.isShortcutActive(key, e)) {
                e.preventDefault();
                shortcut();
            }
        }
    }

    getKeyCombo(e) {
        const parts = [];

        if (e.ctrlKey || e.metaKey) parts.push('Ctrl');
        if (e.altKey) parts.push('Alt');
        if (e.shiftKey) parts.push('Shift');

        // Special handling for some keys
        if (e.key === 'Escape') return 'Escape';
        if (e.key === 'F1') return 'F1';

        parts.push(e.key);
        return parts.join('+');
    }

    isShortcutActive(key, e) {
        // Don't trigger shortcuts when typing in inputs
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            // Allow escape and F1 in inputs
            return key === 'Escape' || key === 'F1';
        }

        // Help shortcut (?) only when not in input and not with modifiers
        if (key === '?' && (e.ctrlKey || e.altKey || e.shiftKey)) {
            return false;
        }

        return true;
    }

    handleEscape() {
        // Close any open modals
        const modal = Utils.dom.find('#puzzle-modal');
        if (modal && modal.style.display !== 'none') {
            GameState.closePuzzleModal();
            return;
        }

        // Close keyboard help
        const keyboardHelp = Utils.dom.find('.keyboard-help');
        if (keyboardHelp && keyboardHelp.classList.contains('show')) {
            this.hideKeyboardHelp();
            return;
        }

        // Clear focus from current element
        if (document.activeElement) {
            document.activeElement.blur();
        }
    }

    handleHintShortcut() {
        if (GameState.currentPuzzle) {
            PuzzleEngine.showHint();
        }
    }

    handleSubmitShortcut() {
        const submitBtn = Utils.dom.find('#submit-answer');
        if (submitBtn && !submitBtn.disabled) {
            submitBtn.click();
        }
    }

    handleRestartShortcut() {
        if (GameState.currentPuzzle) {
            PuzzleEngine.restartPuzzle();
        }
    }

    handleNextShortcut() {
        if (GameState.currentPuzzle) {
            PuzzleEngine.nextPuzzle();
        }
    }

    enhanceKeyboardNavigation() {
        // Add tab index to interactive elements that need it
        const interactiveElements = Utils.dom.findAll('.chamber-card, .choice-option, .option-item');

        interactiveElements.forEach(element => {
            if (!element.hasAttribute('tabindex')) {
                element.setAttribute('tabindex', '0');
            }

            // Add keyboard event handlers
            Utils.dom.on(element, 'keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    element.click();
                }
            });
        });

        // Improve focus visibility
        this.addFocusStyles();
    }

    addFocusStyles() {
        // Add enhanced focus styles for keyboard users
        const style = document.createElement('style');
        style.textContent = `
            .js-focus-visible :focus:not(.focus-visible) {
                outline: none;
            }

            .js-focus-visible .focus-visible {
                outline: 3px solid var(--primary-color);
                outline-offset: 2px;
            }

            .keyboard-user *:focus {
                outline: 3px solid var(--primary-color);
                outline-offset: 2px;
            }
        `;
        document.head.appendChild(style);

        // Detect keyboard usage
        let isKeyboardUser = false;

        Utils.dom.on(document, 'keydown', () => {
            if (!isKeyboardUser) {
                isKeyboardUser = true;
                document.body.classList.add('keyboard-user');
            }
        });

        Utils.dom.on(document, 'mousedown', () => {
            if (isKeyboardUser) {
                isKeyboardUser = false;
                document.body.classList.remove('keyboard-user');
            }
        });
    }

    setupScreenReaderSupport() {
        // Create live regions for announcements
        this.createLiveRegions();

        // Add additional ARIA labels where needed
        this.enhanceARIALabels();

        // Set up progress announcements
        this.setupProgressAnnouncements();
    }

    createLiveRegions() {
        // Create polite live region for general announcements
        const politeRegion = Utils.dom.create('div', {
            'aria-live': 'polite',
            'aria-atomic': 'true',
            className: 'sr-only live-region',
            id: 'polite-announcements'
        });

        // Create assertive live region for important announcements
        const assertiveRegion = Utils.dom.create('div', {
            'aria-live': 'assertive',
            'aria-atomic': 'true',
            className: 'sr-only live-region',
            id: 'assertive-announcements'
        });

        document.body.appendChild(politeRegion);
        document.body.appendChild(assertiveRegion);
    }

    enhanceARIALabels() {
        // Add progress information to progress bars
        const progressBars = Utils.dom.findAll('.progress-fill, .xp-progress');
        progressBars.forEach(bar => {
            const parent = bar.parentElement;
            if (parent && !parent.hasAttribute('role')) {
                parent.setAttribute('role', 'progressbar');
                parent.setAttribute('aria-valuemin', '0');
                parent.setAttribute('aria-valuemax', '100');
            }
        });

        // Enhance form labels
        const inputs = Utils.dom.findAll('input, select, textarea');
        inputs.forEach(input => {
            if (!input.hasAttribute('aria-label') && !input.hasAttribute('aria-labelledby')) {
                const label = input.parentElement.querySelector('label');
                if (label) {
                    const labelId = Utils.generateId();
                    label.id = labelId;
                    input.setAttribute('aria-labelledby', labelId);
                }
            }
        });

        // Add descriptions to complex elements
        this.addElementDescriptions();
    }

    addElementDescriptions() {
        // Add descriptions to chambers
        const chamberCards = Utils.dom.findAll('.chamber-card');
        chamberCards.forEach(card => {
            const chamberId = card.dataset.chamberId;
            if (chamberId) {
                const description = this.getChamberDescription(chamberId);
                if (description) {
                    const descId = Utils.generateId();
                    const descElement = Utils.dom.create('div', {
                        id: descId,
                        className: 'sr-only'
                    }, [description]);

                    card.appendChild(descElement);
                    card.setAttribute('aria-describedby', descId);
                }
            }
        });
    }

    getChamberDescription(chamberId) {
        const descriptions = {
            patternRecognition: 'Develop your ability to identify visual and logical patterns through sequence completion and missing element identification.',
            logicalSequences: 'Master numerical and symbolic sequences using arithmetic, geometric, and algebraic patterns.',
            spatialReasoning: 'Enhance your spatial intelligence through mental rotation, folding, and 3D visualization challenges.',
            deductiveReasoning: 'Strengthen logical thinking with syllogisms, conditional logic, and formal reasoning problems.'
        };

        return descriptions[chamberId] || 'Logic training chamber with various cognitive challenges.';
    }

    setupProgressAnnouncements() {
        // Subscribe to game events for announcements
        GameState.subscribe('puzzleComplete', (data) => {
            if (data.solved) {
                this.announce('Puzzle completed successfully!', 'assertive');
            }
        });

        GameState.subscribe('achievementUnlocked', (data) => {
            this.announce(`New achievement unlocked: ${data.title}`, 'assertive');
        });

        GameState.subscribe('viewChange', (data) => {
            this.announce(`Navigated to ${data.viewId} section`, 'polite');
        });
    }

    setupFocusManagement() {
        // Track focus for modals and overlays
        GameState.subscribe('puzzleStart', () => {
            this.manageFocusForModal();
        });

        // Return focus when modal closes
        this.previousFocus = null;
    }

    manageFocusForModal() {
        // Store current focus
        this.previousFocus = document.activeElement;

        // Set up focus trap for modal
        const modal = Utils.dom.find('#puzzle-modal');
        if (modal) {
            this.focusTrap = Utils.a11y.trapFocus(modal);

            // Focus first interactive element in modal
            const firstFocusable = modal.querySelector('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (firstFocusable) {
                Utils.a11y.focus(firstFocusable);
            }
        }
    }

    setupAnnouncements() {
        // Create announcement queue system
        this.announcementQueue = [];
        this.isAnnouncing = false;
    }

    announce(message, priority = 'polite') {
        if (!message) return;

        // Add to queue if already announcing
        if (this.isAnnouncing) {
            this.announcementQueue.push({ message, priority });
            return;
        }

        this.makeAnnouncement(message, priority);
    }

    makeAnnouncement(message, priority) {
        this.isAnnouncing = true;

        const regionId = priority === 'assertive' ? 'assertive-announcements' : 'polite-announcements';
        const region = Utils.dom.find(`#${regionId}`);

        if (region) {
            region.textContent = message;

            // Clear after announcement and process queue
            setTimeout(() => {
                region.textContent = '';
                this.isAnnouncing = false;

                // Process next announcement in queue
                if (this.announcementQueue.length > 0) {
                    const next = this.announcementQueue.shift();
                    this.makeAnnouncement(next.message, next.priority);
                }
            }, 1000);
        }
    }

    addSkipNavigation() {
        // Add skip to main content link
        const skipNav = Utils.dom.create('a', {
            href: '#main-content',
            className: 'skip-nav',
            'aria-label': 'Skip to main content'
        }, ['Skip to main content']);

        // Add skip to puzzle content link (when puzzle is active)
        const skipPuzzle = Utils.dom.create('a', {
            href: '#puzzle-content',
            className: 'skip-nav',
            'aria-label': 'Skip to puzzle content',
            style: 'display: none;'
        }, ['Skip to puzzle']);

        document.body.insertBefore(skipNav, document.body.firstChild);
        document.body.insertBefore(skipPuzzle, document.body.firstChild);

        // Show/hide puzzle skip link based on puzzle state
        GameState.subscribe('puzzleStart', () => {
            skipPuzzle.style.display = 'block';
        });

        GameState.subscribe('puzzleComplete', () => {
            skipPuzzle.style.display = 'none';
        });
    }

    showKeyboardHelp() {
        const helpModal = this.createKeyboardHelpModal();
        document.body.appendChild(helpModal);

        // Show modal
        setTimeout(() => helpModal.classList.add('show'), 100);

        // Focus first element
        const firstButton = helpModal.querySelector('button');
        if (firstButton) {
            Utils.a11y.focus(firstButton);
        }

        // Set up focus trap
        this.keyboardHelpFocusTrap = Utils.a11y.trapFocus(helpModal);
    }

    createKeyboardHelpModal() {
        const modal = Utils.dom.create('div', {
            className: 'keyboard-help',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'keyboard-help-title'
        });

        const content = Utils.dom.create('div', { className: 'keyboard-help-content' });

        const title = Utils.dom.create('h3', {
            id: 'keyboard-help-title'
        }, ['Keyboard Shortcuts']);

        const shortcutsList = Utils.dom.create('ul', { className: 'shortcuts-list' });

        const shortcuts = [
            { keys: 'Ctrl+1', description: 'Go to Chambers' },
            { keys: 'Ctrl+2', description: 'Go to Progress' },
            { keys: 'Ctrl+3', description: 'Go to Achievements' },
            { keys: 'Ctrl+4', description: 'Go to Settings' },
            { keys: 'H', description: 'Show hint (in puzzle)' },
            { keys: 'S', description: 'Submit answer (in puzzle)' },
            { keys: 'R', description: 'Restart puzzle' },
            { keys: 'N', description: 'Next puzzle' },
            { keys: 'Alt+H', description: 'Toggle high contrast' },
            { keys: 'Alt+R', description: 'Toggle reduced motion' },
            { keys: 'Alt++', description: 'Increase font size' },
            { keys: 'Alt+-', description: 'Decrease font size' },
            { keys: 'Escape', description: 'Close modal/dialog' },
            { keys: 'F1 or ?', description: 'Show this help' }
        ];

        shortcuts.forEach(shortcut => {
            const item = Utils.dom.create('li');
            const keys = Utils.dom.create('kbd', {}, [shortcut.keys]);
            const desc = Utils.dom.create('span', {}, [shortcut.description]);

            item.appendChild(keys);
            item.appendChild(desc);
            shortcutsList.appendChild(item);
        });

        const closeButton = Utils.dom.create('button', {
            className: 'btn btn-secondary',
            'aria-label': 'Close keyboard help'
        }, ['Close']);

        Utils.dom.on(closeButton, 'click', () => {
            this.hideKeyboardHelp();
        });

        content.appendChild(title);
        content.appendChild(shortcutsList);
        content.appendChild(closeButton);
        modal.appendChild(content);

        return modal;
    }

    hideKeyboardHelp() {
        const helpModal = Utils.dom.find('.keyboard-help');
        if (helpModal) {
            helpModal.classList.remove('show');

            // Remove focus trap
            if (this.keyboardHelpFocusTrap) {
                this.keyboardHelpFocusTrap();
                this.keyboardHelpFocusTrap = null;
            }

            // Remove modal after animation
            setTimeout(() => {
                if (helpModal.parentNode) {
                    helpModal.parentNode.removeChild(helpModal);
                }
            }, 300);
        }
    }

    // Settings methods
    toggleHighContrast() {
        this.highContrast = !this.highContrast;
        StorageManager.setSetting('accessibility.highContrast', this.highContrast);
        this.applyAccessibilitySettings();

        const status = this.highContrast ? 'enabled' : 'disabled';
        this.announce(`High contrast mode ${status}`, 'polite');
    }

    toggleReducedMotion() {
        this.reducedMotion = !this.reducedMotion;
        StorageManager.setSetting('accessibility.reduceMotion', this.reducedMotion);
        this.applyAccessibilitySettings();

        const status = this.reducedMotion ? 'enabled' : 'disabled';
        this.announce(`Reduced motion ${status}`, 'polite');
    }

    increaseFontSize() {
        const sizes = ['small', 'medium', 'large', 'extra-large'];
        const currentIndex = sizes.indexOf(this.fontSize);

        if (currentIndex < sizes.length - 1) {
            this.fontSize = sizes[currentIndex + 1];
            StorageManager.setSetting('accessibility.fontSize', this.fontSize);
            this.applyAccessibilitySettings();
            this.announce(`Font size increased to ${this.fontSize}`, 'polite');
        } else {
            this.announce('Maximum font size reached', 'polite');
        }
    }

    decreaseFontSize() {
        const sizes = ['small', 'medium', 'large', 'extra-large'];
        const currentIndex = sizes.indexOf(this.fontSize);

        if (currentIndex > 0) {
            this.fontSize = sizes[currentIndex - 1];
            StorageManager.setSetting('accessibility.fontSize', this.fontSize);
            this.applyAccessibilitySettings();
            this.announce(`Font size decreased to ${this.fontSize}`, 'polite');
        } else {
            this.announce('Minimum font size reached', 'polite');
        }
    }

    toggleScreenReaderMode() {
        this.screenReaderMode = !this.screenReaderMode;
        StorageManager.setSetting('accessibility.screenReaderOptimized', this.screenReaderMode);
        this.applyAccessibilitySettings();

        const status = this.screenReaderMode ? 'enabled' : 'disabled';
        this.announce(`Screen reader optimization ${status}`, 'polite');
    }

    // Utility methods
    updateProgressAnnouncement(element, current, total) {
        if (element && element.setAttribute) {
            element.setAttribute('aria-valuenow', current);
            element.setAttribute('aria-valuemax', total);
            element.setAttribute('aria-label', `Progress: ${current} of ${total}`);
        }
    }

    announceTimeRemaining(seconds) {
        if (seconds <= 10 && seconds > 0) {
            this.announce(`${seconds} seconds remaining`, 'assertive');
        } else if (seconds === 30 || seconds === 60) {
            this.announce(`${seconds} seconds remaining`, 'polite');
        }
    }

    announceScore(score, maxScore) {
        const percentage = Math.round((score / maxScore) * 100);
        this.announce(`Score: ${score} out of ${maxScore}, ${percentage} percent`, 'polite');
    }

    // Cleanup
    cleanup() {
        if (this.focusTrap) {
            this.focusTrap();
        }

        if (this.keyboardHelpFocusTrap) {
            this.keyboardHelpFocusTrap();
        }

        // Return focus to previous element
        if (this.previousFocus && this.previousFocus.focus) {
            this.previousFocus.focus();
        }
    }
}

// Create global instance
window.AccessibilityManager = new AccessibilityManager();