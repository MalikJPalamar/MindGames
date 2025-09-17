/**
 * MindForge: The 12 Chambers of Logic - Logical Sequences Puzzles
 */

class LogicalSequencesPuzzles {
    constructor() {
        this.chamberId = 'logicalSequences';
        this.puzzles = this.generatePuzzles();
    }

    generatePuzzles() {
        return [
            // Basic Arithmetic Sequences (Easy - 1-5)
            {
                id: 'ls_001',
                title: 'Add by Two',
                difficulty: 'easy',
                type: 'Arithmetic Sequence',
                description: 'Find the next number in this sequence',
                sequence: [3, 5, 7, 9, 11, '?'],
                answer: 13,
                rule: 'Add 2 to each number',
                explanation: 'Each number increases by 2: 3+2=5, 5+2=7, 7+2=9, 9+2=11, 11+2=13',
                hints: [
                    'Look at the difference between consecutive numbers',
                    'Each number is 2 more than the previous one',
                    'Add 2 to 11 to get the next number'
                ],
                visualType: 'numberSequence',
                category: 'arithmetic'
            },

            {
                id: 'ls_002',
                title: 'Subtract by Three',
                difficulty: 'easy',
                type: 'Arithmetic Sequence',
                description: 'Continue this decreasing pattern',
                sequence: [20, 17, 14, 11, 8, '?'],
                answer: 5,
                rule: 'Subtract 3 from each number',
                explanation: 'Each number decreases by 3: 20-3=17, 17-3=14, 14-3=11, 11-3=8, 8-3=5',
                hints: [
                    'Notice how the numbers get smaller',
                    'Each number is 3 less than the previous one',
                    'Subtract 3 from 8 to get the next number'
                ],
                visualType: 'numberSequence',
                category: 'arithmetic'
            },

            {
                id: 'ls_003',
                title: 'Times Table Pattern',
                difficulty: 'easy',
                type: 'Multiplication Sequence',
                description: 'This sequence follows a multiplication table',
                sequence: [5, 10, 15, 20, 25, '?'],
                answer: 30,
                rule: 'Multiples of 5',
                explanation: 'These are multiples of 5: 5×1, 5×2, 5×3, 5×4, 5×5, 5×6',
                hints: [
                    'These numbers are all in the 5 times table',
                    'Each number is 5 more than the previous',
                    'What comes after 25 in the 5 times table?'
                ],
                visualType: 'numberSequence',
                category: 'multiplication'
            },

            {
                id: 'ls_004',
                title: 'Odd Numbers',
                difficulty: 'easy',
                type: 'Number Pattern',
                description: 'Find the pattern in these special numbers',
                sequence: [1, 3, 5, 7, 9, '?'],
                answer: 11,
                rule: 'Consecutive odd numbers',
                explanation: 'These are consecutive odd numbers, each increasing by 2',
                hints: [
                    'What do all these numbers have in common?',
                    'These are all odd numbers in order',
                    'The next odd number after 9 is 11'
                ],
                visualType: 'numberSequence',
                category: 'number_properties'
            },

            {
                id: 'ls_005',
                title: 'Counting by Tens',
                difficulty: 'easy',
                type: 'Skip Counting',
                description: 'Complete this counting sequence',
                sequence: [12, 22, 32, 42, '?'],
                answer: 52,
                rule: 'Add 10 to each number',
                explanation: 'Each number increases by 10: 12+10=22, 22+10=32, 32+10=42, 42+10=52',
                hints: [
                    'Look at how much is added each time',
                    'The difference between consecutive numbers is 10',
                    'Add 10 to 42 to get the next number'
                ],
                visualType: 'numberSequence',
                category: 'arithmetic'
            },

            // Geometric Sequences (Medium - 6-10)
            {
                id: 'ls_006',
                title: 'Double Each Time',
                difficulty: 'medium',
                type: 'Geometric Sequence',
                description: 'Each number follows a multiplication rule',
                sequence: [3, 6, 12, 24, '?'],
                answer: 48,
                rule: 'Multiply by 2',
                explanation: 'Each number is double the previous: 3×2=6, 6×2=12, 12×2=24, 24×2=48',
                hints: [
                    'How does each number relate to the previous one?',
                    'Try multiplying each number by 2',
                    'Double 24 to get the next number'
                ],
                visualType: 'numberSequence',
                category: 'geometric'
            },

            {
                id: 'ls_007',
                title: 'Triple Power',
                difficulty: 'medium',
                type: 'Geometric Sequence',
                description: 'Find the multiplication pattern',
                sequence: [2, 6, 18, 54, '?'],
                answer: 162,
                rule: 'Multiply by 3',
                explanation: 'Each number is triple the previous: 2×3=6, 6×3=18, 18×3=54, 54×3=162',
                hints: [
                    'Look at the ratio between consecutive numbers',
                    'Each number is 3 times the previous one',
                    'Multiply 54 by 3 to get the next number'
                ],
                visualType: 'numberSequence',
                category: 'geometric'
            },

            {
                id: 'ls_008',
                title: 'Halving Pattern',
                difficulty: 'medium',
                type: 'Geometric Sequence',
                description: 'Numbers get smaller following a rule',
                sequence: [64, 32, 16, 8, '?'],
                answer: 4,
                rule: 'Divide by 2',
                explanation: 'Each number is half the previous: 64÷2=32, 32÷2=16, 16÷2=8, 8÷2=4',
                hints: [
                    'Notice how the numbers decrease',
                    'Each number is half of the previous one',
                    'Divide 8 by 2 to get the next number'
                ],
                visualType: 'numberSequence',
                category: 'geometric'
            },

            {
                id: 'ls_009',
                title: 'Powers of Two',
                difficulty: 'medium',
                type: 'Exponential Sequence',
                description: 'These numbers follow an exponential pattern',
                sequence: [1, 2, 4, 8, 16, '?'],
                answer: 32,
                rule: 'Powers of 2: 2⁰, 2¹, 2², 2³, 2⁴, 2⁵',
                explanation: 'Each number is a power of 2: 2⁰=1, 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32',
                hints: [
                    'Each number is double the previous (or a power of 2)',
                    'Think about 2 raised to increasing powers',
                    'After 2⁴=16 comes 2⁵=32'
                ],
                visualType: 'numberSequence',
                category: 'exponential'
            },

            {
                id: 'ls_010',
                title: 'Square Numbers',
                difficulty: 'medium',
                type: 'Quadratic Sequence',
                description: 'Find the pattern in these perfect squares',
                sequence: [1, 4, 9, 16, 25, '?'],
                answer: 36,
                rule: 'Perfect squares: 1², 2², 3², 4², 5², 6²',
                explanation: 'These are perfect squares: 1²=1, 2²=4, 3²=9, 4²=16, 5²=25, 6²=36',
                hints: [
                    'Think about multiplying numbers by themselves',
                    'These are called perfect squares',
                    'After 5²=25 comes 6²=36'
                ],
                visualType: 'numberSequence',
                category: 'quadratic'
            },

            // Fibonacci and Recursive (Medium-Hard - 11-15)
            {
                id: 'ls_011',
                title: 'Fibonacci Sequence',
                difficulty: 'medium',
                type: 'Recursive Sequence',
                description: 'Each number depends on the previous two',
                sequence: [1, 1, 2, 3, 5, 8, '?'],
                answer: 13,
                rule: 'Each number is the sum of the two previous numbers',
                explanation: 'Fibonacci sequence: 1+1=2, 1+2=3, 2+3=5, 3+5=8, 5+8=13',
                hints: [
                    'Look at how each number relates to the previous two',
                    'Try adding the previous two numbers together',
                    'Add 5 and 8 to get the next number'
                ],
                visualType: 'numberSequence',
                category: 'recursive'
            },

            {
                id: 'ls_012',
                title: 'Tribonacci',
                difficulty: 'hard',
                type: 'Recursive Sequence',
                description: 'Each number is the sum of the previous three',
                sequence: [1, 1, 2, 4, 7, 13, '?'],
                answer: 24,
                rule: 'Sum of previous three numbers',
                explanation: 'Each number equals the sum of the three before it: 4+7+13=24',
                hints: [
                    'This is like Fibonacci but uses three numbers instead of two',
                    'Add the last three numbers together',
                    'Add 4, 7, and 13 to get the next number'
                ],
                visualType: 'numberSequence',
                category: 'recursive'
            },

            {
                id: 'ls_013',
                title: 'Alternating Operations',
                difficulty: 'hard',
                type: 'Mixed Operations',
                description: 'Operations alternate between addition and multiplication',
                sequence: [2, 5, 10, 13, 26, '?'],
                answer: 29,
                rule: 'Alternately add 3 and multiply by 2',
                explanation: '2+3=5, 5×2=10, 10+3=13, 13×2=26, 26+3=29',
                hints: [
                    'The operations alternate between two different rules',
                    'Sometimes we add, sometimes we multiply',
                    'The pattern is: +3, ×2, +3, ×2, +3'
                ],
                visualType: 'numberSequence',
                category: 'mixed_operations'
            },

            {
                id: 'ls_014',
                title: 'Second Differences',
                difficulty: 'hard',
                type: 'Quadratic Sequence',
                description: 'The differences between consecutive terms form a pattern',
                sequence: [1, 3, 7, 13, 21, '?'],
                answer: 31,
                rule: 'Differences increase by 2 each time: +2, +4, +6, +8, +10',
                explanation: 'First differences: 2,4,6,8,10. Second differences: 2,2,2,2. Next: 21+10=31',
                hints: [
                    'Look at the differences between consecutive numbers',
                    'The differences themselves follow a pattern',
                    'Differences are: 2, 4, 6, 8, so next difference is 10'
                ],
                visualType: 'numberSequence',
                category: 'quadratic'
            },

            {
                id: 'ls_015',
                title: 'Factorial Growth',
                difficulty: 'hard',
                type: 'Factorial Sequence',
                description: 'These numbers grow very quickly',
                sequence: [1, 1, 2, 6, 24, '?'],
                answer: 120,
                rule: 'Factorials: 0!, 1!, 2!, 3!, 4!, 5!',
                explanation: 'Factorials: 1×1=1, 1×2=2, 2×3=6, 6×4=24, 24×5=120',
                hints: [
                    'Each number is multiplied by an increasing integer',
                    'These are factorial numbers: n! = n × (n-1) × ... × 1',
                    'Multiply 24 by 5 to get the next factorial'
                ],
                visualType: 'numberSequence',
                category: 'factorial'
            },

            // Algebraic and Pattern Rules (Hard - 16-20)
            {
                id: 'ls_016',
                title: 'Algebraic Formula',
                difficulty: 'hard',
                type: 'Algebraic Sequence',
                description: 'Find the formula that generates this sequence',
                sequence: [2, 8, 18, 32, 50, '?'],
                answer: 72,
                rule: 'Formula: 2n²',
                explanation: 'Position n gives 2n²: 2×1²=2, 2×2²=8, 2×3²=18, 2×4²=32, 2×5²=50, 2×6²=72',
                hints: [
                    'Think about the position of each number in the sequence',
                    'Try relating each number to its position squared',
                    'The formula is 2 times the position squared'
                ],
                visualType: 'numberSequence',
                category: 'algebraic'
            },

            {
                id: 'ls_017',
                title: 'Polynomial Pattern',
                difficulty: 'hard',
                type: 'Polynomial Sequence',
                description: 'A polynomial formula generates these numbers',
                sequence: [1, 8, 27, 64, 125, '?'],
                answer: 216,
                rule: 'Perfect cubes: n³',
                explanation: 'Cubes: 1³=1, 2³=8, 3³=27, 4³=64, 5³=125, 6³=216',
                hints: [
                    'Think about cubing numbers (multiplying by themselves three times)',
                    'These are perfect cubes',
                    'After 5³=125 comes 6³=216'
                ],
                visualType: 'numberSequence',
                category: 'polynomial'
            },

            {
                id: 'ls_018',
                title: 'Modular Arithmetic',
                difficulty: 'hard',
                type: 'Modular Sequence',
                description: 'Numbers follow a pattern based on remainders',
                sequence: [1, 4, 2, 8, 3, 12, 4, '?'],
                answer: 16,
                rule: 'Alternate between n and 4n where n increases by 1',
                explanation: 'Pattern: 1, 1×4=4, 2, 2×4=8, 3, 3×4=12, 4, 4×4=16',
                hints: [
                    'Look at alternate positions in the sequence',
                    'Some numbers are multiplied by 4',
                    'The pattern alternates between n and 4n'
                ],
                visualType: 'numberSequence',
                category: 'modular'
            },

            {
                id: 'ls_019',
                title: 'Prime Number Sequence',
                difficulty: 'hard',
                type: 'Prime Sequence',
                description: 'These are special numbers in mathematics',
                sequence: [2, 3, 5, 7, 11, 13, '?'],
                answer: 17,
                rule: 'Prime numbers (numbers divisible only by 1 and themselves)',
                explanation: 'These are consecutive prime numbers. After 13, the next prime is 17',
                hints: [
                    'These numbers can only be divided by 1 and themselves',
                    'They are called prime numbers',
                    'Check which numbers after 13 are prime'
                ],
                visualType: 'numberSequence',
                category: 'prime'
            },

            {
                id: 'ls_020',
                title: 'Catalan Numbers',
                difficulty: 'hard',
                type: 'Special Sequence',
                description: 'A famous sequence in combinatorics',
                sequence: [1, 1, 2, 5, 14, '?'],
                answer: 42,
                rule: 'Catalan numbers: C₀=1, C₁=1, Cₙ = Σ(Cᵢ × Cₙ₋ᵢ₋₁)',
                explanation: 'Catalan numbers: each term is sum of products of previous terms',
                hints: [
                    'This is a famous mathematical sequence',
                    'Each number is built from combinations of previous numbers',
                    'The next Catalan number after 14 is 42'
                ],
                visualType: 'numberSequence',
                category: 'special'
            },

            // Complex Logic Sequences (Hard - 21-25)
            {
                id: 'ls_021',
                title: 'Multi-Variable Pattern',
                difficulty: 'hard',
                type: 'Multi-Variable',
                description: 'Multiple rules operate simultaneously',
                sequence: ['A1', 'C2', 'E3', 'G4', 'I5', '?'],
                answer: 'K6',
                rule: 'Letter skips one (A,C,E,G,I,K...), number increases by 1',
                explanation: 'Letters skip by 2 positions in alphabet, numbers count up by 1',
                hints: [
                    'Look at both the letter and number parts separately',
                    'Letters: A(1), C(3), E(5), G(7), I(9) - skip one each time',
                    'Numbers: 1, 2, 3, 4, 5, 6 - count up by one'
                ],
                visualType: 'alphanumericSequence',
                category: 'multi_variable'
            },

            {
                id: 'ls_022',
                title: 'Nested Sequences',
                difficulty: 'hard',
                type: 'Nested Pattern',
                description: 'One sequence controls another sequence',
                sequence: [1, 3, 4, 7, 11, 18, '?'],
                answer: 29,
                rule: 'Fibonacci-like: each term is sum of previous two',
                explanation: 'Like Fibonacci: 1+3=4, 3+4=7, 4+7=11, 7+11=18, 11+18=29',
                hints: [
                    'This looks similar to the Fibonacci sequence',
                    'Try adding consecutive pairs',
                    'Add the last two numbers: 11+18=29'
                ],
                visualType: 'numberSequence',
                category: 'nested'
            },

            {
                id: 'ls_023',
                title: 'Self-Referential',
                difficulty: 'hard',
                type: 'Self-Reference',
                description: 'The sequence describes itself',
                sequence: ['1', '11', '21', '1211', '111221', '?'],
                answer: '312211',
                rule: 'Look-and-say: describe what you see',
                explanation: 'Read aloud: "one 1", "two 1s", "one 2 one 1", etc. 111221 → "three 1s, two 2s, one 1"',
                hints: [
                    'Try reading each term out loud',
                    'Describe what you see: "one 1", "two 1s"',
                    'Count consecutive identical digits'
                ],
                visualType: 'lookAndSaySequence',
                category: 'self_referential'
            },

            {
                id: 'ls_024',
                title: 'Binary Conversion',
                difficulty: 'hard',
                type: 'Base Conversion',
                description: 'Numbers in different bases create the pattern',
                sequence: [1, 10, 11, 100, 101, 110, '?'],
                answer: 111,
                rule: 'Binary counting: 1, 2, 3, 4, 5, 6, 7 in binary',
                explanation: 'These are numbers 1-7 written in binary: 1₂, 10₂, 11₂, 100₂, 101₂, 110₂, 111₂',
                hints: [
                    'These look like binary numbers (only 0s and 1s)',
                    'They represent counting in base 2',
                    'The next number in binary counting after 110 is 111'
                ],
                visualType: 'binarySequence',
                category: 'base_conversion'
            },

            {
                id: 'ls_025',
                title: 'Meta-Mathematical',
                difficulty: 'hard',
                type: 'Meta-Math',
                description: 'The pattern involves mathematical concepts about mathematics',
                sequence: [0, 1, 1, 0, 1, 0, 1, 1, 0, '?'],
                answer: 1,
                rule: 'Binary digits of π (pi): 11.001001000011...',
                explanation: 'These are the binary digits of π after the decimal point',
                hints: [
                    'This sequence comes from a famous mathematical constant',
                    'Think about π (pi) in binary form',
                    'The next binary digit of π is 1'
                ],
                visualType: 'binarySequence',
                category: 'meta_mathematical'
            }
        ];
    }

