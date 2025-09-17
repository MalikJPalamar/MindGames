/**
 * MindForge: The 12 Chambers of Logic - Puzzle Engine
 */

class PuzzleEngine {
    constructor() {
        this.chambers = {
            patternRecognition: PatternRecognitionPuzzles,
            logicalSequences: LogicalSequencesPuzzles,
            spatialReasoning: SpatialReasoningPuzzles,
            deductiveReasoning: DeductiveReasoningPuzzles
        };

        this.currentPuzzle = null;
        this.puzzleStartTime = null;
        this.currentChamber = null;
        this.selectedAnswer = null;

        this.bindEvents();
    }

    bindEvents() {
        // Submit answer button
        const submitBtn = Utils.dom.find('#submit-answer');
        if (submitBtn) {
            Utils.dom.on(submitBtn, 'click', () => {
                this.submitAnswer();
            });
        }

        // Hint button
        const hintBtn = Utils.dom.find('#hint-btn');
        if (hintBtn) {
            Utils.dom.on(hintBtn, 'click', () => {
                this.showHint();
            });
        }

        // Listen for chamber starts
        GameState.subscribe('chamberChange', (data) => {
            this.loadChamber(data.chamberId);
        });
    }

    loadChamber(chamberId) {
        if (!this.chambers[chamberId]) {
            console.error('Chamber not found:', chamberId);
            return false;
        }

        this.currentChamber = chamberId;
        this.startRandomPuzzle(chamberId);
        return true;
    }

    startRandomPuzzle(chamberId, difficulty = null) {
        const chamber = this.chambers[chamberId];
        if (!chamber) return false;

        // Get adaptive difficulty if not specified
        if (!difficulty) {
            difficulty = this.getAdaptiveDifficulty(chamberId);
        }

        const puzzle = chamber.getRandomPuzzle(difficulty);
        if (!puzzle) return false;

        this.startPuzzle(puzzle, chamberId);
        return true;
    }

    startPuzzle(puzzle, chamberId) {
        this.currentPuzzle = puzzle;
        this.currentChamber = chamberId;
        this.puzzleStartTime = Date.now();
        this.selectedAnswer = null;

        // Reset puzzle state
        GameState.resetPuzzleState();

        // Open puzzle modal
        GameState.openPuzzleModal(puzzle);

        // Render the puzzle
        this.renderCurrentPuzzle();

        // Update UI elements
        this.updatePuzzleUI();

        Utils.a11y.announce(`Starting ${puzzle.title} puzzle`);
    }

    renderCurrentPuzzle() {
        if (!this.currentPuzzle || !this.currentChamber) return;

        const puzzleContent = Utils.dom.find('#puzzle-content');
        if (!puzzleContent) return;

        const chamber = this.chambers[this.currentChamber];
        chamber.renderPuzzle(this.currentPuzzle, puzzleContent);

        // Set up answer input if the chamber doesn't handle it
        if (!this.currentPuzzle.options) {
            chamber.renderAnswerInput(this.currentPuzzle, puzzleContent);
        }
    }

    updatePuzzleUI() {
        if (!this.currentPuzzle) return;

        // Update title
        const titleElement = Utils.dom.find('#puzzle-title');
        if (titleElement) {
            titleElement.textContent = this.currentPuzzle.title;
        }

        // Update difficulty badge
        const difficultyBadge = Utils.dom.find('#puzzle-difficulty');
        if (difficultyBadge) {
            difficultyBadge.textContent = this.currentPuzzle.difficulty;
            difficultyBadge.className = `difficulty-badge ${this.currentPuzzle.difficulty.toLowerCase()}`;
        }

        // Update type badge
        const typeBadge = Utils.dom.find('#puzzle-type');
        if (typeBadge) {
            typeBadge.textContent = this.currentPuzzle.type;
        }

        // Reset attempts and hints
        const attemptsElement = Utils.dom.find('#puzzle-attempts');
        if (attemptsElement) {
            attemptsElement.textContent = 'Attempts: 0';
        }

        const hintsElement = Utils.dom.find('#hints-remaining');
        if (hintsElement) {
            hintsElement.textContent = '3';
        }

        // Enable hint button
        const hintBtn = Utils.dom.find('#hint-btn');
        if (hintBtn) {
            hintBtn.disabled = false;
        }

        // Clear feedback
        const feedbackElement = Utils.dom.find('#feedback');
        if (feedbackElement) {
            feedbackElement.innerHTML = '';
            feedbackElement.className = 'feedback';
        }

        // Clear hint text
        const hintText = Utils.dom.find('#hint-text');
        if (hintText) {
            hintText.innerHTML = '';
        }

        // Disable submit button initially
        const submitBtn = Utils.dom.find('#submit-answer');
        if (submitBtn) {
            submitBtn.disabled = true;
        }
    }

