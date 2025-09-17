/**
 * MindForge: The 12 Chambers of Logic - Analytics System
 */

class AnalyticsManager {
    constructor() {
        this.sessionId = Utils.generateId();
        this.sessionStartTime = Date.now();
        this.events = [];
        this.performanceMetrics = {};
        this.userBehavior = {};
        this.learningAnalytics = {};

        this.init();
    }

    init() {
        this.setupEventTracking();
        this.trackSessionStart();
        this.startPerformanceMonitoring();
        this.bindEvents();
    }

    setupEventTracking() {
        // Track page visibility changes
        Utils.dom.on(document, 'visibilitychange', () => {
            if (document.hidden) {
                this.trackEvent('session_pause', { timestamp: Date.now() });
            } else {
                this.trackEvent('session_resume', { timestamp: Date.now() });
            }
        });

        // Track before page unload
        Utils.dom.on(window, 'beforeunload', () => {
            this.trackSessionEnd();
            this.saveAnalyticsData();
        });
    }

    bindEvents() {
        // Subscribe to game events
        GameState.subscribe('viewChange', (data) => {
            this.trackEvent('view_change', {
                from: this.currentView || 'unknown',
                to: data.viewId,
                timestamp: Date.now()
            });
            this.currentView = data.viewId;
        });

        GameState.subscribe('chamberChange', (data) => {
            this.trackEvent('chamber_start', {
                chamberId: data.chamberId,
                timestamp: Date.now()
            });
        });

        GameState.subscribe('puzzleStart', (data) => {
            this.trackPuzzleStart(data.puzzle);
        });

        GameState.subscribe('puzzleComplete', (data) => {
            this.trackPuzzleComplete(data);
        });

        GameState.subscribe('achievementUnlocked', (data) => {
            this.trackEvent('achievement_unlocked', {
                achievementId: data.id,
                title: data.title,
                timestamp: Date.now()
            });
        });
    }

    trackEvent(eventType, data = {}) {
        const event = {
            id: Utils.generateId(),
            type: eventType,
            timestamp: Date.now(),
            sessionId: this.sessionId,
            ...data
        };

        this.events.push(event);

        // Keep only last 1000 events in memory
        if (this.events.length > 1000) {
            this.events = this.events.slice(-1000);
        }

        // Save to storage periodically
        if (this.events.length % 50 === 0) {
            this.saveAnalyticsData();
        }
    }

    trackSessionStart() {
        const userData = StorageManager.getUserData();

        this.trackEvent('session_start', {
            userLevel: userData.level,
            totalXP: userData.totalXp,
            streak: userData.streak,
            userAgent: navigator.userAgent,
            screenResolution: `${screen.width}x${screen.height}`,
            windowSize: `${window.innerWidth}x${window.innerHeight}`,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            language: navigator.language
        });
    }

    trackSessionEnd() {
        const sessionDuration = Date.now() - this.sessionStartTime;

        this.trackEvent('session_end', {
            duration: sessionDuration,
            eventsCount: this.events.length,
            timestamp: Date.now()
        });
    }

    trackPuzzleStart(puzzle) {
        this.currentPuzzleStartTime = Date.now();

        this.trackEvent('puzzle_start', {
            puzzleId: puzzle.id,
            chamberId: PuzzleEngine.currentChamber,
            difficulty: puzzle.difficulty,
            type: puzzle.type,
            category: puzzle.category || 'unknown',
            timestamp: this.currentPuzzleStartTime
        });
    }

    trackPuzzleComplete(data) {
        const completionTime = Date.now();
        const duration = this.currentPuzzleStartTime ?
            completionTime - this.currentPuzzleStartTime : 0;

        this.trackEvent('puzzle_complete', {
            puzzleId: data.puzzle.id,
            chamberId: PuzzleEngine.currentChamber,
            solved: data.solved,
            attempts: data.puzzleState.attempts,
            hintsUsed: data.puzzleState.hintsUsed,
            timeSpent: duration,
            difficulty: data.puzzle.difficulty,
            type: data.puzzle.type,
            category: data.puzzle.category || 'unknown',
            timestamp: completionTime
        });

        // Update learning analytics
        this.updateLearningAnalytics(data);
    }