    getPuzzle(id) {
        return this.puzzles.find(puzzle => puzzle.id === id);
    }

    getRandomPuzzle(difficulty = null, category = null) {
        let availablePuzzles = this.puzzles;

        if (difficulty) {
            availablePuzzles = availablePuzzles.filter(puzzle => puzzle.difficulty === difficulty);
        }

        if (category) {
            availablePuzzles = availablePuzzles.filter(puzzle => puzzle.category === category);
        }

        return Utils.randomChoice(availablePuzzles);
    }

    getPuzzlesByDifficulty(difficulty) {
        return this.puzzles.filter(puzzle => puzzle.difficulty === difficulty);
    }

    getPuzzlesByCategory(category) {
        return this.puzzles.filter(puzzle => puzzle.category === category);
    }

    checkAnswer(puzzle, userAnswer) {
        if (!puzzle || puzzle.answer === undefined) return false;

        // Handle different answer types
        if (typeof puzzle.answer === 'number') {
            return parseFloat(userAnswer) === puzzle.answer;
        }

        // String comparison (case insensitive)
        return puzzle.answer.toString().toLowerCase() === userAnswer.toString().toLowerCase();
    }

    getHint(puzzle, hintLevel) {
        if (!puzzle || !puzzle.hints || hintLevel < 1 || hintLevel > puzzle.hints.length) {
            return null;
        }

        return puzzle.hints[hintLevel - 1];
    }

