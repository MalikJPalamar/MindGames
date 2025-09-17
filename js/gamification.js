/**
 * MindForge: The 12 Chambers of Logic - Gamification System
 */

class GamificationSystem {
    constructor() {
        this.achievements = this.defineAchievements();
        this.levels = this.defineLevels();
        this.streakMultipliers = {
            3: 1.1,   // 10% bonus
            7: 1.2,   // 20% bonus
            14: 1.3,  // 30% bonus
            30: 1.5   // 50% bonus
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.updateAchievementDisplay();
    }

    bindEvents() {
        // Listen for user progress updates
        GameState.subscribe('puzzleComplete', (data) => {
            this.checkAchievements(data);
        });

        GameState.subscribe('userProgress', (data) => {
            this.checkLevelAchievements(data);
        });

        // Achievement category filters
        const categoryButtons = Utils.dom.findAll('.category-btn');
        categoryButtons.forEach(btn => {
            Utils.dom.on(btn, 'click', () => {
                this.filterAchievements(btn.dataset.category);
                this.setActiveCategory(btn);
            });
        });
    }

    defineAchievements() {
        return {
            // Puzzle Solving Achievements
            first_puzzle: {
                id: 'first_puzzle',
                title: 'First Steps',
                description: 'Solve your first puzzle',
                icon: '🎯',
                category: 'milestones',
                rarity: 'common',
                xpReward: 50,
                condition: (data) => data.totalPuzzlesSolved >= 1
            },

            perfect_solve: {
                id: 'perfect_solve',
                title: 'Perfect Mind',
                description: 'Solve a puzzle without hints or wrong attempts',
                icon: '⭐',
                category: 'skills',
                rarity: 'uncommon',
                xpReward: 100,
                condition: (data) => data.attempts === 1 && data.hintsUsed === 0
            },

            speed_demon: {
                id: 'speed_demon',
                title: 'Speed Demon',
                description: 'Solve a puzzle in under 60 seconds',
                icon: '⚡',
                category: 'skills',
                rarity: 'uncommon',
                xpReward: 75,
                condition: (data) => data.timeSpent < 60
            },

            persistent: {
                id: 'persistent',
                title: 'Persistent Thinker',
                description: 'Solve a puzzle after 5 or more attempts',
                icon: '💪',
                category: 'skills',
                rarity: 'common',
                xpReward: 50,
                condition: (data) => data.attempts >= 5 && data.solved
            },

            hint_free: {
                id: 'hint_free',
                title: 'Independent Mind',
                description: 'Solve 10 puzzles without using any hints',
                icon: '🧠',
                category: 'skills',
                rarity: 'rare',
                xpReward: 200,
                condition: (data) => this.getHintFreeSolves() >= 10
            },

            // Streak Achievements
            streak_3: {
                id: 'streak_3',
                title: 'Getting Started',
                description: 'Maintain a 3-day solving streak',
                icon: '🔥',
                category: 'milestones',
                rarity: 'common',
                xpReward: 100,
                condition: (data) => data.streak >= 3
            },

            streak_7: {
                id: 'streak_7',
                title: 'Dedicated Learner',
                description: 'Maintain a 7-day solving streak',
                icon: '🔥',
                category: 'milestones',
                rarity: 'uncommon',
                xpReward: 250,
                condition: (data) => data.streak >= 7
            },

            streak_30: {
                id: 'streak_30',
                title: 'Logic Master',
                description: 'Maintain a 30-day solving streak',
                icon: '🔥',
                category: 'milestones',
                rarity: 'legendary',
                xpReward: 1000,
                condition: (data) => data.streak >= 30
            },

            // Level Achievements
            level_5: {
                id: 'level_5',
                title: 'Rising Mind',
                description: 'Reach level 5',
                icon: '📈',
                category: 'milestones',
                rarity: 'common',
                xpReward: 100,
                condition: (data) => data.level >= 5
            },

            level_10: {
                id: 'level_10',
                title: 'Logical Thinker',
                description: 'Reach level 10',
                icon: '📈',
                category: 'milestones',
                rarity: 'uncommon',
                xpReward: 250,
                condition: (data) => data.level >= 10
            },

            level_25: {
                id: 'level_25',
                title: 'Reasoning Expert',
                description: 'Reach level 25',
                icon: '🎓',
                category: 'milestones',
                rarity: 'rare',
                xpReward: 500,
                condition: (data) => data.level >= 25
            },

            level_50: {
                id: 'level_50',
                title: 'Logic Grandmaster',
                description: 'Reach level 50',
                icon: '👑',
                category: 'milestones',
                rarity: 'legendary',
                xpReward: 1500,
                condition: (data) => data.level >= 50
            },

            // Puzzle Count Achievements
            puzzles_10: {
                id: 'puzzles_10',
                title: 'Problem Solver',
                description: 'Solve 10 puzzles',
                icon: '🧩',
                category: 'milestones',
                rarity: 'common',
                xpReward: 100,
                condition: (data) => data.totalPuzzlesSolved >= 10
            },

            puzzles_50: {
                id: 'puzzles_50',
                title: 'Puzzle Enthusiast',
                description: 'Solve 50 puzzles',
                icon: '🧩',
                category: 'milestones',
                rarity: 'uncommon',
                xpReward: 300,
                condition: (data) => data.totalPuzzlesSolved >= 50
            },

            puzzles_100: {
                id: 'puzzles_100',
                title: 'Century Solver',
                description: 'Solve 100 puzzles',
                icon: '💯',
                category: 'milestones',
                rarity: 'rare',
                xpReward: 750,
                condition: (data) => data.totalPuzzlesSolved >= 100
            },

            puzzles_250: {
                id: 'puzzles_250',
                title: 'Puzzle Master',
                description: 'Solve 250 puzzles',
                icon: '🏆',
                category: 'milestones',
                rarity: 'epic',
                xpReward: 1500,
                condition: (data) => data.totalPuzzlesSolved >= 250
            },

            // Chamber Achievements (will be added dynamically)
            // Pattern Recognition
            first_patternRecognition: {
                id: 'first_patternRecognition',
                title: 'Pattern Spotter',
                description: 'Solve your first Pattern Recognition puzzle',
                icon: '🔍',
                category: 'chambers',
                rarity: 'common',
                xpReward: 75
            },

            complete_patternRecognition: {
                id: 'complete_patternRecognition',
                title: 'Pattern Master',
                description: 'Complete all Pattern Recognition puzzles',
                icon: '🎯',
                category: 'chambers',
                rarity: 'rare',
                xpReward: 500
            },

            master_patternRecognition: {
                id: 'master_patternRecognition',
                title: 'Pattern Grandmaster',
                description: 'Master Pattern Recognition with 90%+ accuracy',
                icon: '👑',
                category: 'chambers',
                rarity: 'epic',
                xpReward: 750
            },

            // Logical Sequences
            first_logicalSequences: {
                id: 'first_logicalSequences',
                title: 'Sequence Seeker',
                description: 'Solve your first Logical Sequences puzzle',
                icon: '🔢',
                category: 'chambers',
                rarity: 'common',
                xpReward: 75
            },

            complete_logicalSequences: {
                id: 'complete_logicalSequences',
                title: 'Sequence Master',
                description: 'Complete all Logical Sequences puzzles',
                icon: '📊',
                category: 'chambers',
                rarity: 'rare',
                xpReward: 500
            },

            master_logicalSequences: {
                id: 'master_logicalSequences',
                title: 'Sequence Grandmaster',
                description: 'Master Logical Sequences with 90%+ accuracy',
                icon: '👑',
                category: 'chambers',
                rarity: 'epic',
                xpReward: 750
            },

            // Spatial Reasoning
            first_spatialReasoning: {
                id: 'first_spatialReasoning',
                title: 'Space Explorer',
                description: 'Solve your first Spatial Reasoning puzzle',
                icon: '📐',
                category: 'chambers',
                rarity: 'common',
                xpReward: 75
            },

            complete_spatialReasoning: {
                id: 'complete_spatialReasoning',
                title: 'Spatial Master',
                description: 'Complete all Spatial Reasoning puzzles',
                icon: '🌟',
                category: 'chambers',
                rarity: 'rare',
                xpReward: 500
            },

            master_spatialReasoning: {
                id: 'master_spatialReasoning',
                title: 'Spatial Grandmaster',
                description: 'Master Spatial Reasoning with 90%+ accuracy',
                icon: '👑',
                category: 'chambers',
                rarity: 'epic',
                xpReward: 750
            },

            // Deductive Reasoning
            first_deductiveReasoning: {
                id: 'first_deductiveReasoning',
                title: 'Logic Detective',
                description: 'Solve your first Deductive Reasoning puzzle',
                icon: '🔍',
                category: 'chambers',
                rarity: 'common',
                xpReward: 75
            },

            complete_deductiveReasoning: {
                id: 'complete_deductiveReasoning',
                title: 'Deduction Master',
                description: 'Complete all Deductive Reasoning puzzles',
                icon: '🎯',
                category: 'chambers',
                rarity: 'rare',
                xpReward: 500
            },

            master_deductiveReasoning: {
                id: 'master_deductiveReasoning',
                title: 'Deduction Grandmaster',
                description: 'Master Deductive Reasoning with 90%+ accuracy',
                icon: '👑',
                category: 'chambers',
                rarity: 'epic',
                xpReward: 750
            },

            // Special Achievements
            all_chambers_unlocked: {
                id: 'all_chambers_unlocked',
                title: 'Chamber Explorer',
                description: 'Unlock all 12 chambers',
                icon: '🏛️',
                category: 'milestones',
                rarity: 'epic',
                xpReward: 1000,
                condition: (data) => this.getUnlockedChamberCount() >= 12
            },

            perfectionist: {
                id: 'perfectionist',
                title: 'Perfectionist',
                description: 'Achieve 100% accuracy in any chamber',
                icon: '💎',
                category: 'skills',
                rarity: 'legendary',
                xpReward: 2000,
                condition: (data) => this.hasPerfectChamber()
            },

            scholar: {
                id: 'scholar',
                title: 'Logic Scholar',
                description: 'Complete all available chambers',
                icon: '🎓',
                category: 'milestones',
                rarity: 'legendary',
                xpReward: 5000,
                condition: (data) => this.getAllChamberProgress() >= 4 // All 4 implemented chambers
            }
        };
    }

    defineLevels() {
        const levels = [];
        for (let i = 1; i <= 100; i++) {
            let xpRequired = 0;
            // Progressive XP requirement: 50 * level for each level
            for (let j = 1; j <= i; j++) {
                xpRequired += 50 * j;
            }

            levels.push({
                level: i,
                xpRequired: xpRequired,
                title: this.getLevelTitle(i),
                rewards: this.getLevelRewards(i)
            });
        }
        return levels;
    }

    getLevelTitle(level) {
        if (level < 5) return 'Novice Thinker';
        if (level < 10) return 'Aspiring Logician';
        if (level < 15) return 'Logic Apprentice';
        if (level < 20) return 'Reasoning Student';
        if (level < 25) return 'Critical Thinker';
        if (level < 30) return 'Logic Practitioner';
        if (level < 35) return 'Reasoning Specialist';
        if (level < 40) return 'Logic Expert';
        if (level < 45) return 'Master Reasoner';
        if (level < 50) return 'Logic Virtuoso';
        if (level < 60) return 'Reasoning Sage';
        if (level < 70) return 'Logic Philosopher';
        if (level < 80) return 'Master of Logic';
        if (level < 90) return 'Logic Grandmaster';
        return 'Supreme Logician';
    }

    getLevelRewards(level) {
        const rewards = [];

        // Every 5 levels: unlock new chamber features
        if (level % 5 === 0) {
            rewards.push('New puzzle categories unlocked');
        }

        // Every 10 levels: special bonuses
        if (level % 10 === 0) {
            rewards.push('XP bonus multiplier increased');
        }

        // Special milestone levels
        if (level === 25) rewards.push('Advanced hint system unlocked');
        if (level === 50) rewards.push('Master difficulty puzzles unlocked');
        if (level === 75) rewards.push('Custom puzzle creator unlocked');
        if (level === 100) rewards.push('Logic Hall of Fame access');

        return rewards;
    }

    checkAchievements(puzzleData) {
        const userData = StorageManager.getUserData();
        const stats = StorageManager.getStatistics();

        // Combine data for achievement checking
        const achievementData = {
            ...userData,
            ...stats,
            ...puzzleData
        };

        Object.values(this.achievements).forEach(achievement => {
            if (StorageManager.hasAchievement(achievement.id)) return;

            let shouldUnlock = false;

            // Check if achievement has a condition function
            if (achievement.condition && typeof achievement.condition === 'function') {
                shouldUnlock = achievement.condition(achievementData);
            }

            if (shouldUnlock) {
                this.unlockAchievement(achievement.id);
            }
        });
    }

    checkLevelAchievements(userData) {
        // Check level-based achievements
        Object.values(this.achievements).forEach(achievement => {
            if (StorageManager.hasAchievement(achievement.id)) return;

            if (achievement.condition && achievement.condition(userData)) {
                this.unlockAchievement(achievement.id);
            }
        });
    }

    unlockAchievement(achievementId) {
        const achievement = this.achievements[achievementId];
        if (!achievement) return false;

        // Add to storage
        const success = StorageManager.addAchievement(achievementId, {
            title: achievement.title,
            description: achievement.description,
            icon: achievement.icon,
            category: achievement.category,
            rarity: achievement.rarity
        });

        if (success) {
            // Award XP if specified
            if (achievement.xpReward) {
                StorageManager.updateUserXP(achievement.xpReward);
            }

            // Show notification
            this.showAchievementNotification(achievement);

            // Update display
            this.updateAchievementDisplay();

            // Announce to screen readers
            Utils.a11y.announce(`Achievement unlocked: ${achievement.title} - ${achievement.description}`);

            return true;
        }

        return false;
    }

    showAchievementNotification(achievement) {
        // Create notification element
        const notification = Utils.dom.create('div', {
            className: `achievement-notification ${achievement.rarity}`,
            role: 'alert',
            'aria-live': 'assertive'
        });

        const icon = Utils.dom.create('div', {
            className: 'achievement-icon'
        }, [achievement.icon]);

        const content = Utils.dom.create('div', {
            className: 'achievement-content'
        });

        const title = Utils.dom.create('h4', {
            className: 'achievement-title'
        }, [achievement.title]);

        const description = Utils.dom.create('p', {
            className: 'achievement-description'
        }, [achievement.description]);

        content.appendChild(title);
        content.appendChild(description);
        notification.appendChild(icon);
        notification.appendChild(content);

        // Add to page
        document.body.appendChild(notification);

        // Show animation
        setTimeout(() => notification.classList.add('show'), 100);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    updateAchievementDisplay() {
        if (GameState.currentView !== 'achievements') return;

        const achievementsGrid = Utils.dom.find('#achievements-grid');
        if (!achievementsGrid) return;

        achievementsGrid.innerHTML = '';

        const unlockedAchievements = StorageManager.getAchievements();
        const currentFilter = this.getCurrentFilter();

        Object.values(this.achievements).forEach(achievement => {
            if (currentFilter !== 'all' && achievement.category !== currentFilter) return;

            const isUnlocked = unlockedAchievements.some(a => a.id === achievement.id);
            const achievementElement = this.createAchievementElement(achievement, isUnlocked);
            achievementsGrid.appendChild(achievementElement);
        });
    }

    createAchievementElement(achievement, isUnlocked) {
        const element = Utils.dom.create('div', {
            className: `achievement-card ${achievement.rarity} ${isUnlocked ? 'unlocked' : 'locked'}`,
            'aria-label': `${achievement.title} achievement. ${isUnlocked ? 'Unlocked' : 'Locked'}. ${achievement.description}`
        });

        const icon = Utils.dom.create('div', {
            className: 'achievement-icon'
        }, [isUnlocked ? achievement.icon : '🔒']);

        const content = Utils.dom.create('div', {
            className: 'achievement-content'
        });

        const title = Utils.dom.create('h3', {
            className: 'achievement-title'
        }, [achievement.title]);

        const description = Utils.dom.create('p', {
            className: 'achievement-description'
        }, [achievement.description]);

        const meta = Utils.dom.create('div', {
            className: 'achievement-meta'
        });

        const rarity = Utils.dom.create('span', {
            className: `rarity-badge ${achievement.rarity}`
        }, [achievement.rarity.charAt(0).toUpperCase() + achievement.rarity.slice(1)]);

        if (achievement.xpReward) {
            const xpReward = Utils.dom.create('span', {
                className: 'xp-reward'
            }, [`+${achievement.xpReward} XP`]);
            meta.appendChild(xpReward);
        }

        meta.appendChild(rarity);

        content.appendChild(title);
        content.appendChild(description);
        content.appendChild(meta);

        element.appendChild(icon);
        element.appendChild(content);

        return element;
    }

    filterAchievements(category) {
        this.currentFilter = category;
        this.updateAchievementDisplay();
    }

    setActiveCategory(activeButton) {
        const categoryButtons = Utils.dom.findAll('.category-btn');
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        activeButton.classList.add('active');
    }

    getCurrentFilter() {
        return this.currentFilter || 'all';
    }

    // Helper methods for achievement conditions
    getHintFreeSolves() {
        const chambers = StorageManager.data.chambers;
        let hintFreeSolves = 0;

        Object.values(chambers).forEach(chamber => {
            chamber.puzzleHistory.forEach(puzzle => {
                if (puzzle.solved && puzzle.hintsUsed === 0) {
                    hintFreeSolves++;
                }
            });
        });

        return hintFreeSolves;
    }

    getUnlockedChamberCount() {
        const chambers = StorageManager.data.chambers;
        return Object.values(chambers).filter(chamber => chamber.unlocked).length;
    }

    hasPerfectChamber() {
        const chambers = StorageManager.data.chambers;
        return Object.values(chambers).some(chamber => chamber.progress.accuracy === 100 && chamber.progress.puzzlesSolved > 0);
    }

    getAllChamberProgress() {
        const chambers = StorageManager.data.chambers;
        return Object.values(chambers).filter(chamber => chamber.completed).length;
    }

    // Calculate streak multiplier
    getStreakMultiplier(streak) {
        let multiplier = 1;

        Object.keys(this.streakMultipliers).forEach(threshold => {
            if (streak >= parseInt(threshold)) {
                multiplier = this.streakMultipliers[threshold];
            }
        });

        return multiplier;
    }

    // Calculate XP with bonuses
    calculateBonusXP(baseXP, userData) {
        let totalXP = baseXP;

        // Apply streak multiplier
        const streakMultiplier = this.getStreakMultiplier(userData.streak);
        if (streakMultiplier > 1) {
            totalXP *= streakMultiplier;
        }

        // Level-based bonus (every 10 levels adds 5% bonus)
        const levelBonus = Math.floor(userData.level / 10) * 0.05;
        totalXP *= (1 + levelBonus);

        return Math.round(totalXP);
    }

    // Get user's rank based on total XP
    getUserRank(totalXP) {
        const ranks = [
            { min: 0, max: 500, title: 'Novice', icon: '🌱' },
            { min: 501, max: 1500, title: 'Apprentice', icon: '📚' },
            { min: 1501, max: 3500, title: 'Scholar', icon: '🎓' },
            { min: 3501, max: 7500, title: 'Expert', icon: '🧠' },
            { min: 7501, max: 15000, title: 'Master', icon: '⭐' },
            { min: 15001, max: 30000, title: 'Grandmaster', icon: '👑' },
            { min: 30001, max: Infinity, title: 'Legend', icon: '🏆' }
        ];

        return ranks.find(rank => totalXP >= rank.min && totalXP <= rank.max) || ranks[0];
    }

    // Get progress to next achievement
    getAchievementProgress() {
        const userData = StorageManager.getUserData();
        const stats = StorageManager.getStatistics();
        const progress = [];

        // Check puzzle count achievements
        const puzzleMilestones = [10, 50, 100, 250];
        puzzleMilestones.forEach(milestone => {
            const achievementId = `puzzles_${milestone}`;
            if (!StorageManager.hasAchievement(achievementId)) {
                progress.push({
                    achievement: this.achievements[achievementId],
                    current: stats.totalPuzzlesSolved,
                    target: milestone,
                    percentage: Math.min(100, (stats.totalPuzzlesSolved / milestone) * 100)
                });
            }
        });

        // Check level achievements
        const levelMilestones = [5, 10, 25, 50];
        levelMilestones.forEach(milestone => {
            const achievementId = `level_${milestone}`;
            if (!StorageManager.hasAchievement(achievementId)) {
                progress.push({
                    achievement: this.achievements[achievementId],
                    current: userData.level,
                    target: milestone,
                    percentage: Math.min(100, (userData.level / milestone) * 100)
                });
            }
        });

        // Sort by progress percentage (closest to completion first)
        return progress.sort((a, b) => b.percentage - a.percentage);
    }

    // Initialize achievements view
    initializeAchievementsView() {
        this.updateAchievementDisplay();

        // Update achievement counts
        const unlockedCount = StorageManager.getAchievements().length;
        const totalCount = Object.keys(this.achievements).length;

        const achievementStats = Utils.dom.find('.achievement-stats');
        if (achievementStats) {
            achievementStats.innerHTML = `
                <span class="stat-number">${unlockedCount}</span>
                <span class="stat-label">of ${totalCount} achievements unlocked</span>
            `;
        }
    }
}

// Create global instance
window.GamificationSystem = new GamificationSystem();