/**
 * MindForge: The 12 Chambers of Logic - Deductive Reasoning Puzzles
 */

class DeductiveReasoningPuzzles {
    constructor() {
        this.chamberId = 'deductiveReasoning';
        this.puzzles = this.generatePuzzles();
    }

    generatePuzzles() {
        return [
            // Basic Syllogisms (Easy - 1-5)
            {
                id: 'dr_001',
                title: 'All Birds Can Fly',
                difficulty: 'easy',
                type: 'Basic Syllogism',
                description: 'Use logical deduction to reach a conclusion',
                premises: [
                    'All birds can fly',
                    'A robin is a bird'
                ],
                question: 'Can a robin fly?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 0,
                explanation: 'If all birds can fly, and a robin is a bird, then a robin can fly.',
                logicalForm: 'All A are B. C is A. Therefore, C is B.',
                hints: [
                    'Start with what you know about all birds',
                    'Apply this general rule to the specific case of a robin',
                    'If all members of a group have a property, then any specific member has that property'
                ],
                visualType: 'syllogism',
                category: 'categorical_syllogism'
            },

            {
                id: 'dr_002',
                title: 'No Cats Are Dogs',
                difficulty: 'easy',
                type: 'Negative Syllogism',
                description: 'Determine what can be concluded from these statements',
                premises: [
                    'No cats are dogs',
                    'Fluffy is a cat'
                ],
                question: 'Is Fluffy a dog?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 1,
                explanation: 'If no cats are dogs, and Fluffy is a cat, then Fluffy cannot be a dog.',
                logicalForm: 'No A are B. C is A. Therefore, C is not B.',
                hints: [
                    'The first statement says cats and dogs are completely separate groups',
                    'Fluffy belongs to the cat group',
                    'Since cats and dogs don\'t overlap, Fluffy cannot be a dog'
                ],
                visualType: 'syllogism',
                category: 'categorical_syllogism'
            },

            {
                id: 'dr_003',
                title: 'Some Students Are Smart',
                difficulty: 'easy',
                type: 'Particular Syllogism',
                description: 'What can we conclude from these statements?',
                premises: [
                    'Some students are smart',
                    'John is a student'
                ],
                question: 'Is John smart?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 2,
                explanation: 'We only know some students are smart, not all. John could be smart or not smart.',
                logicalForm: 'Some A are B. C is A. Therefore, we cannot determine if C is B.',
                hints: [
                    'The word "some" means "at least one, but not necessarily all"',
                    'We don\'t know if John is one of the smart students or not',
                    'We need more information to determine if John is smart'
                ],
                visualType: 'syllogism',
                category: 'categorical_syllogism'
            },

            {
                id: 'dr_004',
                title: 'If It Rains',
                difficulty: 'easy',
                type: 'Conditional Logic',
                description: 'Use the if-then rule to make a deduction',
                premises: [
                    'If it rains, then the ground gets wet',
                    'It is raining'
                ],
                question: 'Is the ground wet?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 0,
                explanation: 'This is modus ponens: If P then Q. P is true. Therefore Q is true.',
                logicalForm: 'If P then Q. P. Therefore Q.',
                hints: [
                    'This is an if-then statement (conditional)',
                    'The condition (it rains) is true',
                    'When the condition is met, the consequence must follow'
                ],
                visualType: 'conditional',
                category: 'conditional_logic'
            },

            {
                id: 'dr_005',
                title: 'Only Members Can Enter',
                difficulty: 'easy',
                type: 'Exclusive Condition',
                description: 'Apply the exclusivity rule',
                premises: [
                    'Only members can enter the club',
                    'Sarah entered the club'
                ],
                question: 'Is Sarah a member?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 0,
                explanation: 'If only members can enter, and Sarah entered, then Sarah must be a member.',
                logicalForm: 'Only A can B. C did B. Therefore C is A.',
                hints: [
                    'The word "only" creates an exclusive condition',
                    'If only members can enter, then everyone who enters must be a member',
                    'Sarah entered, so she must meet the requirement'
                ],
                visualType: 'conditional',
                category: 'conditional_logic'
            },

            // Intermediate Logic (Medium - 6-10)
            {
                id: 'dr_006',
                title: 'Chain of Reasoning',
                difficulty: 'medium',
                type: 'Hypothetical Syllogism',
                description: 'Follow the logical chain to the conclusion',
                premises: [
                    'If you study hard, you will pass the exam',
                    'If you pass the exam, you will graduate',
                    'If you graduate, you will get a good job',
                    'Alex studies hard'
                ],
                question: 'Will Alex get a good job?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 0,
                explanation: 'Following the chain: Alex studies hard → passes exam → graduates → gets good job.',
                logicalForm: 'If P then Q. If Q then R. If R then S. P. Therefore S.',
                hints: [
                    'Follow each step in the logical chain',
                    'Alex studies hard, so what happens next?',
                    'Each condition leads to the next in sequence'
                ],
                visualType: 'chain',
                category: 'hypothetical_syllogism'
            },

            {
                id: 'dr_007',
                title: 'Contrapositive Logic',
                difficulty: 'medium',
                type: 'Contrapositive',
                description: 'Use contrapositive reasoning',
                premises: [
                    'If someone is a doctor, then they have a medical degree',
                    'Tom does not have a medical degree'
                ],
                question: 'Is Tom a doctor?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 1,
                explanation: 'Contrapositive: If someone doesn\'t have a medical degree, they cannot be a doctor.',
                logicalForm: 'If P then Q. Not Q. Therefore not P.',
                hints: [
                    'This uses modus tollens (denying the consequent)',
                    'If all doctors have degrees, then having no degree means not being a doctor',
                    'Tom lacks the required degree, so he cannot be a doctor'
                ],
                visualType: 'contrapositive',
                category: 'modus_tollens'
            },

            {
                id: 'dr_008',
                title: 'Disjunctive Syllogism',
                difficulty: 'medium',
                type: 'Either-Or Logic',
                description: 'Use either-or reasoning',
                premises: [
                    'Either the cat is in the house or the cat is in the garden',
                    'The cat is not in the house'
                ],
                question: 'Where is the cat?',
                options: ['In the house', 'In the garden', 'Cannot be determined'],
                answer: 1,
                explanation: 'If it\'s either A or B, and it\'s not A, then it must be B.',
                logicalForm: 'Either P or Q. Not P. Therefore Q.',
                hints: [
                    'This is an either-or situation with only two possibilities',
                    'We know one possibility is false',
                    'If one option is eliminated, the other must be true'
                ],
                visualType: 'disjunctive',
                category: 'disjunctive_syllogism'
            },

            {
                id: 'dr_009',
                title: 'Universal Quantifiers',
                difficulty: 'medium',
                type: 'Universal Logic',
                description: 'Work with universal statements',
                premises: [
                    'All roses are flowers',
                    'All flowers need water',
                    'This plant is a rose'
                ],
                question: 'Does this plant need water?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 0,
                explanation: 'Chain: rose → flower → needs water. Therefore, the rose needs water.',
                logicalForm: 'All A are B. All B are C. X is A. Therefore X is C.',
                hints: [
                    'Build a chain of logical connections',
                    'Start with what we know about the plant (it\'s a rose)',
                    'Follow the chain: rose → flower → needs water'
                ],
                visualType: 'universal',
                category: 'universal_quantification'
            },

            {
                id: 'dr_010',
                title: 'Negation Logic',
                difficulty: 'medium',
                type: 'Negation',
                description: 'Handle negative statements correctly',
                premises: [
                    'It is not true that all politicians are honest',
                    'Senator Johnson is a politician'
                ],
                question: 'Is Senator Johnson honest?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 2,
                explanation: 'The negation only tells us not all politicians are honest, not that none are honest.',
                logicalForm: 'Not (All A are B). C is A. We cannot determine if C is B.',
                hints: [
                    'The negation of "all" is "not all" (meaning some are not)',
                    'This doesn\'t mean "none are honest", just that at least one isn\'t',
                    'Senator Johnson could be honest or dishonest'
                ],
                visualType: 'negation',
                category: 'negation_logic'
            },

            // Advanced Deduction (Hard - 11-15)
            {
                id: 'dr_011',
                title: 'Multiple Conditions',
                difficulty: 'hard',
                type: 'Complex Conditional',
                description: 'Solve with multiple interconnected conditions',
                premises: [
                    'If it\'s sunny, Maria goes to the beach',
                    'If Maria goes to the beach, she takes her camera',
                    'If Maria takes her camera, she takes photos',
                    'Maria did not take photos today'
                ],
                question: 'Was it sunny today?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 1,
                explanation: 'Working backwards: No photos → No camera → Didn\'t go to beach → Not sunny.',
                logicalForm: 'Chain of implications broken by modus tollens at the end.',
                hints: [
                    'Work backwards from what we know (no photos)',
                    'If she didn\'t take photos, what can we deduce about her camera?',
                    'Continue the chain backwards to determine the weather'
                ],
                visualType: 'complex_conditional',
                category: 'complex_conditional'
            },

            {
                id: 'dr_012',
                title: 'Biconditional Logic',
                difficulty: 'hard',
                type: 'If and Only If',
                description: 'Use biconditional (if and only if) reasoning',
                premises: [
                    'A number is even if and only if it is divisible by 2',
                    '14 is divisible by 2'
                ],
                question: 'Is 14 even?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 0,
                explanation: 'Biconditional means both directions: if divisible by 2, then even.',
                logicalForm: 'P if and only if Q. Q. Therefore P.',
                hints: [
                    '"If and only if" means the relationship works both ways',
                    'If something is divisible by 2, then it\'s even',
                    '14 is divisible by 2, so it must be even'
                ],
                visualType: 'biconditional',
                category: 'biconditional_logic'
            },

            {
                id: 'dr_013',
                title: 'Logical Contradiction',
                difficulty: 'hard',
                type: 'Contradiction Detection',
                description: 'Identify logical contradictions',
                premises: [
                    'All cats are mammals',
                    'Some pets are cats',
                    'No mammals are pets'
                ],
                question: 'Are these statements logically consistent?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 1,
                explanation: 'Contradiction: If some pets are cats, and all cats are mammals, then some pets are mammals. But we\'re told no mammals are pets.',
                logicalForm: 'Inconsistent set of premises leads to contradiction.',
                hints: [
                    'Look for statements that contradict each other',
                    'If some pets are cats, and cats are mammals, what does that mean?',
                    'Compare this conclusion with the third statement'
                ],
                visualType: 'contradiction',
                category: 'contradiction_detection'
            },

            {
                id: 'dr_014',
                title: 'Existential Quantification',
                difficulty: 'hard',
                type: 'Existential Logic',
                description: 'Work with existence statements',
                premises: [
                    'There exists a student who passed every exam',
                    'Logic 101 is an exam',
                    'Sarah is the student who passed every exam'
                ],
                question: 'Did Sarah pass Logic 101?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 0,
                explanation: 'If Sarah passed every exam, and Logic 101 is an exam, then Sarah passed Logic 101.',
                logicalForm: 'There exists x such that for all y, x has property y. z is y. x is Sarah. Therefore Sarah has property z.',
                hints: [
                    'Sarah is identified as the student who passed every exam',
                    'Logic 101 is included in "every exam"',
                    'Therefore, Sarah must have passed Logic 101'
                ],
                visualType: 'existential',
                category: 'existential_quantification'
            },

            {
                id: 'dr_015',
                title: 'Nested Quantifiers',
                difficulty: 'hard',
                type: 'Nested Logic',
                description: 'Handle multiple nested logical quantifiers',
                premises: [
                    'For every person, there is a food they like',
                    'For every food, there is someone who dislikes it',
                    'Alice is a person',
                    'Pizza is a food'
                ],
                question: 'Does someone dislike pizza?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 0,
                explanation: 'The second statement guarantees that for every food (including pizza), someone dislikes it.',
                logicalForm: 'For all x, there exists y. For all z, there exists w. Applied to specific cases.',
                hints: [
                    'The second statement is key: for every food, someone dislikes it',
                    'Pizza is a food',
                    'Therefore, someone must dislike pizza'
                ],
                visualType: 'nested_quantifiers',
                category: 'nested_quantification'
            },

            // Expert Logic Puzzles (Hard - 16-20)
            {
                id: 'dr_016',
                title: 'Knights and Knaves',
                difficulty: 'hard',
                type: 'Truth Logic',
                description: 'Solve this classic logic puzzle',
                scenario: 'On an island, Knights always tell the truth and Knaves always lie.',
                premises: [
                    'Person A says: "I am a Knave"',
                    'Person B says: "A is a Knight"'
                ],
                question: 'What type is Person B?',
                options: ['Knight', 'Knave', 'Cannot be determined'],
                answer: 1,
                explanation: 'A cannot say "I am a Knave" (contradiction). So A is lying, making A a Knave. B said A is a Knight (false), so B is a Knave.',
                logicalForm: 'Self-referential paradox resolution.',
                hints: [
                    'Can a Knight say "I am a Knave"? Can a Knave say it?',
                    'Person A\'s statement leads to a paradox - what does this tell us?',
                    'Once you know what A is, evaluate B\'s statement about A'
                ],
                visualType: 'truth_logic',
                category: 'truth_logic'
            },

            {
                id: 'dr_017',
                title: 'Modal Logic',
                difficulty: 'hard',
                type: 'Necessity and Possibility',
                description: 'Reason about necessity and possibility',
                premises: [
                    'It is necessary that all triangles have three sides',
                    'It is possible that this shape is a triangle',
                    'This shape has four sides'
                ],
                question: 'Is it possible that this shape is a triangle?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 1,
                explanation: 'If triangles necessarily have three sides, and this shape has four sides, it cannot possibly be a triangle.',
                logicalForm: 'Necessarily P. Possibly Q. Not P. Therefore not possibly Q.',
                hints: [
                    'What is necessarily true about triangles?',
                    'Does this shape have the necessary property?',
                    'If it lacks the necessary property, can it possibly be a triangle?'
                ],
                visualType: 'modal_logic',
                category: 'modal_logic'
            },

            {
                id: 'dr_018',
                title: 'Temporal Logic',
                difficulty: 'hard',
                type: 'Time-based Logic',
                description: 'Reason about statements involving time',
                premises: [
                    'Whenever it rains, the streets get wet',
                    'The streets are dry now',
                    'It rained this morning'
                ],
                question: 'Is there a logical contradiction?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 1,
                explanation: 'No contradiction. Streets could have dried since this morning. The rule doesn\'t say streets stay wet forever.',
                logicalForm: 'Temporal relationships allow for state changes over time.',
                hints: [
                    'Consider the timing of events',
                    'Can the streets have dried since this morning?',
                    'The rule doesn\'t specify how long streets stay wet'
                ],
                visualType: 'temporal_logic',
                category: 'temporal_logic'
            },

            {
                id: 'dr_019',
                title: 'Proof by Contradiction',
                difficulty: 'hard',
                type: 'Proof Technique',
                description: 'Use proof by contradiction',
                setup: 'Prove: If n² is even, then n is even',
                premises: [
                    'Assume n is odd (for contradiction)',
                    'If n is odd, then n = 2k + 1 for some integer k',
                    'Then n² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1',
                    'This shows n² is odd'
                ],
                question: 'What can we conclude?',
                options: [
                    'Our assumption was wrong, so n must be even',
                    'The proof is invalid',
                    'We need more information'
                ],
                answer: 0,
                explanation: 'We assumed n was odd but derived that n² would be odd, contradicting that n² is even. So n must be even.',
                logicalForm: 'Assume not P. Derive contradiction. Therefore P.',
                hints: [
                    'We started by assuming the opposite of what we want to prove',
                    'This led to a contradiction with our given information',
                    'When an assumption leads to contradiction, the assumption must be false'
                ],
                visualType: 'proof',
                category: 'proof_by_contradiction'
            },

            {
                id: 'dr_020',
                title: 'Russell\'s Paradox',
                difficulty: 'hard',
                type: 'Logical Paradox',
                description: 'Analyze this famous logical paradox',
                setup: 'Consider the set of all sets that do not contain themselves as members.',
                question: 'Does this set contain itself as a member?',
                options: [
                    'Yes, it contains itself',
                    'No, it does not contain itself',
                    'This creates a logical paradox'
                ],
                answer: 2,
                explanation: 'If it contains itself, then it violates its definition. If it doesn\'t contain itself, then by definition it should contain itself. This is a logical paradox.',
                logicalForm: 'Self-referential paradox in set theory.',
                hints: [
                    'If the set contains itself, does it fit its own definition?',
                    'If the set doesn\'t contain itself, should it be included by its definition?',
                    'Both possibilities lead to contradictions'
                ],
                visualType: 'paradox',
                category: 'logical_paradox'
            },

            // Master Level Logic (Hard - 21-25)
            {
                id: 'dr_021',
                title: 'Multi-premise Deduction',
                difficulty: 'hard',
                type: 'Complex Deduction',
                description: 'Combine multiple premises to reach a conclusion',
                premises: [
                    'All philosophers are thinkers',
                    'Some thinkers are writers',
                    'No writers are illiterate',
                    'All illiterate people have difficulty reading',
                    'Socrates is a philosopher'
                ],
                question: 'Does Socrates have difficulty reading?',
                options: ['Yes', 'No', 'Cannot be determined'],
                answer: 2,
                explanation: 'We know Socrates is a thinker, but we don\'t know if he\'s a writer. The chain breaks there.',
                logicalForm: 'Complex chain with missing links.',
                hints: [
                    'Trace through what we know about Socrates step by step',
                    'Socrates is a philosopher, so he\'s a thinker',
                    'But do we know if Socrates is a writer?'
                ],
                visualType: 'multi_premise',
                category: 'complex_deduction'
            },

            {
                id: 'dr_022',
                title: 'Formal Logic Translation',
                difficulty: 'hard',
                type: 'Logic Translation',
                description: 'Translate natural language to formal logic',
                statement: 'No one passes the course unless they study hard and attend classes',
                formalizations: [
                    'Pass(x) → (Study(x) ∧ Attend(x))',
                    '¬(Study(x) ∧ Attend(x)) → ¬Pass(x)',
                    'Pass(x) ↔ (Study(x) ∧ Attend(x))',
                    'Both A and B are correct'
                ],
                question: 'Which formalization is correct?',
                options: ['A only', 'B only', 'C only', 'Both A and B'],
                answer: 3,
                explanation: 'A and B are logically equivalent (contrapositive). C is too strong (biconditional).',
                logicalForm: 'Translation between natural and formal language.',
                hints: [
                    'The word "unless" creates a necessary condition',
                    'Options A and B are contrapositive forms of each other',
                    'Option C suggests studying and attending is sufficient, not just necessary'
                ],
                visualType: 'formal_logic',
                category: 'logic_translation'
            },

            {
                id: 'dr_023',
                title: 'Inductive vs Deductive',
                difficulty: 'hard',
                type: 'Logic Classification',
                description: 'Classify the type of reasoning',
                arguments: [
                    'All observed swans are white. Therefore, all swans are white.',
                    'All birds have feathers. Penguins are birds. Therefore, penguins have feathers.',
                    'Every time I drop this ball, it falls. Therefore, it will fall next time.',
                    'If it rains, the ground gets wet. It rained. Therefore, the ground is wet.'
                ],
                question: 'Which arguments use deductive reasoning?',
                options: ['A and C', 'B and D', 'A and B', 'C and D'],
                answer: 1,
                explanation: 'B and D are deductive (conclusions necessarily follow from premises). A and C are inductive (generalize from observations).',
                logicalForm: 'Distinguishing deductive from inductive reasoning.',
                hints: [
                    'Deductive reasoning: conclusion necessarily follows from premises',
                    'Inductive reasoning: conclusion is probably true based on evidence',
                    'Which arguments guarantee their conclusions if premises are true?'
                ],
                visualType: 'reasoning_classification',
                category: 'reasoning_classification'
            },

            {
                id: 'dr_024',
                title: 'Logical Fallacy Detection',
                difficulty: 'hard',
                type: 'Fallacy Detection',
                description: 'Identify the logical fallacy',
                argument: 'Senator Smith supports tax increases. Tax increases hurt the economy. People who hurt the economy hate America. Therefore, Senator Smith hates America.',
                fallacies: [
                    'Straw man fallacy',
                    'Slippery slope fallacy',
                    'Ad hominem fallacy',
                    'False dichotomy'
                ],
                question: 'What logical fallacy is present?',
                options: ['Straw man', 'Slippery slope', 'Ad hominem', 'False dichotomy'],
                answer: 1,
                explanation: 'This is a slippery slope fallacy - making a chain of increasingly extreme conclusions without justification.',
                logicalForm: 'Invalid chain of reasoning with unjustified leaps.',
                hints: [
                    'Look at the chain of reasoning step by step',
                    'Are the connections between steps justified?',
                    'Does supporting tax increases necessarily lead to hating America?'
                ],
                visualType: 'fallacy_detection',
                category: 'fallacy_detection'
            },

            {
                id: 'dr_025',
                title: 'Meta-logical Reasoning',
                difficulty: 'hard',
                type: 'Meta-logic',
                description: 'Reason about logical systems themselves',
                scenario: 'In a three-valued logic system (true, false, unknown), we have new rules for conjunction (AND).',
                rules: [
                    'True AND True = True',
                    'True AND False = False',
                    'True AND Unknown = Unknown',
                    'False AND anything = False',
                    'Unknown AND Unknown = Unknown'
                ],
                question: 'What is (Unknown AND True) AND False?',
                options: ['True', 'False', 'Unknown', 'Undefined'],
                answer: 1,
                explanation: 'Unknown AND True = Unknown. Then Unknown AND False = False (since False AND anything = False).',
                logicalForm: 'Three-valued logic evaluation.',
                hints: [
                    'Apply the rules step by step',
                    'First evaluate (Unknown AND True)',
                    'Then take that result AND False'
                ],
                visualType: 'meta_logic',
                category: 'meta_logic'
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
            return parseInt(userAnswer) === puzzle.answer;
        }

        // String comparison (case insensitive)
        return userAnswer.toString().toLowerCase() === puzzle.answer.toString().toLowerCase();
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

        // Add scenario if present
        if (puzzle.scenario) {
            const scenario = Utils.dom.create('div', {
                className: 'puzzle-scenario'
            }, [puzzle.scenario]);
            container.appendChild(scenario);
        }

        // Add setup if present
        if (puzzle.setup) {
            const setup = Utils.dom.create('div', {
                className: 'puzzle-setup'
            }, [puzzle.setup]);
            container.appendChild(setup);
        }

        // Render premises
        this.renderPremises(puzzle, container);

        // Render question
        this.renderQuestion(puzzle, container);

        // Render answer options
        this.renderAnswerOptions(puzzle, container);

        // Add logical form (initially hidden)
        this.addLogicalForm(puzzle, container);
    }

    renderPremises(puzzle, container) {
        if (!puzzle.premises || puzzle.premises.length === 0) return;

        const premisesSection = Utils.dom.create('div', { className: 'premises-section' });
        const premisesTitle = Utils.dom.create('h4', {}, ['Given Information:']);

        premisesSection.appendChild(premisesTitle);

        const premisesList = Utils.dom.create('ol', { className: 'premises-list' });

        puzzle.premises.forEach((premise, index) => {
            const premiseItem = Utils.dom.create('li', {
                className: 'premise-item',
                'aria-label': `Premise ${index + 1}: ${premise}`
            }, [premise]);

            premisesList.appendChild(premiseItem);
        });

        premisesSection.appendChild(premisesList);
        container.appendChild(premisesSection);
    }

    renderQuestion(puzzle, container) {
        if (!puzzle.question) return;

        const questionSection = Utils.dom.create('div', { className: 'question-section' });
        const questionTitle = Utils.dom.create('h4', {}, ['Question:']);
        const questionText = Utils.dom.create('p', {
            className: 'question-text'
        }, [puzzle.question]);

        questionSection.appendChild(questionTitle);
        questionSection.appendChild(questionText);
        container.appendChild(questionSection);
    }

    renderAnswerOptions(puzzle, container) {
        if (!puzzle.options) return;

        const optionsContainer = Utils.dom.create('div', { className: 'multiple-choice' });

        puzzle.options.forEach((option, index) => {
            const optionElement = Utils.dom.create('div', {
                className: 'choice-option',
                'data-option': index,
                tabindex: '0',
                role: 'radio',
                'aria-label': `Option ${index + 1}: ${option}`
            });

            const radio = Utils.dom.create('div', { className: 'choice-radio' });
            const text = Utils.dom.create('div', { className: 'choice-text' }, [
                `${String.fromCharCode(65 + index)}. ${option}`
            ]);

            optionElement.appendChild(radio);
            optionElement.appendChild(text);

            // Click and keyboard handlers
            Utils.dom.on(optionElement, 'click', () => {
                this.selectOption(index, optionsContainer);
            });

            Utils.dom.on(optionElement, 'keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.selectOption(index, optionsContainer);
                }
            });

            optionsContainer.appendChild(optionElement);
        });