    renderPuzzle(puzzle, container) {
        if (!puzzle || !container) return;

        container.innerHTML = '';

        // Add puzzle description
        const description = Utils.dom.create('div', {
            className: 'puzzle-question'
        }, [puzzle.description]);

        container.appendChild(description);

        // Render the sequence
        this.renderSequence(puzzle, container);

        // Add rule explanation section (initially hidden)
        this.addRuleSection(puzzle, container);

        // Add answer input
        this.renderAnswerInput(puzzle, container);
    }

    renderSequence(puzzle, container) {
        const sequenceContainer = Utils.dom.create('div', { className: 'sequence-display' });

        // Add position labels for better understanding
        const positionLabels = Utils.dom.create('div', { className: 'position-labels' });
        puzzle.sequence.forEach((_, index) => {
            const label = Utils.dom.create('span', { className: 'position-label' }, [(index + 1).toString()]);
            positionLabels.appendChild(label);
        });

        container.appendChild(positionLabels);

        // Render sequence items
        puzzle.sequence.forEach((item, index) => {
            const sequenceItem = Utils.dom.create('div', {
                className: `sequence-item ${item === '?' ? 'missing' : ''}`,
                'aria-label': item === '?' ? `Missing term at position ${index + 1}` : `Term ${index + 1}: ${item}`
            }, [item.toString()]);

            sequenceContainer.appendChild(sequenceItem);

            if (index < puzzle.sequence.length - 1) {
                sequenceContainer.appendChild(Utils.dom.create('span', { className: 'sequence-arrow' }, ['→']));
            }
        });

        container.appendChild(sequenceContainer);

        // Add pattern visualization if applicable
        this.addPatternVisualization(puzzle, container);
    }

