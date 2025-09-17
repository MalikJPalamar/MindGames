/**
 * MindForge: The 12 Chambers of Logic - Storage Management
 */

class StorageManager {
    constructor() {
        this.storageKey = 'mindforge_data';
        this.settingsKey = 'mindforge_settings';
        this.analyticsKey = 'mindforge_analytics';

        this.defaultData = {
            version: '1.0.0',
            user: {
                id: Utils.generateId(),
                level: 1,
                xp: 0,
                totalXp: 0,
                streak: 0,
                longestStreak: 0,
                lastActiveDate: new Date().toISOString().split('T')[0],
                joinDate: new Date().toISOString(),
                preferences: {
                    difficulty: 'adaptive',
                    soundEnabled: true,
                    hintsEnabled: true,
                    autoHints: false
                }
            },
            chambers: {
                patternRecognition: this.createChamberData('Pattern Recognition', 1),
                logicalSequences: this.createChamberData('Logical Sequences', 2),
                spatialReasoning: this.createChamberData('Spatial Reasoning', 3),
                deductiveReasoning: this.createChamberData('Deductive Reasoning', 4),
                inductiveReasoning: this.createChamberData('Inductive Reasoning', 5),
                conditionalLogic: this.createChamberData('Conditional Logic', 6),
                mathematicalLogic: this.createChamberData('Mathematical Logic', 7),
                verbalReasoning: this.createChamberData('Verbal Reasoning', 8),
                setTheory: this.createChamberData('Set Theory', 9),
                logicalParadoxes: this.createChamberData('Logical Paradoxes', 10),
                analyticalThinking: this.createChamberData('Analytical Thinking', 11),
                metaReasoning: this.createChamberData('Meta-Reasoning', 12)
            },
            achievements: [],
            statistics: {
                totalPuzzlesSolved: 0,
                totalTimeSpent: 0,
                averageAccuracy: 0,
                averageHintsUsed: 0,
                perfectSolves: 0,
                dailyChallengesCompleted: 0,
                weeklyStreaks: 0,
                skillRatings: {
                    patternRecognition: 100,
                    logicalSequences: 100,
                    spatialReasoning: 100,
                    deductiveReasoning: 100,
                    inductiveReasoning: 100,
                    conditionalLogic: 100,
                    mathematicalLogic: 100,
                    verbalReasoning: 100,
                    setTheory: 100,
                    logicalParadoxes: 100,
                    analyticalThinking: 100,
                    metaReasoning: 100
                }
            }
        };

        this.defaultSettings = {
            accessibility: {
                highContrast: false,
                fontSize: 'medium',
                reduceMotion: false,
                screenReaderOptimized: false
            },
            gameplay: {
                difficulty: 'adaptive',
                autoHints: false,
                soundEffects: true,
                animations: true,
                timerVisible: true
            },
            privacy: {
                analytics: true,
                localStorageOnly: true
            }
        };

        this.init();
    }

    createChamberData(name, order) {
        return {
            id: name.toLowerCase().replace(/\s+/g, ''),
            name: name,
            order: order,
            unlocked: order === 1, // Only first chamber unlocked initially
            completed: false,
            mastered: false,
            currentLevel: 1,
            maxLevel: 5,
            progress: {
                puzzlesSolved: 0,
                totalPuzzles: 25,
                averageTime: 0,
                bestTime: 0,
                accuracy: 0,
                hintsUsed: 0,
                attempts: 0,
                perfectSolves: 0
            },
            puzzleHistory: [],
            lastAccessed: null,
            timeSpent: 0,
            rating: 100
        };
    }

    init() {
        this.data = this.loadData();
        this.settings = this.loadSettings();
        this.migrateDataIfNeeded();
        this.validateData();
    }

    loadData() {
        try {
            const stored = Utils.storage.get(this.storageKey);
            if (stored && stored.version) {
                return this.mergeWithDefaults(stored, this.defaultData);
            }
        } catch (error) {
            console.warn('Error loading data:', error);
        }
        return Utils.deepClone(this.defaultData);
    }

    loadSettings() {
        try {
            const stored = Utils.storage.get(this.settingsKey);
            if (stored) {
                return this.mergeWithDefaults(stored, this.defaultSettings);
            }
        } catch (error) {
            console.warn('Error loading settings:', error);
        }
        return Utils.deepClone(this.defaultSettings);
    }

    mergeWithDefaults(stored, defaults) {
        const merged = Utils.deepClone(defaults);

        const mergeObjects = (target, source) => {
            for (const key in source) {
                if (source.hasOwnProperty(key)) {
                    if (typeof source[key] === 'object' && !Array.isArray(source[key]) && source[key] !== null) {
                        if (!target[key] || typeof target[key] !== 'object') {
                            target[key] = {};
                        }
                        mergeObjects(target[key], source[key]);
                    } else {
                        target[key] = source[key];
                    }
                }
            }
        };

        mergeObjects(merged, stored);
        return merged;
    }

