/**
 * MindForge: The 12 Chambers of Logic - Main Application Entry Point
 */

class MindForgeApp {
    constructor() {
        this.initialized = false;
        this.systems = {};
        this.loadingSteps = [
            'Initializing storage system...',
            'Loading user progress...',
            'Setting up game state...',
            'Preparing puzzle chambers...',
            'Configuring accessibility...',
            'Initializing gamification...',
            'Setting up analytics...',
            'Finalizing application...'
        ];
        this.currentStep = 0;
    }

    async init() {
        try {
            console.log('🧠 Starting MindForge: The 12 Chambers of Logic');

            // Show loading screen
            this.showLoadingScreen();

            // Initialize systems in order
            await this.initializeSystems();

            // Start the application
            await this.startApplication();

            this.initialized = true;
            console.log('✅ MindForge initialized successfully');

        } catch (error) {
            console.error('❌ Failed to initialize MindForge:', error);
            this.showErrorScreen(error);
        }
    }

    showLoadingScreen() {
        const loadingScreen = Utils.dom.find('#loading-screen');
        const app = Utils.dom.find('#app');

        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
        }

        if (app) {
            app.style.display = 'none';
        }

        this.updateLoadingProgress();
    }

    updateLoadingProgress() {
        const progressBar = Utils.dom.find('#loading-progress');
        const loadingText = Utils.dom.find('#loading-screen p');

        if (progressBar) {
            const percentage = (this.currentStep / this.loadingSteps.length) * 100;
            progressBar.style.width = `${percentage}%`;
        }

        if (loadingText && this.loadingSteps[this.currentStep]) {
            loadingText.textContent = this.loadingSteps[this.currentStep];
        }

        this.currentStep++;
    }

    async initializeSystems() {
        // Step 1: Storage System (already initialized)
        await this.delay(300);
        this.updateLoadingProgress();

        // Step 2: Load user progress
        this.systems.storage = StorageManager;
        await this.delay(200);
        this.updateLoadingProgress();

        // Step 3: Game State
        this.systems.gameState = GameState;
        await this.delay(250);
        this.updateLoadingProgress();

        // Step 4: Puzzle Chambers
        this.systems.puzzleEngine = PuzzleEngine;
        await this.delay(300);
        this.updateLoadingProgress();

        // Step 5: Accessibility
        this.systems.accessibility = AccessibilityManager;
        await this.delay(200);
        this.updateLoadingProgress();

        // Step 6: Gamification
        this.systems.gamification = GamificationSystem;
        await this.delay(250);
        this.updateLoadingProgress();

        // Step 7: Analytics
        this.systems.analytics = AnalyticsManager;
        await this.delay(200);
        this.updateLoadingProgress();

        // Step 8: Final setup
        await this.finalizeSetup();
        this.updateLoadingProgress();
    }

    async finalizeSetup() {
        // Set up inter-system communication
        this.setupSystemIntegration();

        // Check for first-time user
        await this.checkFirstTimeUser();

        // Load initial view
        this.loadInitialView();

        // Set up auto-save
        this.setupAutoSave();

        // Set up error handling
        this.setupErrorHandling();
    }

    setupSystemIntegration() {
        // Integrate puzzle engine with analytics
        GameState.subscribe('puzzleComplete', (data) => {
            this.systems.analytics.trackPuzzleComplete(data);
        });

        // Integrate accessibility with game state
        GameState.subscribe('viewChange', (data) => {
            this.systems.accessibility.announce(`Navigated to ${data.viewId} section`, 'polite');
        });

        // Integrate gamification with puzzle completion
        GameState.subscribe('puzzleComplete', (data) => {
            if (data.solved) {
                this.systems.gamification.checkAchievements(data);
            }
        });

        // Set up settings synchronization
        this.setupSettingsSync();
    }

    setupSettingsSync() {
        // Sync accessibility settings
        const settingsForm = Utils.dom.find('#settings-view');
        if (settingsForm) {
            this.bindSettingsControls();
        }
    }

    bindSettingsControls() {
        // High contrast toggle
        const highContrastToggle = Utils.dom.find('#high-contrast');
        if (highContrastToggle) {
            highContrastToggle.checked = this.systems.accessibility.highContrast;

            Utils.dom.on(highContrastToggle, 'change', () => {
                this.systems.accessibility.toggleHighContrast();
            });
        }

        // Font size selector
        const fontSizeSelect = Utils.dom.find('#font-size');
        if (fontSizeSelect) {
            fontSizeSelect.value = this.systems.accessibility.fontSize;

            Utils.dom.on(fontSizeSelect, 'change', () => {
                this.systems.accessibility.fontSize = fontSizeSelect.value;
                StorageManager.setSetting('accessibility.fontSize', fontSizeSelect.value);
                this.systems.accessibility.applyAccessibilitySettings();
            });
        }

        // Reduced motion toggle
        const reduceMotionToggle = Utils.dom.find('#reduce-motion');
        if (reduceMotionToggle) {
            reduceMotionToggle.checked = this.systems.accessibility.reducedMotion;

            Utils.dom.on(reduceMotionToggle, 'change', () => {
                this.systems.accessibility.toggleReducedMotion();
            });
        }

        // Difficulty mode selector
        const difficultySelect = Utils.dom.find('#difficulty-mode');
        if (difficultySelect) {
            difficultySelect.value = StorageManager.getSetting('gameplay.difficulty') || 'adaptive';

            Utils.dom.on(difficultySelect, 'change', () => {
                StorageManager.setSetting('gameplay.difficulty', difficultySelect.value);
            });
        }

        // Auto hints toggle
        const autoHintsToggle = Utils.dom.find('#auto-hints');
        if (autoHintsToggle) {
            autoHintsToggle.checked = StorageManager.getSetting('gameplay.autoHints') || false;

            Utils.dom.on(autoHintsToggle, 'change', () => {
                StorageManager.setSetting('gameplay.autoHints', autoHintsToggle.checked);
            });
        }

        // Sound effects toggle
        const soundToggle = Utils.dom.find('#sound-effects');
        if (soundToggle) {
            soundToggle.checked = StorageManager.getSetting('gameplay.soundEffects') !== false;

            Utils.dom.on(soundToggle, 'change', () => {
                StorageManager.setSetting('gameplay.soundEffects', soundToggle.checked);
            });
        }

        // Data export button
        const exportBtn = Utils.dom.find('#export-data');
        if (exportBtn) {
            Utils.dom.on(exportBtn, 'click', () => {
                this.exportUserData();
            });
        }

        // Data reset button
        const resetBtn = Utils.dom.find('#reset-data');
        if (resetBtn) {
            Utils.dom.on(resetBtn, 'click', () => {
                this.confirmDataReset();
            });
        }
    }

    async checkFirstTimeUser() {
        const userData = StorageManager.getUserData();

        if (userData.joinDate === new Date().toISOString().split('T')[0]) {
            // First time user
            await this.showWelcomeMessage();
            this.trackFirstTimeUser();
        }
    }

    async showWelcomeMessage() {
        // Show welcome modal or tutorial
        this.systems.accessibility.announce(
            'Welcome to MindForge! This is a cognitive training game designed to develop your logical reasoning skills through 12 specialized chambers.',
            'polite'
        );

        // Could add a welcome modal here
        console.log('👋 Welcome to MindForge! New user detected.');
    }

    trackFirstTimeUser() {
        this.systems.analytics.trackEvent('first_time_user', {
            userAgent: navigator.userAgent,
            timestamp: Date.now()
        });
    }

    loadInitialView() {
        // Load the chambers view by default
        this.systems.gameState.showView('chambers');
    }

    setupAutoSave() {
        // Auto-save every 30 seconds
        setInterval(() => {
            if (this.initialized) {
                StorageManager.saveData();
                this.systems.analytics.saveAnalyticsData();
            }
        }, 30000);

        // Save on visibility change (tab switch, etc.)
        Utils.dom.on(document, 'visibilitychange', () => {
            if (document.hidden && this.initialized) {
                StorageManager.saveData();
                this.systems.analytics.saveAnalyticsData();
            }
        });
    }

    setupErrorHandling() {
        // Global error handler
        window.addEventListener('error', (event) => {
            console.error('Global error:', event.error);
            this.systems.analytics.trackErrorOccurrence(event.error, {
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno
            });
        });

        // Unhandled promise rejection handler
        window.addEventListener('unhandledrejection', (event) => {
            console.error('Unhandled promise rejection:', event.reason);
            this.systems.analytics.trackErrorOccurrence(
                new Error(event.reason),
                { type: 'unhandled_promise_rejection' }
            );
        });
    }

    async startApplication() {
        await this.delay(500); // Allow final loading animation

        const loadingScreen = Utils.dom.find('#loading-screen');
        const app = Utils.dom.find('#app');

        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }

        if (app) {
            app.style.display = 'flex';
        }

        // Announce application ready
        setTimeout(() => {
            this.systems.accessibility.announce(
                'MindForge application loaded successfully. You are now in the Chambers view.',
                'polite'
            );
        }, 1000);

        // Track application start
        this.systems.analytics.trackEvent('application_start', {
            loadTime: Date.now() - this.systems.analytics.sessionStartTime,
            timestamp: Date.now()
        });
    }

    showErrorScreen(error) {
        const loadingScreen = Utils.dom.find('#loading-screen');
        if (!loadingScreen) return;

        loadingScreen.innerHTML = `
            <div class="loading-content">
                <div class="forge-logo">❌</div>
                <h1>Error Loading MindForge</h1>
                <p>Sorry, something went wrong while loading the application.</p>
                <details style="margin-top: 20px; color: rgba(255,255,255,0.8);">
                    <summary>Error Details</summary>
                    <pre style="margin-top: 10px; font-size: 12px; text-align: left;">${error.stack || error.message}</pre>
                </details>
                <button onclick="window.location.reload()" style="margin-top: 20px; padding: 10px 20px; background: white; color: #333; border: none; border-radius: 5px; cursor: pointer;">
                    Reload Application
                </button>
            </div>
        `;
    }

    // Utility methods
    async delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    exportUserData() {
        try {
            const data = StorageManager.exportData();
            const analyticsData = this.systems.analytics.exportAnalyticsData();

            const exportData = {
                userData: data,
                analytics: JSON.parse(analyticsData),
                exportedAt: new Date().toISOString()
            };

            const blob = new Blob([JSON.stringify(exportData, null, 2)], {
                type: 'application/json'
            });

            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `mindforge-data-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            this.systems.accessibility.announce('Data exported successfully', 'polite');

        } catch (error) {
            console.error('Error exporting data:', error);
            this.systems.accessibility.announce('Error exporting data', 'assertive');
        }
    }

    confirmDataReset() {
        const confirmed = confirm(
            'Are you sure you want to reset all your progress? This action cannot be undone.'
        );

        if (confirmed) {
            try {
                StorageManager.resetAllData();
                this.systems.analytics.clearAnalyticsData();

                this.systems.accessibility.announce(
                    'All data has been reset. The page will reload.',
                    'assertive'
                );

                // Reload the page to reset the application state
                setTimeout(() => {
                    window.location.reload();
                }, 2000);

            } catch (error) {
                console.error('Error resetting data:', error);
                this.systems.accessibility.announce('Error resetting data', 'assertive');
            }
        }
    }

    // Public API methods
    getPuzzleEngine() {
        return this.systems.puzzleEngine;
    }

    getGameState() {
        return this.systems.gameState;
    }

    getStorageManager() {
        return this.systems.storage;
    }

    getAnalytics() {
        return this.systems.analytics;
    }

    // Development/Debug methods
    debugInfo() {
        return {
            initialized: this.initialized,
            systems: Object.keys(this.systems),
            userData: StorageManager.getUserData(),
            gameState: {
                currentView: this.systems.gameState.currentView,
                currentChamber: this.systems.gameState.currentChamber,
                currentPuzzle: this.systems.gameState.currentPuzzle
            },
            analytics: this.systems.analytics.generateSessionReport()
        };
    }

    // Performance monitoring
    getPerformanceMetrics() {
        return {
            memoryUsage: window.performance.memory ? {
                used: window.performance.memory.usedJSHeapSize,
                total: window.performance.memory.totalJSHeapSize,
                limit: window.performance.memory.jsHeapSizeLimit
            } : null,
            timing: window.performance.timing,
            navigation: window.performance.navigation
        };
    }
}

// Initialize the application when DOM is ready
let MindForge;

if (document.readyState === 'loading') {
    Utils.dom.on(document, 'DOMContentLoaded', () => {
        MindForge = new MindForgeApp();
        MindForge.init();
    });
} else {
    MindForge = new MindForgeApp();
    MindForge.init();
}

// Make MindForge globally available for debugging
window.MindForge = MindForge;

// Service Worker registration for offline capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MindForgeApp;
}