    addPatternVisualization(puzzle, container) {
        if (puzzle.category === 'arithmetic' || puzzle.category === 'geometric') {
            const differences = this.calculateDifferences(puzzle);
            if (differences.length > 0) {
                this.renderDifferences(differences, container);
            }
        }
    }

    calculateDifferences(puzzle) {
        const numericSequence = puzzle.sequence
            .filter(item => item !== '?' && !isNaN(item))
            .map(item => parseFloat(item));

        if (numericSequence.length < 2) return [];

        const differences = [];
        for (let i = 1; i < numericSequence.length; i++) {
            differences.push(numericSequence[i] - numericSequence[i - 1]);
        }

        return differences;
    }

    renderDifferences(differences, container) {
        const differencesContainer = Utils.dom.create('div', { className: 'differences-display' });

        const label = Utils.dom.create('div', { className: 'differences-label' }, ['Differences:']);
        differencesContainer.appendChild(label);

        const differencesRow = Utils.dom.create('div', { className: 'differences-row' });

        differences.forEach((diff, index) => {
            const diffItem = Utils.dom.create('div', {
                className: 'difference-item',
                'aria-label': `Difference ${index + 1}: ${diff > 0 ? '+' : ''}${diff}`
            }, [`${diff > 0 ? '+' : ''}${diff}`]);

            differencesRow.appendChild(diffItem);

            if (index < differences.length - 1) {
                differencesRow.appendChild(Utils.dom.create('span', { className: 'sequence-arrow small' }, ['→']));
            }
        });

        differencesContainer.appendChild(differencesRow);
        container.appendChild(differencesContainer);
    }