    submitAnswer() {
        if (!this.currentPuzzle || !this.currentChamber) return;

        const chamber = this.chambers[this.currentChamber];
        let userAnswer = this.getUserAnswer();

        if (userAnswer === null || userAnswer === undefined) {
            this.showFeedback('Please provide an answer before submitting.', 'warning');
            return;
        }

        // Increment attempts
        GameState.puzzleState.attempts++;
        GameState.puzzleState.timeSpent = Math.floor((Date.now() - this.puzzleStartTime) / 1000);

        // Check answer
        const isCorrect = chamber.checkAnswer(this.currentPuzzle, userAnswer);
        GameState.puzzleState.isCorrect = isCorrect;

        // Update attempts display
        const attemptsElement = Utils.dom.find('#puzzle-attempts');
        if (attemptsElement) {
            attemptsElement.textContent = `Attempts: ${GameState.puzzleState.attempts}`;
        }

        if (isCorrect) {
            this.handleCorrectAnswer();
        } else {
            this.handleIncorrectAnswer();
        }
    }

    getUserAnswer() {
        // Try to get answer from chamber-specific method
        const chamber = this.chambers[this.currentChamber];
        if (chamber.getUserAnswer) {
            return chamber.getUserAnswer();
        }

        // Try selected answer (for multiple choice)
        if (this.selectedAnswer !== null) {
            return this.selectedAnswer;
        }

        // Try input fields
        const inputs = [
            '#spatial-answer',
            '#sequence-answer',
            '#color-answer',
            '#number-answer',
            '#text-answer',
            '#deductive-answer'
        ];

        for (const selector of inputs) {
            const input = Utils.dom.find(selector);
            if (input && input.value.trim()) {
                return input.value.trim();
            }
        }

        return null;
    }

    handleCorrectAnswer() {
        this.showFeedback('Excellent! You solved the puzzle correctly!', 'success');

        // Calculate XP
        const xpGained = this.calculateXP();
        const levelResult = StorageManager.updateUserXP(xpGained);

        // Update game state
        GameState.completePuzzle(true);

        // Save puzzle progress
        this.savePuzzleProgress(true);

        // Show XP and level up notifications
        this.showXPNotification(xpGained, levelResult);

        // Check for achievements
        this.checkPuzzleAchievements();

        // Close modal after delay
        setTimeout(() => {
            GameState.closePuzzleModal();
        }, 3000);
    }

    handleIncorrectAnswer() {
        let feedback = 'That\'s not quite right. ';

        // Add specific feedback based on attempt count
        if (GameState.puzzleState.attempts === 1) {
            feedback += 'Take another look at the problem.';
        } else if (GameState.puzzleState.attempts === 2) {
            feedback += 'Consider using a hint if you need help.';
        } else {
            feedback += 'Try breaking down the problem step by step.';
        }

        this.showFeedback(feedback, 'error');

        // Provide additional feedback based on chamber type
        this.showChamberSpecificFeedback();
    }

    showChamberSpecificFeedback() {
        const chamber = this.chambers[this.currentChamber];
        if (!chamber || !chamber.analyzeUserAnswer) return;

        const userAnswer = this.getUserAnswer();
        const analysis = chamber.analyzeUserAnswer(this.currentPuzzle, userAnswer);

        if (analysis && analysis.suggestions && analysis.suggestions.length > 0) {
            const suggestion = Utils.randomChoice(analysis.suggestions);
            setTimeout(() => {
                this.showFeedback(`Tip: ${suggestion}`, 'info');
            }, 2000);
        }
    }