    updateLearningAnalytics(data) {
        const chamberId = PuzzleEngine.currentChamber;
        const difficulty = data.puzzle.difficulty;

        if (!this.learningAnalytics[chamberId]) {
            this.learningAnalytics[chamberId] = {
                totalAttempts: 0,
                totalSolved: 0,
                totalTime: 0,
                totalHints: 0,
                difficultyBreakdown: {
                    easy: { attempts: 0, solved: 0, time: 0 },
                    medium: { attempts: 0, solved: 0, time: 0 },
                    hard: { attempts: 0, solved: 0, time: 0 }
                },
                improvementTrend: [],
                commonMistakes: [],
                learningVelocity: 0
            };
        }

        const analytics = this.learningAnalytics[chamberId];

        // Update overall stats
        analytics.totalAttempts += data.puzzleState.attempts;
        analytics.totalTime += data.puzzleState.timeSpent;
        analytics.totalHints += data.puzzleState.hintsUsed;

        if (data.solved) {
            analytics.totalSolved++;
        }

        // Update difficulty breakdown
        const diffStats = analytics.difficultyBreakdown[difficulty];
        if (diffStats) {
            diffStats.attempts += data.puzzleState.attempts;
            diffStats.time += data.puzzleState.timeSpent;
            if (data.solved) {
                diffStats.solved++;
            }
        }

        // Track improvement trend (last 10 puzzles)
        analytics.improvementTrend.push({
            solved: data.solved,
            attempts: data.puzzleState.attempts,
            timeSpent: data.puzzleState.timeSpent,
            hintsUsed: data.puzzleState.hintsUsed,
            timestamp: Date.now()
        });

        if (analytics.improvementTrend.length > 10) {
            analytics.improvementTrend = analytics.improvementTrend.slice(-10);
        }

        // Calculate learning velocity (improvement rate)
        analytics.learningVelocity = this.calculateLearningVelocity(analytics.improvementTrend);
    }

    calculateLearningVelocity(trend) {
        if (trend.length < 3) return 0;

        // Calculate average performance for first half vs second half
        const midPoint = Math.floor(trend.length / 2);
        const firstHalf = trend.slice(0, midPoint);
        const secondHalf = trend.slice(midPoint);

        const firstHalfAvg = this.calculateAveragePerformance(firstHalf);
        const secondHalfAvg = this.calculateAveragePerformance(secondHalf);

        // Velocity is the improvement in performance score
        return secondHalfAvg - firstHalfAvg;
    }

    calculateAveragePerformance(puzzles) {
        if (puzzles.length === 0) return 0;

        const scores = puzzles.map(puzzle => {
            let score = puzzle.solved ? 100 : 0;

            // Penalize for attempts (max 20 point penalty)
            score -= Math.min(20, (puzzle.attempts - 1) * 5);

            // Penalize for hints (max 15 point penalty)
            score -= Math.min(15, puzzle.hintsUsed * 5);

            // Bonus for speed (up to 10 point bonus for under 60 seconds)
            if (puzzle.timeSpent < 60) {
                score += Math.max(0, 10 - (puzzle.timeSpent / 6));
            }

            return Math.max(0, score);
        });

        return scores.reduce((sum, score) => sum + score, 0) / scores.length;
    }

    startPerformanceMonitoring() {
        // Monitor page load performance
        if (window.performance && window.performance.timing) {
            Utils.dom.on(window, 'load', () => {
                setTimeout(() => {
                    this.trackPerformanceMetrics();
                }, 1000);
            });
        }

        // Monitor memory usage (if available)
        if (window.performance && window.performance.memory) {
            setInterval(() => {
                this.trackMemoryUsage();
            }, 60000); // Every minute
        }

        // Monitor frame rate
        this.monitorFrameRate();
    }

    trackPerformanceMetrics() {
        const timing = window.performance.timing;
        const navigation = window.performance.navigation;

        this.performanceMetrics = {
            navigationStart: timing.navigationStart,
            domContentLoaded: timing.domContentLoadedEventEnd - timing.navigationStart,
            loadComplete: timing.loadEventEnd - timing.navigationStart,
            domInteractive: timing.domInteractive - timing.navigationStart,
            redirectTime: timing.redirectEnd - timing.redirectStart,
            dnsTime: timing.domainLookupEnd - timing.domainLookupStart,
            connectTime: timing.connectEnd - timing.connectStart,
            responseTime: timing.responseEnd - timing.requestStart,
            navigationType: navigation.type,
            redirectCount: navigation.redirectCount
        };

        this.trackEvent('performance_metrics', this.performanceMetrics);
    }

    trackMemoryUsage() {
        if (window.performance && window.performance.memory) {
            const memory = window.performance.memory;

            this.trackEvent('memory_usage', {
                usedJSMemory: memory.usedJSHeapSize,
                totalJSMemory: memory.totalJSHeapSize,
                memoryLimit: memory.jsHeapSizeLimit,
                timestamp: Date.now()
            });
        }
    }

