/**
 * MindForge: The 12 Chambers of Logic - Game State Management
 */

class GameStateManager {
    constructor() {
        this.currentView = 'chambers';
        this.currentChamber = null;
        this.currentPuzzle = null;
        this.puzzleStartTime = null;
        this.sessionStartTime = Date.now();
        this.isGameActive = false;
        this.isPaused = false;

        this.observers = {
            viewChange: [],
            chamberChange: [],
            puzzleStart: [],
            puzzleComplete: [],
            userProgress: [],
            achievementUnlocked: []
        };

        this.puzzleState = {
            isActive: false,
            currentHintLevel: 0,
            maxHints: 3,
            attempts: 0,
            timeSpent: 0,
            hintsUsed: 0,
            userAnswers: [],
            isCorrect: false
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.loadInitialState();
        this.checkAchievements();
    }

    bindEvents() {
        // Navigation events
        Utils.dom.on(document, 'DOMContentLoaded', () => {
            this.initializeUI();
        });

        // Visibility change (page focus/blur)
        Utils.dom.on(document, 'visibilitychange', () => {
            if (document.hidden) {
                this.pauseGame();
            } else {
                this.resumeGame();
            }
        });

        // Keyboard shortcuts
        Utils.dom.on(document, 'keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });

        // Beforeunload (save progress)
        Utils.dom.on(window, 'beforeunload', () => {
            this.saveCurrentState();
        });
    }

    initializeUI() {
        this.setupNavigation();
        this.setupModals();
        this.updateUserStats();
        this.showView('chambers');
        this.hideLoadingScreen();
    }

    hideLoadingScreen() {
        const loadingScreen = Utils.dom.find('#loading-screen');
        const app = Utils.dom.find('#app');

        if (loadingScreen && app) {
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                app.style.display = 'flex';
                Utils.a11y.announce('MindForge application loaded successfully');
            }, 2000);
        }
    }

    setupNavigation() {
        const navButtons = Utils.dom.findAll('.nav-btn');

        navButtons.forEach(btn => {
            Utils.dom.on(btn, 'click', (e) => {
                const viewId = btn.id.replace('-btn', '');
                this.showView(viewId);
            });
        });
    }

    setupModals() {
        const puzzleModal = Utils.dom.find('#puzzle-modal');
        const closeBtn = Utils.dom.find('#close-puzzle');
        const backdrop = Utils.dom.find('.modal-backdrop');

        if (closeBtn) {
            Utils.dom.on(closeBtn, 'click', () => {
                this.closePuzzleModal();
            });
        }

        if (backdrop) {
            Utils.dom.on(backdrop, 'click', () => {
                this.closePuzzleModal();
            });
        }

        // Escape key to close modal
        Utils.dom.on(document, 'keydown', (e) => {
            if (e.key === 'Escape' && puzzleModal && puzzleModal.style.display !== 'none') {
                this.closePuzzleModal();
            }
        });
    }

    showView(viewId) {
        // Update navigation
        const navButtons = Utils.dom.findAll('.nav-btn');
        navButtons.forEach(btn => {
            const isActive = btn.id === `${viewId}-btn`;
            Utils.dom.toggleClass(btn, 'active');
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });

        // Update views
        const views = Utils.dom.findAll('.view');
        views.forEach(view => {
            Utils.dom.removeClass(view, 'active');
        });

        const targetView = Utils.dom.find(`#${viewId}-view`);
        if (targetView) {
            Utils.dom.addClass(targetView, 'active');
            this.currentView = viewId;

            // Load view-specific content
            this.loadViewContent(viewId);

            // Notify observers
            this.notifyObservers('viewChange', { viewId, targetView });

            // Announce to screen readers
            const viewTitle = targetView.querySelector('h2');
            if (viewTitle) {
                Utils.a11y.announce(`Navigated to ${viewTitle.textContent}`);
            }
        }
    }

    loadViewContent(viewId) {
        switch (viewId) {
            case 'chambers':
                this.loadChambers();
                break;
            case 'progress':
                this.loadProgress();
                break;
            case 'achievements':
                this.loadAchievements();
                break;
            case 'settings':
                this.loadSettings();
                break;
        }
    }