    migrateDataIfNeeded() {
        const currentVersion = '1.0.0';
        if (this.data.version !== currentVersion) {
            console.log('Migrating data from version', this.data.version, 'to', currentVersion);
            // Perform migration steps here
            this.data.version = currentVersion;
            this.saveData();
        }
    }

    validateData() {
        // Ensure data integrity
        if (!this.data.user.id) {
            this.data.user.id = Utils.generateId();
        }

        // Validate chambers
        Object.keys(this.defaultData.chambers).forEach(chamberId => {
            if (!this.data.chambers[chamberId]) {
                this.data.chambers[chamberId] = this.createChamberData(
                    this.defaultData.chambers[chamberId].name,
                    this.defaultData.chambers[chamberId].order
                );
            }
        });

        // Validate user level and XP
        if (this.data.user.xp < 0) this.data.user.xp = 0;
        if (this.data.user.level < 1) this.data.user.level = 1;

        // Update streak
        this.updateStreak();
    }

    saveData() {
        try {
            this.data.lastSaved = new Date().toISOString();
            return Utils.storage.set(this.storageKey, this.data);
        } catch (error) {
            console.error('Error saving data:', error);
            return false;
        }
    }

    saveSettings() {
        try {
            return Utils.storage.set(this.settingsKey, this.settings);
        } catch (error) {
            console.error('Error saving settings:', error);
            return false;
        }
    }

    // User management
    getUserData() {
        return Utils.deepClone(this.data.user);
    }

    updateUserXP(xpGained) {
        this.data.user.xp += xpGained;
        this.data.user.totalXp += xpGained;

        // Check for level up
        const newLevel = this.calculateLevel(this.data.user.totalXp);
        if (newLevel > this.data.user.level) {
            this.data.user.level = newLevel;
            this.saveData();
            return { levelUp: true, newLevel: newLevel };
        }

        this.saveData();
        return { levelUp: false, newLevel: this.data.user.level };
    }

    calculateLevel(totalXp) {
        // XP required increases with each level
        // Level 1: 0 XP, Level 2: 100 XP, Level 3: 250 XP, etc.
        let level = 1;
        let xpRequired = 0;

        while (totalXp >= xpRequired) {
            level++;
            xpRequired += 50 * level; // Progressive XP requirement
        }

        return level - 1;
    }

    getXPForNextLevel() {
        const currentLevel = this.data.user.level;
        let xpRequired = 0;

        for (let i = 1; i <= currentLevel; i++) {
            xpRequired += 50 * i;
        }

        return xpRequired;
    }