    monitorFrameRate() {
        let frameCount = 0;
        let lastTime = Date.now();

        const countFrames = () => {
            frameCount++;
            const currentTime = Date.now();

            // Calculate FPS every second
            if (currentTime - lastTime >= 1000) {
                const fps = frameCount;
                frameCount = 0;
                lastTime = currentTime;

                // Track if FPS is unusually low
                if (fps < 30) {
                    this.trackEvent('low_framerate', {
                        fps: fps,
                        timestamp: currentTime
                    });
                }
            }

            requestAnimationFrame(countFrames);
        };

        requestAnimationFrame(countFrames);
    }

    // User Behavior Analytics
    trackUserInteraction(element, action) {
        this.trackEvent('user_interaction', {
            element: element.tagName || element.id || element.className,
            action: action,
            timestamp: Date.now()
        });
    }

    trackTimeOnTask(taskName, startTime, endTime) {
        this.trackEvent('time_on_task', {
            task: taskName,
            duration: endTime - startTime,
            startTime: startTime,
            endTime: endTime
        });
    }

    trackErrorOccurrence(error, context = {}) {
        this.trackEvent('error_occurred', {
            message: error.message,
            stack: error.stack,
            context: context,
            timestamp: Date.now()
        });
    }

    // Analytics Reports
    generateSessionReport() {
        const sessionEvents = this.events.filter(e => e.sessionId === this.sessionId);
        const sessionDuration = Date.now() - this.sessionStartTime;

        const report = {
            sessionId: this.sessionId,
            duration: sessionDuration,
            totalEvents: sessionEvents.length,
            eventTypes: this.getEventTypeCounts(sessionEvents),
            puzzlesAttempted: this.getPuzzleAttemptCount(sessionEvents),
            puzzlesSolved: this.getPuzzleSolveCount(sessionEvents),
            chambersVisited: this.getUniqueChambers(sessionEvents),
            averageTimePerPuzzle: this.getAverageTimePerPuzzle(sessionEvents),
            hintsUsageRate: this.getHintsUsageRate(sessionEvents),
            performanceMetrics: this.performanceMetrics
        };

        return report;
    }

    generateLearningReport(chamberId = null) {
        const events = chamberId ?
            this.events.filter(e => e.chamberId === chamberId) :
            this.events;

        const puzzleEvents = events.filter(e => e.type === 'puzzle_complete');

        const report = {
            totalPuzzles: puzzleEvents.length,
            solveRate: this.calculateSolveRate(puzzleEvents),
            averageAttempts: this.calculateAverageAttempts(puzzleEvents),
            averageTime: this.calculateAverageTime(puzzleEvents),
            hintsUsageRate: this.calculateHintsUsage(puzzleEvents),
            difficultyProgression: this.analyzeDifficultyProgression(puzzleEvents),
            learningVelocity: this.calculateOverallLearningVelocity(puzzleEvents),
            strengthsAndWeaknesses: this.identifyStrengthsAndWeaknesses(puzzleEvents)
        };

        return report;
    }

    // Helper methods for reports
    getEventTypeCounts(events) {
        const counts = {};
        events.forEach(event => {
            counts[event.type] = (counts[event.type] || 0) + 1;
        });
        return counts;
    }

    getPuzzleAttemptCount(events) {
        return events.filter(e => e.type === 'puzzle_start').length;
    }

    getPuzzleSolveCount(events) {
        return events.filter(e => e.type === 'puzzle_complete' && e.solved).length;
    }

    getUniqueChambers(events) {
        const chambers = new Set();
        events.forEach(event => {
            if (event.chamberId) {
                chambers.add(event.chamberId);
            }
        });
        return Array.from(chambers);
    }

    getAverageTimePerPuzzle(events) {
        const completedPuzzles = events.filter(e => e.type === 'puzzle_complete');
        if (completedPuzzles.length === 0) return 0;

        const totalTime = completedPuzzles.reduce((sum, event) => sum + (event.timeSpent || 0), 0);
        return totalTime / completedPuzzles.length;
    }

    getHintsUsageRate(events) {
        const completedPuzzles = events.filter(e => e.type === 'puzzle_complete');
        if (completedPuzzles.length === 0) return 0;

        const puzzlesWithHints = completedPuzzles.filter(e => e.hintsUsed > 0).length;
        return (puzzlesWithHints / completedPuzzles.length) * 100;
    }

    calculateSolveRate(puzzleEvents) {
        if (puzzleEvents.length === 0) return 0;
        const solved = puzzleEvents.filter(e => e.solved).length;
        return (solved / puzzleEvents.length) * 100;
    }