    loadChambers() {
        const chambersGrid = Utils.dom.find('.chambers-grid');
        if (!chambersGrid) return;

        chambersGrid.innerHTML = '';

        const chambers = StorageManager.data.chambers;
        const chamberOrder = Object.values(chambers).sort((a, b) => a.order - b.order);

        chamberOrder.forEach(chamber => {
            const chamberElement = this.createChamberCard(chamber);
            chambersGrid.appendChild(chamberElement);
        });
    }

    createChamberCard(chamber) {
        const isLocked = !chamber.unlocked;
        const progressPercentage = Utils.percentage(chamber.progress.puzzlesSolved, chamber.progress.totalPuzzles);

        const chamberCard = Utils.dom.create('div', {
            className: `chamber-card ${isLocked ? 'locked' : ''} ${chamber.completed ? 'completed' : ''}`,
            tabindex: isLocked ? '-1' : '0',
            role: 'button',
            'aria-label': `${chamber.name} chamber. ${isLocked ? 'Locked' : 'Available'}. Progress: ${progressPercentage}%`,
            'data-chamber-id': chamber.id
        });

        // Status badge
        const statusBadge = Utils.dom.create('div', {
            className: `chamber-status ${this.getChamberStatus(chamber)}`
        }, [this.getChamberStatusText(chamber)]);

        // Chamber header
        const chamberHeader = Utils.dom.create('div', { className: 'chamber-header' });

        const chamberIcon = Utils.dom.create('div', {
            className: 'chamber-icon',
            'aria-hidden': 'true'
        }, [this.getChamberIcon(chamber.id)]);

        const chamberInfo = Utils.dom.create('div');
        const chamberNumber = Utils.dom.create('div', {
            className: 'chamber-number'
        }, [`Chamber ${chamber.order}`]);

        const chamberTitle = Utils.dom.create('h3', {
            className: 'chamber-title'
        }, [chamber.name]);

        chamberInfo.appendChild(chamberNumber);
        chamberInfo.appendChild(chamberTitle);
        chamberHeader.appendChild(chamberIcon);
        chamberHeader.appendChild(chamberInfo);

        // Chamber description
        const chamberDescription = Utils.dom.create('p', {
            className: 'chamber-description'
        }, [this.getChamberDescription(chamber.id)]);

        // Chamber stats
        const chamberStats = Utils.dom.create('div', { className: 'chamber-stats' });

        const stats = [
            { label: 'Solved', value: chamber.progress.puzzlesSolved },
            { label: 'Accuracy', value: `${chamber.progress.accuracy}%` },
            { label: 'Best Time', value: chamber.progress.bestTime > 0 ? Utils.formatTime(chamber.progress.bestTime) : '--:--' }
        ];

        stats.forEach(stat => {
            const statElement = Utils.dom.create('div', { className: 'chamber-stat' });
            const statValue = Utils.dom.create('span', { className: 'chamber-stat-value' }, [stat.value.toString()]);
            const statLabel = Utils.dom.create('span', { className: 'chamber-stat-label' }, [stat.label]);

            statElement.appendChild(statValue);
            statElement.appendChild(statLabel);
            chamberStats.appendChild(statElement);
        });

        // Progress section
        const progressSection = Utils.dom.create('div', { className: 'chamber-progress' });
        const progressLabel = Utils.dom.create('div', { className: 'progress-label' });

        progressLabel.appendChild(Utils.dom.create('span', {}, ['Progress']));
        progressLabel.appendChild(Utils.dom.create('span', {}, [`${progressPercentage}%`]));

        const progressBar = Utils.dom.create('div', { className: 'progress-bar' });
        const progressFill = Utils.dom.create('div', {
            className: 'progress-fill',
            style: `width: ${progressPercentage}%`,
            'aria-hidden': 'true'
        });

        progressBar.appendChild(progressFill);
        progressSection.appendChild(progressLabel);
        progressSection.appendChild(progressBar);

        // Actions
        const chamberActions = Utils.dom.create('div', { className: 'chamber-actions' });

        if (!isLocked) {
            const startBtn = Utils.dom.create('button', {
                className: 'chamber-btn chamber-btn-primary',
                'aria-label': `Start ${chamber.name} chamber`
            }, [chamber.progress.puzzlesSolved > 0 ? 'Continue' : 'Start']);

            Utils.dom.on(startBtn, 'click', (e) => {
                e.stopPropagation();
                this.startChamber(chamber.id);
            });

            chamberActions.appendChild(startBtn);
        }

        // Build card
        chamberCard.appendChild(statusBadge);
        chamberCard.appendChild(chamberHeader);
        chamberCard.appendChild(chamberDescription);
        chamberCard.appendChild(chamberStats);
        chamberCard.appendChild(progressSection);
        chamberCard.appendChild(chamberActions);

        // Click handler for unlocked chambers
        if (!isLocked) {
            Utils.dom.on(chamberCard, 'click', () => {
                this.startChamber(chamber.id);
            });

            Utils.dom.on(chamberCard, 'keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.startChamber(chamber.id);
                }
            });
        }

        return chamberCard;
    }

    getChamberIcon(chamberId) {
        const icons = {
            patternRecognition: '🧩',
            logicalSequences: '🔢',
            spatialReasoning: '📐',
            deductiveReasoning: '🔍',
            inductiveReasoning: '🧮',
            conditionalLogic: '⚡',
            mathematicalLogic: '∑',
            verbalReasoning: '💬',
            setTheory: '∈',
            logicalParadoxes: '♾️',
            analyticalThinking: '🔬',
            metaReasoning: '🧠'
        };
        return icons[chamberId] || '🏛️';
    }

    getChamberDescription(chamberId) {
        const descriptions = {
            patternRecognition: 'Identify patterns in visual sequences and predict missing elements',
            logicalSequences: 'Complete number and symbol sequences using logical reasoning',
            spatialReasoning: 'Manipulate and visualize objects in space through mental rotation',
            deductiveReasoning: 'Draw specific conclusions from general principles and premises',
            inductiveReasoning: 'Form general principles from specific observations and examples',
            conditionalLogic: 'Master if-then statements and logical implications',
            mathematicalLogic: 'Apply mathematical principles to solve logical problems',
            verbalReasoning: 'Analyze language, meaning, and logical relationships in text',
            setTheory: 'Work with collections, unions, intersections, and set operations',
            logicalParadoxes: 'Explore contradictions and paradoxes in logical thinking',
            analyticalThinking: 'Break down complex problems into manageable components',
            metaReasoning: 'Think about thinking itself and metacognitive strategies'
        };
        return descriptions[chamberId] || 'Develop your logical reasoning skills through challenging puzzles';
    }

    getChamberStatus(chamber) {
        if (!chamber.unlocked) return 'locked';
        if (chamber.mastered) return 'mastered';
        if (chamber.completed) return 'completed';
        if (chamber.progress.puzzlesSolved > 0) return 'in-progress';
        return 'available';
    }

    getChamberStatusText(chamber) {
        const status = this.getChamberStatus(chamber);
        const statusTexts = {
            locked: 'Locked',
            available: 'Available',
            'in-progress': 'In Progress',
            completed: 'Completed',
            mastered: 'Mastered'
        };
        return statusTexts[status] || 'Available';
    }

    startChamber(chamberId) {
        const chamber = StorageManager.getChamberData(chamberId);
        if (!chamber || !chamber.unlocked) return;

        this.currentChamber = chamberId;
        this.notifyObservers('chamberChange', { chamberId, chamber });

        // Start with a random puzzle from the chamber
        this.startRandomPuzzle(chamberId);
    }

    startRandomPuzzle(chamberId) {
        // This will be implemented with the puzzle engine
        console.log('Starting random puzzle for chamber:', chamberId);
        Utils.a11y.announce(`Starting puzzle in ${chamberId} chamber`);
    }

    openPuzzleModal(puzzleData) {
        const modal = Utils.dom.find('#puzzle-modal');
        if (!modal) return;

        this.currentPuzzle = puzzleData;
        this.puzzleStartTime = Date.now();
        this.resetPuzzleState();

        // Update modal content
        this.updatePuzzleModal(puzzleData);

        // Show modal
        modal.style.display = 'flex';
        modal.setAttribute('aria-hidden', 'false');

        // Focus management
        const firstFocusable = modal.querySelector('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (firstFocusable) {
            Utils.a11y.focus(firstFocusable);
        }

        // Trap focus in modal
        this.focusTrap = Utils.a11y.trapFocus(modal);

        this.notifyObservers('puzzleStart', { puzzle: puzzleData });
        Utils.a11y.announce('Puzzle opened');
    }

    updatePuzzleModal(puzzleData) {
        // Update title
        const titleElement = Utils.dom.find('#puzzle-title');
        if (titleElement) {
            titleElement.textContent = puzzleData.title;
        }

        // Update difficulty badge
        const difficultyBadge = Utils.dom.find('#puzzle-difficulty');
        if (difficultyBadge) {
            difficultyBadge.textContent = puzzleData.difficulty;
            difficultyBadge.className = `difficulty-badge ${puzzleData.difficulty.toLowerCase()}`;
        }

        // Update type badge
        const typeBadge = Utils.dom.find('#puzzle-type');
        if (typeBadge) {
            typeBadge.textContent = puzzleData.type;
        }

        // Update stats
        const attemptsElement = Utils.dom.find('#puzzle-attempts');
        if (attemptsElement) {
            attemptsElement.textContent = `Attempts: ${this.puzzleState.attempts}`;
        }

        // Update hints remaining
        const hintsElement = Utils.dom.find('#hints-remaining');
        if (hintsElement) {
            hintsElement.textContent = this.puzzleState.maxHints - this.puzzleState.currentHintLevel;
        }

        // Clear previous content
        const contentElement = Utils.dom.find('#puzzle-content');
        const answerElement = Utils.dom.find('#answer-input');
        const feedbackElement = Utils.dom.find('#feedback');

        if (contentElement) contentElement.innerHTML = '';
        if (answerElement) answerElement.innerHTML = '';
        if (feedbackElement) feedbackElement.innerHTML = '';

        // This will be expanded when puzzle types are implemented
    }

    closePuzzleModal() {
        const modal = Utils.dom.find('#puzzle-modal');
        if (!modal) return;

        modal.style.display = 'none';
        modal.setAttribute('aria-hidden', 'true');

        // Remove focus trap
        if (this.focusTrap) {
            this.focusTrap();
            this.focusTrap = null;
        }

        // Save progress if puzzle was started
        if (this.currentPuzzle && this.puzzleStartTime) {
            this.savePuzzleProgress(false); // Not completed
        }

        this.currentPuzzle = null;
        this.puzzleStartTime = null;
        this.resetPuzzleState();

        Utils.a11y.announce('Puzzle closed');
    }

    resetPuzzleState() {
        this.puzzleState = {
            isActive: true,
            currentHintLevel: 0,
            maxHints: 3,
            attempts: 0,
            timeSpent: 0,
            hintsUsed: 0,
            userAnswers: [],
            isCorrect: false
        };
    }

    submitPuzzleAnswer(answer) {
        if (!this.currentPuzzle) return;

        this.puzzleState.attempts++;
        this.puzzleState.userAnswers.push(answer);

        // Calculate time spent
        if (this.puzzleStartTime) {
            this.puzzleState.timeSpent = Math.floor((Date.now() - this.puzzleStartTime) / 1000);
        }

        // Check answer (this will be implemented with specific puzzle types)
        const isCorrect = this.checkPuzzleAnswer(answer);
        this.puzzleState.isCorrect = isCorrect;

        if (isCorrect) {
            this.completePuzzle(true);
        } else {
            this.showFeedback('Try again! Consider using a hint if you need help.', 'error');
        }

        // Update attempts display
        const attemptsElement = Utils.dom.find('#puzzle-attempts');
        if (attemptsElement) {
            attemptsElement.textContent = `Attempts: ${this.puzzleState.attempts}`;
        }
    }

    checkPuzzleAnswer(answer) {
        // This will be implemented with specific puzzle types
        return false;
    }

    showHint() {
        if (this.puzzleState.currentHintLevel >= this.puzzleState.maxHints) {
            Utils.a11y.announce('No more hints available');
            return;
        }

        this.puzzleState.currentHintLevel++;
        this.puzzleState.hintsUsed++;

        // Get hint text (this will be implemented with specific puzzle types)
        const hintText = this.getCurrentHint();

        const hintElement = Utils.dom.find('#hint-text');
        if (hintElement) {
            hintElement.textContent = hintText;
        }

        // Update hints remaining
        const hintsElement = Utils.dom.find('#hints-remaining');
        if (hintsElement) {
            hintsElement.textContent = this.puzzleState.maxHints - this.puzzleState.currentHintLevel;
        }

        // Disable hint button if no more hints
        const hintBtn = Utils.dom.find('#hint-btn');
        if (hintBtn && this.puzzleState.currentHintLevel >= this.puzzleState.maxHints) {
            hintBtn.disabled = true;
        }

        Utils.a11y.announce(`Hint ${this.puzzleState.currentHintLevel}: ${hintText}`);
    }

    getCurrentHint() {
        // This will be implemented with specific puzzle types
        return `Hint ${this.puzzleState.currentHintLevel}: Think about the pattern...`;
    }

    showFeedback(message, type = 'info') {
        const feedbackElement = Utils.dom.find('#feedback');
        if (!feedbackElement) return;

        feedbackElement.textContent = message;
        feedbackElement.className = `feedback ${type}`;

        Utils.a11y.announce(message);
    }

    completePuzzle(solved) {
        this.savePuzzleProgress(solved);

        if (solved) {
            this.showFeedback('Excellent! Puzzle solved!', 'success');

            // Award XP
            const xpGained = this.calculateXP();
            const levelResult = StorageManager.updateUserXP(xpGained);

            if (levelResult.levelUp) {
                Utils.a11y.announce(`Congratulations! You've reached level ${levelResult.newLevel}!`);
            }

            // Check for achievements
            this.checkAchievements();

            // Close modal after delay
            setTimeout(() => {
                this.closePuzzleModal();
            }, 2000);
        }

        this.notifyObservers('puzzleComplete', {
            puzzle: this.currentPuzzle,
            solved: solved,
            puzzleState: this.puzzleState
        });
    }

    calculateXP() {
        let baseXP = 10;

        // Bonus for fewer attempts
        if (this.puzzleState.attempts === 1) baseXP += 5;
        else if (this.puzzleState.attempts <= 3) baseXP += 2;

        // Bonus for not using hints
        if (this.puzzleState.hintsUsed === 0) baseXP += 5;
        else if (this.puzzleState.hintsUsed === 1) baseXP += 2;

        // Bonus for speed (less than 2 minutes)
        if (this.puzzleState.timeSpent < 120) baseXP += 3;

        return baseXP;
    }

    savePuzzleProgress(solved) {
        if (!this.currentChamber || !this.currentPuzzle) return;

        const puzzleData = {
            puzzleId: this.currentPuzzle.id,
            solved: solved,
            timeSpent: this.puzzleState.timeSpent,
            hintsUsed: this.puzzleState.hintsUsed,
            attempts: this.puzzleState.attempts,
            difficulty: this.currentPuzzle.difficulty
        };

        StorageManager.updateChamberProgress(this.currentChamber, puzzleData);
        this.updateUserStats();
    }

    updateUserStats() {
        const userData = StorageManager.getUserData();

        // Update level display
        const levelElement = Utils.dom.find('#user-level');
        if (levelElement) {
            levelElement.textContent = userData.level;
        }

        // Update XP display
        const xpElement = Utils.dom.find('#user-xp');
        if (xpElement) {
            xpElement.textContent = userData.xp;
        }

        // Update XP progress bar
        const xpProgress = Utils.dom.find('#xp-progress');
        if (xpProgress) {
            const nextLevelXP = StorageManager.getXPForNextLevel();
            const currentLevelXP = userData.totalXp - nextLevelXP + StorageManager.calculateLevel(userData.totalXp) * 50;
            const levelXPRequired = 50 * (userData.level + 1);
            const progressPercentage = Utils.percentage(userData.xp, levelXPRequired);

            xpProgress.style.width = `${progressPercentage}%`;
        }
    }

    loadProgress() {
        const progressContent = Utils.dom.find('.progress-content');
        if (!progressContent) return;

        const stats = StorageManager.getStatistics();
        const userData = StorageManager.getUserData();

        // Update overview stats
        const totalPuzzlesElement = Utils.dom.find('#total-puzzles-solved');
        if (totalPuzzlesElement) {
            Utils.animateNumber(totalPuzzlesElement, 0, stats.totalPuzzlesSolved);
        }

        const streakElement = Utils.dom.find('#current-streak');
        if (streakElement) {
            Utils.animateNumber(streakElement, 0, userData.streak);
        }

        const chambersElement = Utils.dom.find('#chambers-unlocked');
        if (chambersElement) {
            const unlockedCount = Object.values(StorageManager.data.chambers)
                .filter(chamber => chamber.unlocked).length;
            Utils.animateNumber(chambersElement, 0, unlockedCount);
        }
    }

    loadAchievements() {
        // This will be implemented with the achievement system
        console.log('Loading achievements...');
    }

    loadSettings() {
        // Load current settings into the UI
        const highContrastToggle = Utils.dom.find('#high-contrast');
        if (highContrastToggle) {
            highContrastToggle.checked = StorageManager.getSetting('accessibility.highContrast');

            Utils.dom.on(highContrastToggle, 'change', () => {
                this.toggleHighContrast(highContrastToggle.checked);
            });
        }

        // Add other setting handlers...
    }

    toggleHighContrast(enabled) {
        StorageManager.setSetting('accessibility.highContrast', enabled);
        document.body.classList.toggle('high-contrast', enabled);
        Utils.a11y.announce(enabled ? 'High contrast mode enabled' : 'High contrast mode disabled');
    }

    checkAchievements() {
        // This will be expanded with specific achievements
        const userData = StorageManager.getUserData();
        const stats = StorageManager.getStatistics();

        // First puzzle achievement
        if (stats.totalPuzzlesSolved === 1 && !StorageManager.hasAchievement('first_puzzle')) {
            this.unlockAchievement('first_puzzle', 'First Steps', 'Solved your first puzzle!');
        }

        // Level achievements
        if (userData.level >= 5 && !StorageManager.hasAchievement('level_5')) {
            this.unlockAchievement('level_5', 'Rising Mind', 'Reached level 5!');
        }
    }

    unlockAchievement(id, title, description) {
        StorageManager.addAchievement(id, { title, description });
        this.notifyObservers('achievementUnlocked', { id, title, description });
        Utils.a11y.announce(`Achievement unlocked: ${title}`);
    }

    handleKeyboardShortcuts(e) {
        // Global keyboard shortcuts
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case '1':
                    e.preventDefault();
                    this.showView('chambers');
                    break;
                case '2':
                    e.preventDefault();
                    this.showView('progress');
                    break;
                case '3':
                    e.preventDefault();
                    this.showView('achievements');
                    break;
                case '4':
                    e.preventDefault();
                    this.showView('settings');
                    break;
            }
        }

        // Help modal
        if (e.key === 'F1' || (e.key === '?' && !e.ctrlKey && !e.metaKey)) {
            e.preventDefault();
            this.showKeyboardHelp();
        }
    }

    showKeyboardHelp() {
        // Implementation for keyboard help modal
        Utils.a11y.announce('Keyboard shortcuts: Ctrl+1 for Chambers, Ctrl+2 for Progress, Ctrl+3 for Achievements, Ctrl+4 for Settings, F1 for Help');
    }

    pauseGame() {
        if (this.isGameActive && !this.isPaused) {
            this.isPaused = true;
            // Pause timers, save state, etc.
        }
    }

    resumeGame() {
        if (this.isPaused) {
            this.isPaused = false;
            // Resume timers, etc.
        }
    }

    saveCurrentState() {
        // Save any temporary state before page unload
        if (this.currentPuzzle && this.puzzleStartTime) {
            this.savePuzzleProgress(false);
        }
    }

    // Observer pattern for component communication
    subscribe(event, callback) {
        if (this.observers[event]) {
            this.observers[event].push(callback);
        }
    }

    notifyObservers(event, data) {
        if (this.observers[event]) {
            this.observers[event].forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error('Observer callback error:', error);
                }
            });
        }
    }
}

// Create global instance
window.GameState = new GameStateManager();