    updateStreak() {
        const today = new Date().toISOString().split('T')[0];
        const lastActive = this.data.user.lastActiveDate;

        if (lastActive === today) {
            // Already active today, no change
            return;
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        if (lastActive === yesterdayStr) {
            // Continuing streak
            this.data.user.streak++;
        } else {
            // Broken streak
            this.data.user.streak = 1;
        }

        this.data.user.lastActiveDate = today;
        this.data.user.longestStreak = Math.max(this.data.user.longestStreak, this.data.user.streak);
        this.saveData();
    }

    // Chamber management
    getChamberData(chamberId) {
        return Utils.deepClone(this.data.chambers[chamberId]);
    }

    updateChamberProgress(chamberId, puzzleData) {
        const chamber = this.data.chambers[chamberId];
        if (!chamber) return false;

        // Update puzzle history
        chamber.puzzleHistory.push({
            puzzleId: puzzleData.puzzleId,
            timestamp: new Date().toISOString(),
            solved: puzzleData.solved,
            timeSpent: puzzleData.timeSpent,
            hintsUsed: puzzleData.hintsUsed,
            attempts: puzzleData.attempts,
            difficulty: puzzleData.difficulty
        });

        // Update chamber statistics
        if (puzzleData.solved) {
            chamber.progress.puzzlesSolved++;
            if (puzzleData.hintsUsed === 0 && puzzleData.attempts === 1) {
                chamber.progress.perfectSolves++;
            }
        }

        chamber.progress.attempts += puzzleData.attempts;
        chamber.progress.hintsUsed += puzzleData.hintsUsed;
        chamber.timeSpent += puzzleData.timeSpent;
        chamber.lastAccessed = new Date().toISOString();

        // Calculate accuracy
        const totalAttempts = chamber.progress.attempts;
        chamber.progress.accuracy = totalAttempts > 0 ?
            Math.round((chamber.progress.puzzlesSolved / totalAttempts) * 100) : 0;

        // Update best time
        if (puzzleData.solved && puzzleData.timeSpent > 0) {
            if (chamber.progress.bestTime === 0 || puzzleData.timeSpent < chamber.progress.bestTime) {
                chamber.progress.bestTime = puzzleData.timeSpent;
            }

            // Update average time
            const solvedPuzzles = chamber.progress.puzzlesSolved;
            if (solvedPuzzles > 0) {
                const totalTime = chamber.puzzleHistory
                    .filter(p => p.solved)
                    .reduce((sum, p) => sum + p.timeSpent, 0);
                chamber.progress.averageTime = Math.round(totalTime / solvedPuzzles);
            }
        }

        // Check if chamber is completed
        if (chamber.progress.puzzlesSolved >= chamber.progress.totalPuzzles) {
            chamber.completed = true;

            // Check if chamber is mastered (high accuracy, low hints)
            if (chamber.progress.accuracy >= 90 &&
                (chamber.progress.hintsUsed / chamber.progress.puzzlesSolved) <= 1) {
                chamber.mastered = true;
            }

            // Unlock next chamber
            this.unlockNextChamber(chamberId);
        }

        this.saveData();
        return true;
    }

    unlockNextChamber(currentChamberId) {
        const currentChamber = this.data.chambers[currentChamberId];
        if (!currentChamber) return;

        const nextOrder = currentChamber.order + 1;
        const nextChamber = Object.values(this.data.chambers)
            .find(chamber => chamber.order === nextOrder);

        if (nextChamber && !nextChamber.unlocked) {
            nextChamber.unlocked = true;
            this.saveData();
            return nextChamber;
        }

        return null;
    }

    // Achievement management
    addAchievement(achievementId, data = {}) {
        if (!this.hasAchievement(achievementId)) {
            this.data.achievements.push({
                id: achievementId,
                unlockedAt: new Date().toISOString(),
                ...data
            });
            this.saveData();
            return true;
        }
        return false;
    }

    hasAchievement(achievementId) {
        return this.data.achievements.some(achievement => achievement.id === achievementId);
    }

    getAchievements() {
        return Utils.deepClone(this.data.achievements);
    }

    // Statistics
    updateStatistics(stats) {
        Object.keys(stats).forEach(key => {
            if (this.data.statistics.hasOwnProperty(key)) {
                this.data.statistics[key] = stats[key];
            }
        });
        this.saveData();
    }

    getStatistics() {
        return Utils.deepClone(this.data.statistics);
    }

    // Settings management
    getSetting(path) {
        const keys = path.split('.');
        let value = this.settings;

        for (const key of keys) {
            if (value && value.hasOwnProperty(key)) {
                value = value[key];
            } else {
                return null;
            }
        }

        return value;
    }

    setSetting(path, value) {
        const keys = path.split('.');
        const lastKey = keys.pop();
        let target = this.settings;

        for (const key of keys) {
            if (!target[key] || typeof target[key] !== 'object') {
                target[key] = {};
            }
            target = target[key];
        }

        target[lastKey] = value;
        this.saveSettings();
    }

    // Data export/import
    exportData() {
        return {
            data: this.data,
            settings: this.settings,
            exportedAt: new Date().toISOString(),
            version: this.data.version
        };
    }

    importData(importedData) {
        try {
            if (importedData.data && importedData.settings) {
                this.data = this.mergeWithDefaults(importedData.data, this.defaultData);
                this.settings = this.mergeWithDefaults(importedData.settings, this.defaultSettings);
                this.validateData();
                this.saveData();
                this.saveSettings();
                return true;
            }
        } catch (error) {
            console.error('Error importing data:', error);
        }
        return false;
    }

    // Reset functionality
    resetAllData() {
        this.data = Utils.deepClone(this.defaultData);
        this.settings = Utils.deepClone(this.defaultSettings);
        this.saveData();
        this.saveSettings();
        Utils.storage.remove(this.analyticsKey);
    }

    resetChamberProgress(chamberId) {
        if (this.data.chambers[chamberId]) {
            const chamber = this.data.chambers[chamberId];
            const order = chamber.order;
            const name = chamber.name;

            this.data.chambers[chamberId] = this.createChamberData(name, order);
            this.data.chambers[chamberId].unlocked = order === 1; // Keep first chamber unlocked

            this.saveData();
            return true;
        }
        return false;
    }

    // Analytics data (separate storage for privacy)
    saveAnalytics(data) {
        if (!this.settings.privacy.analytics) return false;

        try {
            const existing = Utils.storage.get(this.analyticsKey, []);
            existing.push({
                ...data,
                timestamp: new Date().toISOString(),
                sessionId: this.getSessionId()
            });

            // Keep only last 1000 entries
            if (existing.length > 1000) {
                existing.splice(0, existing.length - 1000);
            }

            return Utils.storage.set(this.analyticsKey, existing);
        } catch (error) {
            console.warn('Error saving analytics:', error);
            return false;
        }
    }

    getSessionId() {
        if (!this.sessionId) {
            this.sessionId = Utils.generateId();
        }
        return this.sessionId;
    }
}

// Create global instance
window.StorageManager = new StorageManager();