    showHint() {
        if (!this.currentPuzzle || !this.currentChamber) return;

        const currentHintLevel = GameState.puzzleState.currentHintLevel;
        if (currentHintLevel >= GameState.puzzleState.maxHints) {
            Utils.a11y.announce('No more hints available for this puzzle');
            return;
        }

        const chamber = this.chambers[this.currentChamber];
        const hintText = chamber.getHint(this.currentPuzzle, currentHintLevel + 1);

        if (!hintText) {
            Utils.a11y.announce('No hint available');
            return;
        }

        // Update hint state
        GameState.puzzleState.currentHintLevel++;
        GameState.puzzleState.hintsUsed++;

        // Display hint
        const hintElement = Utils.dom.find('#hint-text');
        if (hintElement) {
            hintElement.textContent = hintText;
        }

        // Update hints remaining
        const hintsElement = Utils.dom.find('#hints-remaining');
        if (hintsElement) {
            const remaining = GameState.puzzleState.maxHints - GameState.puzzleState.currentHintLevel;
            hintsElement.textContent = remaining.toString();
        }

        // Disable hint button if no more hints
        if (GameState.puzzleState.currentHintLevel >= GameState.puzzleState.maxHints) {
            const hintBtn = Utils.dom.find('#hint-btn');
            if (hintBtn) {
                hintBtn.disabled = true;
            }
        }

        Utils.a11y.announce(`Hint ${GameState.puzzleState.currentHintLevel}: ${hintText}`);
    }

    showFeedback(message, type = 'info') {
        const feedbackElement = Utils.dom.find('#feedback');
        if (!feedbackElement) return;

        feedbackElement.textContent = message;
        feedbackElement.className = `feedback ${type}`;

        Utils.a11y.announce(message);
    }

    calculateXP() {
        let baseXP = 10;
        const difficulty = this.currentPuzzle.difficulty;
        const puzzleState = GameState.puzzleState;

        // Base XP by difficulty
        const difficultyMultipliers = {
            easy: 1,
            medium: 1.5,
            hard: 2
        };

        baseXP *= (difficultyMultipliers[difficulty] || 1);

        // Bonus for fewer attempts
        if (puzzleState.attempts === 1) baseXP += 10;
        else if (puzzleState.attempts === 2) baseXP += 5;
        else if (puzzleState.attempts === 3) baseXP += 2;

        // Bonus for not using hints
        if (puzzleState.hintsUsed === 0) baseXP += 10;
        else if (puzzleState.hintsUsed === 1) baseXP += 5;
        else if (puzzleState.hintsUsed === 2) baseXP += 2;

        // Time bonus (under 2 minutes)
        if (puzzleState.timeSpent < 120) baseXP += 5;
        else if (puzzleState.timeSpent < 300) baseXP += 2;

        return Math.round(baseXP);
    }

    showXPNotification(xpGained, levelResult) {
        let message = `+${xpGained} XP earned!`;

        if (levelResult.levelUp) {
            message += ` Level up! You are now level ${levelResult.newLevel}!`;
            this.showFeedback(message, 'success');
            Utils.a11y.announce(`Congratulations! You gained ${xpGained} experience points and reached level ${levelResult.newLevel}!`);
        } else {
            setTimeout(() => {
                this.showFeedback(message, 'info');
            }, 1000);
        }
    }

    savePuzzleProgress(solved) {
        if (!this.currentPuzzle || !this.currentChamber) return;

        const puzzleData = {
            puzzleId: this.currentPuzzle.id,
            solved: solved,
            timeSpent: GameState.puzzleState.timeSpent,
            hintsUsed: GameState.puzzleState.hintsUsed,
            attempts: GameState.puzzleState.attempts,
            difficulty: this.currentPuzzle.difficulty
        };

        StorageManager.updateChamberProgress(this.currentChamber, puzzleData);

        // Update display
        GameState.updateUserStats();

        // Refresh chambers view if visible
        if (GameState.currentView === 'chambers') {
            GameState.loadChambers();
        }
    }

    checkPuzzleAchievements() {
        const puzzleState = GameState.puzzleState;
        const userData = StorageManager.getUserData();

        // Perfect solve achievement
        if (puzzleState.attempts === 1 && puzzleState.hintsUsed === 0) {
            if (!StorageManager.hasAchievement('perfect_solve')) {
                GameState.unlockAchievement('perfect_solve', 'Perfect Mind', 'Solved a puzzle without hints or wrong attempts');
            }
        }

        // Speed demon achievement
        if (puzzleState.timeSpent < 60) {
            if (!StorageManager.hasAchievement('speed_demon')) {
                GameState.unlockAchievement('speed_demon', 'Speed Demon', 'Solved a puzzle in under 60 seconds');
            }
        }

        // Persistence achievement
        if (puzzleState.attempts >= 5 && puzzleState.isCorrect) {
            if (!StorageManager.hasAchievement('persistent')) {
                GameState.unlockAchievement('persistent', 'Persistent Thinker', 'Solved a puzzle after 5 or more attempts');
            }
        }

        // Chamber-specific achievements
        this.checkChamberAchievements();
    }