    calculateAverageAttempts(puzzleEvents) {
        if (puzzleEvents.length === 0) return 0;
        const totalAttempts = puzzleEvents.reduce((sum, e) => sum + (e.attempts || 1), 0);
        return totalAttempts / puzzleEvents.length;
    }

    calculateAverageTime(puzzleEvents) {
        if (puzzleEvents.length === 0) return 0;
        const totalTime = puzzleEvents.reduce((sum, e) => sum + (e.timeSpent || 0), 0);
        return totalTime / puzzleEvents.length;
    }

    calculateHintsUsage(puzzleEvents) {
        if (puzzleEvents.length === 0) return 0;
        const puzzlesWithHints = puzzleEvents.filter(e => e.hintsUsed > 0).length;
        return (puzzlesWithHints / puzzleEvents.length) * 100;
    }

    analyzeDifficultyProgression(puzzleEvents) {
        const progression = { easy: 0, medium: 0, hard: 0 };

        puzzleEvents.forEach(event => {
            if (event.difficulty && progression.hasOwnProperty(event.difficulty)) {
                progression[event.difficulty]++;
            }
        });

        return progression;
    }

    calculateOverallLearningVelocity(puzzleEvents) {
        if (puzzleEvents.length < 5) return 0;

        // Group puzzles by time periods (e.g., last 10 vs previous 10)
        const recentPuzzles = puzzleEvents.slice(-10);
        const previousPuzzles = puzzleEvents.slice(-20, -10);

        const recentPerformance = this.calculateAveragePerformance(recentPuzzles);
        const previousPerformance = this.calculateAveragePerformance(previousPuzzles);

        return recentPerformance - previousPerformance;
    }

    identifyStrengthsAndWeaknesses(puzzleEvents) {
        const categoryPerformance = {};

        puzzleEvents.forEach(event => {
            const category = event.category || event.type || 'unknown';

            if (!categoryPerformance[category]) {
                categoryPerformance[category] = {
                    total: 0,
                    solved: 0,
                    totalTime: 0,
                    totalAttempts: 0
                };
            }

            const perf = categoryPerformance[category];
            perf.total++;
            if (event.solved) perf.solved++;
            perf.totalTime += event.timeSpent || 0;
            perf.totalAttempts += event.attempts || 1;
        });

        // Calculate performance scores for each category
        const scores = {};
        Object.keys(categoryPerformance).forEach(category => {
            const perf = categoryPerformance[category];
            const solveRate = (perf.solved / perf.total) * 100;
            const avgTime = perf.totalTime / perf.total;
            const avgAttempts = perf.totalAttempts / perf.total;

            // Performance score (0-100)
            scores[category] = Math.max(0, solveRate - (avgAttempts - 1) * 10 - (avgTime / 60) * 2);
        });

        // Identify strengths (top 33%) and weaknesses (bottom 33%)
        const sortedCategories = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
        const strengthCount = Math.max(1, Math.floor(sortedCategories.length / 3));
        const weaknessCount = Math.max(1, Math.floor(sortedCategories.length / 3));

        return {
            strengths: sortedCategories.slice(0, strengthCount),
            weaknesses: sortedCategories.slice(-weaknessCount),
            scores: scores
        };
    }

    // Data Management
    saveAnalyticsData() {
        if (!StorageManager.getSetting('privacy.analytics')) return;

        const analyticsData = {
            sessionId: this.sessionId,
            events: this.events.slice(-100), // Keep last 100 events
            learningAnalytics: this.learningAnalytics,
            performanceMetrics: this.performanceMetrics,
            lastSaved: Date.now()
        };

        StorageManager.saveAnalytics(analyticsData);
    }

    exportAnalyticsData() {
        const report = {
            sessionReport: this.generateSessionReport(),
            learningReport: this.generateLearningReport(),
            rawEvents: this.events,
            learningAnalytics: this.learningAnalytics,
            performanceMetrics: this.performanceMetrics,
            exportedAt: new Date().toISOString()
        };

        return JSON.stringify(report, null, 2);
    }

    clearAnalyticsData() {
        this.events = [];
        this.learningAnalytics = {};
        this.performanceMetrics = {};
        Utils.storage.remove('mindforge_analytics');
    }

    // Privacy Controls
    setAnalyticsEnabled(enabled) {
        StorageManager.setSetting('privacy.analytics', enabled);

        if (!enabled) {
            this.clearAnalyticsData();
        }
    }

    isAnalyticsEnabled() {
        return StorageManager.getSetting('privacy.analytics') !== false; // Default to true
    }
}

// Create global instance
window.AnalyticsManager = new AnalyticsManager();