        container.appendChild(optionsContainer);
    }

    addLogicalForm(puzzle, container) {
        if (!puzzle.logicalForm) return;

        const logicalSection = Utils.dom.create('div', { className: 'logical-form-section hidden' });
        const logicalTitle = Utils.dom.create('h4', {}, ['Logical Form:']);
        const logicalText = Utils.dom.create('p', {
            className: 'logical-form-text'
        }, [puzzle.logicalForm]);

        logicalSection.appendChild(logicalTitle);
        logicalSection.appendChild(logicalText);
        container.appendChild(logicalSection);
    }

    selectOption(index, container) {
        // Remove previous selections
        const options = container.querySelectorAll('.choice-option');
        options.forEach(option => {
            option.classList.remove('selected');
            option.setAttribute('aria-checked', 'false');
        });

        // Select current option
        const selectedOption = container.querySelector(`[data-option="${index}"]`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
            selectedOption.setAttribute('aria-checked', 'true');
        }

        // Store selected answer
        this.selectedAnswer = index;

        // Enable submit button
        const submitBtn = Utils.dom.find('#submit-answer');
        if (submitBtn) {
            submitBtn.disabled = false;
        }
    }

    renderAnswerInput(puzzle, container) {
        const answerSection = Utils.dom.find('#answer-input');
        if (!answerSection) return;

        answerSection.innerHTML = '';

        // For multiple choice puzzles, answer is selected through options
        if (puzzle.options) {
            return;
        }

        // For other puzzles, create appropriate input
        const input = Utils.dom.create('input', {
            type: 'text',
            id: 'deductive-answer',
            placeholder: 'Enter your answer',
            'aria-label': 'Enter your logical conclusion'
        });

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

    // Get user's answer
    getUserAnswer() {
        if (this.selectedAnswer !== undefined) {
            return this.selectedAnswer;
        }

        const input = Utils.dom.find('#deductive-answer');
        if (input) {
            return input.value.trim();
        }

        return null;
    }

    // Educational analysis
    analyzeReasoning(puzzle, userAnswer) {
        const analysis = {
            correct: this.checkAnswer(puzzle, userAnswer),
            reasoningType: puzzle.category,
            logicalForm: puzzle.logicalForm,
            commonErrors: [],
            tips: []
        };

        if (!analysis.correct) {
            analysis.commonErrors = this.identifyCommonErrors(puzzle, userAnswer);
            analysis.tips = this.generateReasoningTips(puzzle);
        }

        return analysis;
    }

    identifyCommonErrors(puzzle, userAnswer) {
        const errors = [];

        // Specific error patterns based on category
        switch (puzzle.category) {
            case 'categorical_syllogism':
                if (userAnswer === 2 && puzzle.answer !== 2) {
                    errors.push('Being too cautious - this conclusion can be determined from the premises');
                }
                break;

            case 'conditional_logic':
                if (userAnswer !== puzzle.answer) {
                    errors.push('Misunderstanding if-then relationships');
                }
                break;

            case 'modus_tollens':
                if (userAnswer !== puzzle.answer) {
                    errors.push('Difficulty with contrapositive reasoning (if not Q, then not P)');
                }
                break;

            case 'disjunctive_syllogism':
                if (userAnswer !== puzzle.answer) {
                    errors.push('Not properly applying either-or elimination');
                }
                break;

            case 'negation_logic':
                if (userAnswer !== 2 && puzzle.answer === 2) {
                    errors.push('Confusing "not all" with "none"');
                }
                break;
        }

        return errors;
    }

    generateReasoningTips(puzzle) {
        const tips = [];

        switch (puzzle.category) {
            case 'categorical_syllogism':
                tips.push('Draw Venn diagrams to visualize set relationships');
                tips.push('Check if the conclusion necessarily follows from the premises');
                break;

            case 'conditional_logic':
                tips.push('Remember: "If P then Q" means P guarantees Q');
                tips.push('The contrapositive "If not Q then not P" is always equivalent');
                break;

            case 'hypothetical_syllogism':
                tips.push('Follow the chain step by step');
                tips.push('Each link in the chain must be valid');
                break;

            case 'disjunctive_syllogism':
                tips.push('Either-or means exactly one option is true');
                tips.push('Eliminating one option confirms the other');
                break;

            case 'proof_by_contradiction':
                tips.push('Assume the opposite of what you want to prove');
                tips.push('Show this assumption leads to a contradiction');
                break;
        }

        return tips;
    }

    // Educational content about logical reasoning types
    getLogicalForms() {
        return {
            modus_ponens: {
                name: 'Modus Ponens',
                form: 'If P then Q. P. Therefore Q.',
                example: 'If it rains, the ground gets wet. It\'s raining. Therefore, the ground is wet.',
                validity: 'Valid'
            },
            modus_tollens: {
                name: 'Modus Tollens',
                form: 'If P then Q. Not Q. Therefore not P.',
                example: 'If it rains, the ground gets wet. The ground is not wet. Therefore, it\'s not raining.',
                validity: 'Valid'
            },
            hypothetical_syllogism: {
                name: 'Hypothetical Syllogism',
                form: 'If P then Q. If Q then R. Therefore, if P then R.',
                example: 'If you study, you pass. If you pass, you graduate. Therefore, if you study, you graduate.',
                validity: 'Valid'
            },
            disjunctive_syllogism: {
                name: 'Disjunctive Syllogism',
                form: 'Either P or Q. Not P. Therefore Q.',
                example: 'Either it\'s day or night. It\'s not day. Therefore, it\'s night.',
                validity: 'Valid'
            },
            affirming_consequent: {
                name: 'Affirming the Consequent',
                form: 'If P then Q. Q. Therefore P.',
                example: 'If it rains, the ground gets wet. The ground is wet. Therefore, it rained.',
                validity: 'Invalid (the ground could be wet for other reasons)'
            }
        };
    }
}

// Create global instance
window.DeductiveReasoningPuzzles = new DeductiveReasoningPuzzles();