    checkChamberAchievements() {
        const chamberData = StorageManager.getChamberData(this.currentChamber);
        if (!chamberData) return;

        // First puzzle in chamber
        if (chamberData.progress.puzzlesSolved === 1) {
            const achievementId = `first_${this.currentChamber}`;
            if (!StorageManager.hasAchievement(achievementId)) {
                const chamberName = chamberData.name;
                GameState.unlockAchievement(achievementId, `${chamberName} Initiate`, `Solved first puzzle in ${chamberName}`);
            }
        }

        // Chamber completion
        if (chamberData.completed && !StorageManager.hasAchievement(`complete_${this.currentChamber}`)) {
            const chamberName = chamberData.name;
            GameState.unlockAchievement(`complete_${this.currentChamber}`, `${chamberName} Master`, `Completed all puzzles in ${chamberName}`);
        }

        // Chamber mastery
        if (chamberData.mastered && !StorageManager.hasAchievement(`master_${this.currentChamber}`)) {
            const chamberName = chamberData.name;
            GameState.unlockAchievement(`master_${this.currentChamber}`, `${chamberName} Grandmaster`, `Mastered ${chamberName} with high accuracy`);
        }
    }

    getAdaptiveDifficulty(chamberId) {
        const chamberData = StorageManager.getChamberData(chamberId);
        if (!chamberData) return 'easy';

        const accuracy = chamberData.progress.accuracy;
        const puzzlesSolved = chamberData.progress.puzzlesSolved;

        // Start with easy puzzles
        if (puzzlesSolved < 3) return 'easy';

        // Adaptive logic based on performance
        if (accuracy >= 80 && puzzlesSolved >= 10) return 'hard';
        if (accuracy >= 60 && puzzlesSolved >= 5) return 'medium';

        return 'easy';
    }

    // Get specific puzzle by ID
    getPuzzle(chamberId, puzzleId) {
        const chamber = this.chambers[chamberId];
        if (!chamber) return null;

        return chamber.getPuzzle(puzzleId);
    }

    // Get puzzles by criteria
    getPuzzles(chamberId, criteria = {}) {
        const chamber = this.chambers[chamberId];
        if (!chamber) return [];

        let puzzles = chamber.puzzles || [];

        if (criteria.difficulty) {
            puzzles = puzzles.filter(p => p.difficulty === criteria.difficulty);
        }

        if (criteria.category) {
            puzzles = puzzles.filter(p => p.category === criteria.category);
        }

        if (criteria.type) {
            puzzles = puzzles.filter(p => p.type === criteria.type);
        }

        return puzzles;
    }

    // Restart current puzzle
    restartPuzzle() {
        if (!this.currentPuzzle || !this.currentChamber) return;

        this.startPuzzle(this.currentPuzzle, this.currentChamber);
    }

    // Skip to next puzzle
    nextPuzzle() {
        if (!this.currentChamber) return;

        this.startRandomPuzzle(this.currentChamber);
    }

    // Get hint without consuming hint count (for preview)
    previewHint(hintLevel) {
        if (!this.currentPuzzle || !this.currentChamber) return null;

        const chamber = this.chambers[this.currentChamber];
        return chamber.getHint(this.currentPuzzle, hintLevel);
    }

    // Get puzzle statistics
    getPuzzleStats(chamberId) {
        const chamberData = StorageManager.getChamberData(chamberId);
        if (!chamberData) return null;

        return {
            totalPuzzles: chamberData.progress.totalPuzzles,
            solved: chamberData.progress.puzzlesSolved,
            accuracy: chamberData.progress.accuracy,
            averageTime: chamberData.progress.averageTime,
            bestTime: chamberData.progress.bestTime,
            perfectSolves: chamberData.progress.perfectSolves,
            hintsUsed: chamberData.progress.hintsUsed
        };
    }

    // Reset chamber progress
    resetChamber(chamberId) {
        return StorageManager.resetChamberProgress(chamberId);
    }

    // Get educational content
    getEducationalContent(chamberId) {
        const chamber = this.chambers[chamberId];
        if (!chamber) return null;

        // Different chambers may have different educational methods
        if (chamber.getSequenceTypes) return chamber.getSequenceTypes();
        if (chamber.getSpatialConcepts) return chamber.getSpatialConcepts();
        if (chamber.getLogicalForms) return chamber.getLogicalForms();

        return null;
    }
}

// Create global instance
window.PuzzleEngine = new PuzzleEngine();