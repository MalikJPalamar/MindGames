# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MindForge: The 12 Chambers of Logic is a comprehensive cognitive training game designed to develop logical reasoning and critical thinking skills. The project implements 4 complete chambers with 100+ puzzles, full accessibility features, and advanced gamification systems.

## Development Commands

<!-- Static web application - no build process required -->
- **Run**: Open `index.html` in browser
- **Test**: Manual testing across different browsers and devices
- **Debug**: Use browser developer tools with debug mode enabled

## Project Architecture

### Core Systems
- **Puzzle Engine**: Dynamic puzzle generation and validation (`js/puzzleEngine.js`)
- **Game Engine**: Progress tracking, achievements, and state management (`js/main.js`)
- **Analytics**: Learning progress and performance tracking (`js/analytics.js`)
- **Accessibility**: Full WCAG 2.1 AA compliance (`js/accessibility.js`)
- **Storage**: Local progress persistence with export/import (`js/storage.js`)

### Chamber Implementation
Each chamber follows a consistent pattern:
- 25+ unique puzzles with progressive difficulty
- 3-level hint system with scaffolded support
- Multiple explanation methods (visual, textual, symbolic)
- Common mistake analysis and real-world applications
- Performance analytics and skill development tracking

### Current Chambers
1. **Pattern Recognition** (`js/puzzles/patternRecognition.js`) - Visual and numerical patterns
2. **Logical Sequences** (`js/puzzles/logicalSequences.js`) - Sequential reasoning
3. **Spatial Reasoning** (`js/puzzles/spatialReasoning.js`) - 3D thinking and spatial intelligence
4. **Deductive Reasoning** (`js/puzzles/deductiveReasoning.js`) - Classical logic and inference

## Development Notes

### Educational Design Principles
- **Cognitive Load Theory**: Gradual complexity introduction
- **Constructivist Learning**: Knowledge building through problem-solving
- **Metacognitive Development**: Reflection on thinking processes
- **Transfer Learning**: Skills applicable beyond the game context
- **Growth Mindset**: Encouraging persistence and learning from mistakes

### Technical Considerations
- **Performance**: 60fps interactions with optimized DOM manipulation
- **Accessibility**: Complete keyboard navigation and screen reader support
- **Cross-browser**: ES6+ with progressive enhancement fallbacks
- **Mobile-first**: Responsive design with touch-optimized interactions
- **Offline-first**: Complete functionality without internet connection

### Code Organization
- **Modular Architecture**: Clear separation of concerns
- **Event-driven**: Publisher-subscriber pattern for system communication
- **Data-driven**: Puzzle content separated from logic
- **Testable**: Pure functions and clear interfaces
- **Maintainable**: Comprehensive documentation and consistent patterns

## Implementation Guidelines

### Adding New Chambers
1. Create new puzzle module in `js/puzzles/`
2. Follow existing chamber API pattern
3. Implement 25+ puzzles with difficulty progression
4. Add 3-level hint system for each puzzle
5. Include real-world application examples
6. Update chamber navigation in main.js

### Accessibility Requirements
- All interactive elements must have proper ARIA labels
- Keyboard navigation support for all functionality
- Screen reader announcements for dynamic content
- High contrast mode compatibility
- Alternative text for visual puzzles

### Performance Optimization
- Lazy load puzzle content
- Minimize DOM manipulation during interactions
- Use requestAnimationFrame for animations
- Implement efficient event delegation
- Cache frequently accessed elements

## Key Implementation Features
- Complete puzzle engine with dynamic generation
- Comprehensive analytics and progress tracking
- Full accessibility implementation (WCAG 2.1 AA)
- Responsive design with mobile optimization
- Local storage with data export/import
- Achievement system with meaningful rewards
- Multi-level hint system with scaffolded support
- Real-time performance feedback and learning analytics