    addRuleSection(puzzle, container) {
        const ruleSection = Utils.dom.create('div', { className: 'rule-section hidden' });

        const ruleTitle = Utils.dom.create('h4', {}, ['Pattern Rule:']);
        const ruleText = Utils.dom.create('p', { className: 'rule-text' }, [puzzle.rule]);

        ruleSection.appendChild(ruleTitle);
        ruleSection.appendChild(ruleText);

        container.appendChild(ruleSection);
    }

    renderAnswerInput(puzzle, container) {
        const answerSection = Utils.dom.find('#answer-input');
        if (!answerSection) return;

        answerSection.innerHTML = '';

        // Create appropriate input based on answer type
        let input;
        if (typeof puzzle.answer === 'number') {
            input = this.createNumberInput();
        } else {
            input = this.createTextInput();
        }

        answerSection.appendChild(input);

        // Enable submit button when input has value
        input.addEventListener('input', () => {
            const submitBtn = Utils.dom.find('#submit-answer');
            if (submitBtn) {
                submitBtn.disabled = !input.value.trim();
            }
        });

        // Submit on Enter key
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && input.value.trim()) {
                const submitBtn = Utils.dom.find('#submit-answer');
                if (submitBtn && !submitBtn.disabled) {
                    submitBtn.click();
                }
            }
        });
    }

    createNumberInput() {
        return Utils.dom.create('input', {
            type: 'number',
            id: 'sequence-answer',
            placeholder: 'Enter the next number in the sequence',
            'aria-label': 'Enter the next number in the sequence',
            step: 'any'
        });
    }

    createTextInput() {
        return Utils.dom.create('input', {
            type: 'text',
            id: 'sequence-answer',
            placeholder: 'Enter the next term in the sequence',
            'aria-label': 'Enter the next term in the sequence'
        });
    }

    // Analysis helpers for educational feedback
    analyzeUserAnswer(puzzle, userAnswer) {
        const correctAnswer = puzzle.answer;
        const analysis = {
            correct: this.checkAnswer(puzzle, userAnswer),
            feedback: '',
            commonMistakes: [],
            suggestions: []
        };

        if (analysis.correct) {
            analysis.feedback = 'Excellent! You found the correct pattern.';
        } else {
            analysis.feedback = this.generateIncorrectFeedback(puzzle, userAnswer);
            analysis.commonMistakes = this.identifyCommonMistakes(puzzle, userAnswer);
            analysis.suggestions = this.generateSuggestions(puzzle, userAnswer);
        }

        return analysis;
    }

    generateIncorrectFeedback(puzzle, userAnswer) {
        const category = puzzle.category;
        const feedbacks = {
            arithmetic: 'Look at the differences between consecutive numbers. Is there a constant difference?',
            geometric: 'Consider if each number is multiplied or divided by the same value.',
            quadratic: 'Try looking at the differences between consecutive terms, and then the differences of those differences.',
            recursive: 'Check if each number relates to the previous one or two numbers.',
            factorial: 'Think about multiplying by increasing integers.',
            exponential: 'Consider if these are powers of a number.',
            prime: 'These might be special numbers with only two factors.',
            algebraic: 'Try to find a formula based on the position of each number.',
            multi_variable: 'There might be multiple patterns happening at the same time.',
            self_referential: 'Try describing what you see in each term.'
        };

        return feedbacks[category] || 'Look more carefully at how each number relates to the others.';
    }

    identifyCommonMistakes(puzzle, userAnswer) {
        const mistakes = [];

        // Check if user found a simpler pattern
        if (puzzle.category === 'quadratic' && typeof userAnswer === 'number') {
            const sequence = puzzle.sequence.filter(item => item !== '?' && !isNaN(item)).map(Number);
            const lastDiff = sequence[sequence.length - 1] - sequence[sequence.length - 2];
            if (userAnswer === puzzle.answer - lastDiff + lastDiff) {
                mistakes.push('Assuming arithmetic progression instead of quadratic');
            }
        }

        // Check if user doubled the last number (common in geometric sequences)
        if (puzzle.category === 'geometric' && typeof userAnswer === 'number') {
            const sequence = puzzle.sequence.filter(item => item !== '?' && !isNaN(item)).map(Number);
            const lastNumber = sequence[sequence.length - 1];
            if (userAnswer === lastNumber * 2) {
                mistakes.push('Assuming doubling pattern without checking the full sequence');
            }
        }

        return mistakes;
    }

    generateSuggestions(puzzle, userAnswer) {
        const suggestions = [];

        suggestions.push('Try working out the differences between consecutive terms');
        suggestions.push('Look for patterns in how each number relates to its position');
        suggestions.push('Consider if there\'s a multiplication or division pattern');

        if (puzzle.category === 'recursive') {
            suggestions.push('Check if each number is the sum of previous numbers');
        }

        if (puzzle.category === 'algebraic') {
            suggestions.push('Try to find a formula using the position number (n)');
        }

        return suggestions;
    }

    // Educational content
    getSequenceTypes() {
        return {
            arithmetic: {
                name: 'Arithmetic Sequences',
                description: 'Each term is found by adding a constant value to the previous term',
                examples: ['2, 5, 8, 11, 14... (add 3)', '10, 7, 4, 1, -2... (subtract 3)']
            },
            geometric: {
                name: 'Geometric Sequences',
                description: 'Each term is found by multiplying the previous term by a constant value',
                examples: ['3, 6, 12, 24, 48... (multiply by 2)', '100, 50, 25, 12.5... (multiply by 0.5)']
            },
            quadratic: {
                name: 'Quadratic Sequences',
                description: 'The differences between terms form an arithmetic sequence',
                examples: ['1, 4, 9, 16, 25... (perfect squares)', '2, 5, 10, 17, 26... (differences: 3, 5, 7, 9...)']
            },
            recursive: {
                name: 'Recursive Sequences',
                description: 'Each term is calculated using previous terms',
                examples: ['1, 1, 2, 3, 5, 8... (Fibonacci)', '1, 1, 2, 4, 7, 13... (Tribonacci)']
            }
        };
    }
}

// Create global instance
window.LogicalSequencesPuzzles = new LogicalSequencesPuzzles();