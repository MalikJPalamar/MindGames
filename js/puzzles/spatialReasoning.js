/**
 * MindForge: The 12 Chambers of Logic - Spatial Reasoning Puzzles
 */

class SpatialReasoningPuzzles {
    constructor() {
        this.chamberId = 'spatialReasoning';
        this.puzzles = this.generatePuzzles();
    }

    generatePuzzles() {
        return [
            // Mental Rotation (Easy - 1-5)
            {
                id: 'sr_001',
                title: 'Simple Rotation',
                difficulty: 'easy',
                type: 'Mental Rotation',
                description: 'Which shape is the original rotated 90° clockwise?',
                originalShape: {
                    type: 'L',
                    orientation: 'up-right',
                    color: 'blue'
                },
                options: [
                    { type: 'L', orientation: 'down-right', color: 'blue' },
                    { type: 'L', orientation: 'down-left', color: 'blue' },
                    { type: 'L', orientation: 'up-left', color: 'blue' },
                    { type: 'L', orientation: 'up-right', color: 'red' }
                ],
                answer: 0,
                explanation: 'Rotating the L-shape 90° clockwise changes it from up-right to down-right orientation',
                hints: [
                    'Imagine rotating the shape 90 degrees to the right',
                    'The vertical part becomes horizontal, the horizontal part becomes vertical',
                    'Think about where each part of the L would end up after rotation'
                ],
                visualType: 'rotation2D',
                category: 'mental_rotation'
            },

            {
                id: 'sr_002',
                title: 'Arrow Direction',
                difficulty: 'easy',
                type: 'Mental Rotation',
                description: 'Which arrow shows the original rotated 180°?',
                originalShape: {
                    type: 'arrow',
                    direction: 'right',
                    color: 'green'
                },
                options: [
                    { type: 'arrow', direction: 'left', color: 'green' },
                    { type: 'arrow', direction: 'up', color: 'green' },
                    { type: 'arrow', direction: 'down', color: 'green' },
                    { type: 'arrow', direction: 'right', color: 'blue' }
                ],
                answer: 0,
                explanation: 'Rotating an arrow 180° makes it point in the opposite direction',
                hints: [
                    'A 180° rotation is like turning something upside down',
                    'The arrow will point in the opposite direction',
                    'Right becomes left when rotated 180°'
                ],
                visualType: 'rotation2D',
                category: 'mental_rotation'
            },

            {
                id: 'sr_003',
                title: 'Triangle Flip',
                difficulty: 'easy',
                type: 'Reflection',
                description: 'Which triangle is the mirror image of the original?',
                originalShape: {
                    type: 'triangle',
                    orientation: 'right',
                    color: 'red'
                },
                options: [
                    { type: 'triangle', orientation: 'left', color: 'red' },
                    { type: 'triangle', orientation: 'up', color: 'red' },
                    { type: 'triangle', orientation: 'down', color: 'red' },
                    { type: 'triangle', orientation: 'right', color: 'blue' }
                ],
                answer: 0,
                explanation: 'A mirror image flips the shape horizontally - right-pointing becomes left-pointing',
                hints: [
                    'Think about looking at the shape in a mirror',
                    'The shape flips horizontally',
                    'A right-pointing triangle becomes left-pointing when mirrored'
                ],
                visualType: 'reflection',
                category: 'reflection'
            },

            {
                id: 'sr_004',
                title: 'Block Rotation',
                difficulty: 'easy',
                type: 'Mental Rotation',
                description: 'How would this block look from the right side?',
                originalShape: {
                    type: 'block',
                    faces: ['red', 'blue', 'green'],
                    view: 'front'
                },
                options: [
                    { type: 'block', faces: ['green', 'blue', 'yellow'], view: 'right' },
                    { type: 'block', faces: ['blue', 'green', 'red'], view: 'right' },
                    { type: 'block', faces: ['red', 'green', 'blue'], view: 'right' },
                    { type: 'block', faces: ['green', 'red', 'blue'], view: 'right' }
                ],
                answer: 0,
                explanation: 'When viewing from the right side, the green face (right side of original) becomes the front face',
                hints: [
                    'Imagine walking around to the right side of the block',
                    'The face that was on the right becomes the new front face',
                    'The green face would be in front when viewed from the right'
                ],
                visualType: 'block3D',
                category: 'mental_rotation'
            },

            {
                id: 'sr_005',
                title: 'Shape Completion',
                difficulty: 'easy',
                type: 'Pattern Completion',
                description: 'Which piece completes the circle?',
                originalShape: {
                    type: 'circle',
                    missing: 'quarter',
                    position: 'top-right'
                },
                options: [
                    { type: 'quarter-circle', orientation: 'top-right' },
                    { type: 'quarter-circle', orientation: 'bottom-left' },
                    { type: 'quarter-circle', orientation: 'top-left' },
                    { type: 'half-circle', orientation: 'vertical' }
                ],
                answer: 0,
                explanation: 'The missing piece is the top-right quarter of the circle',
                hints: [
                    'Look at which part of the circle is missing',
                    'Find the piece that exactly fits the empty space',
                    'The missing piece is in the top-right corner'
                ],
                visualType: 'completion',
                category: 'pattern_completion'
            },

            // Folding and Unfolding (Medium - 6-10)
            {
                id: 'sr_006',
                title: 'Paper Fold',
                difficulty: 'medium',
                type: 'Paper Folding',
                description: 'If you fold this shape along the dotted line, what will it look like?',
                originalShape: {
                    type: 'rectangle',
                    pattern: ['dot', 'line', 'dot'],
                    foldLine: 'vertical-center'
                },
                options: [
                    { type: 'folded-rectangle', pattern: ['dot-dot', 'line-line'] },
                    { type: 'folded-rectangle', pattern: ['dot-line', 'line-dot'] },
                    { type: 'folded-rectangle', pattern: ['line-line', 'dot-dot'] },
                    { type: 'folded-rectangle', pattern: ['dot', 'line', 'dot'] }
                ],
                answer: 0,
                explanation: 'When folded along the center, matching elements line up: dots align with dots, lines with lines',
                hints: [
                    'Imagine folding the paper along the dotted line',
                    'What patterns would align when the paper is folded?',
                    'The dots on each side would line up together'
                ],
                visualType: 'folding',
                category: 'paper_folding'
            },

            {
                id: 'sr_007',
                title: 'Cube Net',
                difficulty: 'medium',
                type: 'Net Folding',
                description: 'Which cube can be made from this net?',
                net: {
                    faces: ['A', 'B', 'C', 'D', 'E', 'F'],
                    layout: [
                        [null, 'A', null],
                        ['B', 'C', 'D'],
                        [null, 'E', null],
                        [null, 'F', null]
                    ]
                },
                options: [
                    { faces: { front: 'C', top: 'A', right: 'D' } },
                    { faces: { front: 'C', top: 'F', right: 'D' } },
                    { faces: { front: 'A', top: 'C', right: 'B' } },
                    { faces: { front: 'B', top: 'A', right: 'C' } }
                ],
                answer: 0,
                explanation: 'When folded, face C is front, A is top, and D is right based on the net layout',
                hints: [
                    'Imagine folding the net into a cube',
                    'Face C is in the center and becomes the front',
                    'Face A folds up to become the top'
                ],
                visualType: 'netFolding',
                category: 'net_folding'
            },

            {
                id: 'sr_008',
                title: 'Punch Holes',
                difficulty: 'medium',
                type: 'Paper Manipulation',
                description: 'A paper is folded and holes are punched. How will it look when unfolded?',
                foldedPaper: {
                    folds: 2,
                    holes: [{ x: 2, y: 2 }],
                    size: { width: 4, height: 4 }
                },
                options: [
                    { holes: [{ x: 2, y: 2 }, { x: 6, y: 2 }, { x: 2, y: 6 }, { x: 6, y: 6 }] },
                    { holes: [{ x: 2, y: 2 }, { x: 6, y: 6 }] },
                    { holes: [{ x: 2, y: 2 }, { x: 4, y: 4 }] },
                    { holes: [{ x: 2, y: 2 }] }
                ],
                answer: 0,
                explanation: 'With two folds (creating 4 layers), one hole punch creates 4 holes in symmetrical positions',
                hints: [
                    'Each fold doubles the number of holes that will appear',
                    'Two folds create 4 layers of paper',
                    'One punch through 4 layers creates 4 holes'
                ],
                visualType: 'paperPunching',
                category: 'paper_manipulation'
            },

            {
                id: 'sr_009',
                title: 'Shadow Matching',
                difficulty: 'medium',
                type: 'Shadow Projection',
                description: 'Which shadow matches the 3D object from this angle?',
                object3D: {
                    type: 'stepped-block',
                    steps: 3,
                    lightAngle: 45
                },
                options: [
                    { type: 'shadow', shape: 'stepped-profile' },
                    { type: 'shadow', shape: 'rectangle' },
                    { type: 'shadow', shape: 'triangle' },
                    { type: 'shadow', shape: 'circle' }
                ],
                answer: 0,
                explanation: 'The stepped block creates a stepped shadow profile when lit from this angle',
                hints: [
                    'Think about what shape the object would cast as a shadow',
                    'The light hits the stepped surfaces',
                    'The shadow would show the stepped profile'
                ],
                visualType: 'shadowProjection',
                category: 'projection'
            },

            {
                id: 'sr_010',
                title: 'Cross Section',
                difficulty: 'medium',
                type: 'Cross Section',
                description: 'What shape is created when this 3D object is cut horizontally?',
                object3D: {
                    type: 'cone',
                    orientation: 'upright',
                    cutLevel: 'middle'
                },
                options: [
                    { type: 'circle' },
                    { type: 'triangle' },
                    { type: 'rectangle' },
                    { type: 'oval' }
                ],
                answer: 0,
                explanation: 'A horizontal cut through a cone creates a circular cross-section',
                hints: [
                    'Imagine slicing through the cone horizontally',
                    'What shape would you see on the cut surface?',
                    'A cone is circular at every horizontal level'
                ],
                visualType: 'crossSection',
                category: 'cross_section'
            },

            // Complex 3D Manipulation (Hard - 11-15)
            {
                id: 'sr_011',
                title: 'Multiple Rotations',
                difficulty: 'hard',
                type: 'Complex Rotation',
                description: 'The object is rotated 90° clockwise, then 180° around vertical axis. What is the result?',
                originalObject: {
                    type: 'L-block',
                    orientation: { x: 0, y: 0, z: 0 },
                    color: 'blue'
                },
                transformations: [
                    { type: 'rotate', axis: 'z', angle: 90 },
                    { type: 'rotate', axis: 'y', angle: 180 }
                ],
                options: [
                    { type: 'L-block', orientation: { x: 0, y: 180, z: 90 } },
                    { type: 'L-block', orientation: { x: 0, y: 180, z: 270 } },
                    { type: 'L-block', orientation: { x: 0, y: 0, z: 270 } },
                    { type: 'L-block', orientation: { x: 180, y: 0, z: 90 } }
                ],
                answer: 1,
                explanation: 'First rotation (90° clockwise) then second rotation (180° vertical) results in final orientation',
                hints: [
                    'Apply each rotation step by step',
                    'First rotate 90° clockwise around the z-axis',
                    'Then rotate 180° around the vertical y-axis'
                ],
                visualType: 'multipleRotations',
                category: 'complex_rotation'
            },

            {
                id: 'sr_012',
                title: 'Impossible Object',
                difficulty: 'hard',
                type: 'Impossible Geometry',
                description: 'Which of these objects is impossible to build in real 3D space?',
                options: [
                    { type: 'penrose-triangle', description: 'Triangle with impossible connections' },
                    { type: 'cube', description: 'Regular cube' },
                    { type: 'pyramid', description: 'Regular pyramid' },
                    { type: 'cylinder', description: 'Regular cylinder' }
                ],
                answer: 0,
                explanation: 'The Penrose triangle appears to be a valid 3D object but cannot exist in real space',
                hints: [
                    'Look for objects that seem to connect in impossible ways',
                    'Some objects can look 3D but violate spatial laws',
                    'The triangle has connections that cannot exist in real 3D space'
                ],
                visualType: 'impossibleObject',
                category: 'impossible_geometry'
            },

            {
                id: 'sr_013',
                title: 'Spatial Sequence',
                difficulty: 'hard',
                type: 'Spatial Pattern',
                description: 'Complete the sequence of 3D transformations',
                sequence: [
                    { type: 'cube', position: { x: 0, y: 0, z: 0 }, rotation: 0 },
                    { type: 'cube', position: { x: 1, y: 0, z: 0 }, rotation: 45 },
                    { type: 'cube', position: { x: 2, y: 0, z: 0 }, rotation: 90 },
                    { type: 'cube', position: { x: 3, y: 0, z: 0 }, rotation: 135 }
                ],
                options: [
                    { type: 'cube', position: { x: 4, y: 0, z: 0 }, rotation: 180 },
                    { type: 'cube', position: { x: 4, y: 1, z: 0 }, rotation: 180 },
                    { type: 'cube', position: { x: 4, y: 0, z: 1 }, rotation: 180 },
                    { type: 'cube', position: { x: 4, y: 0, z: 0 }, rotation: 0 }
                ],
                answer: 0,
                explanation: 'Position increases by 1 in x-direction, rotation increases by 45° each step',
                hints: [
                    'Look at how position and rotation change in each step',
                    'Position moves right by 1 unit each time',
                    'Rotation increases by 45° each step'
                ],
                visualType: 'spatialSequence',
                category: 'spatial_pattern'
            },

            {
                id: 'sr_014',
                title: 'Gear System',
                difficulty: 'hard',
                type: 'Mechanical Reasoning',
                description: 'If gear A rotates clockwise, which direction does gear D rotate?',
                gearSystem: {
                    gears: [
                        { id: 'A', size: 'large', connects: ['B'] },
                        { id: 'B', size: 'small', connects: ['A', 'C'] },
                        { id: 'C', size: 'large', connects: ['B', 'D'] },
                        { id: 'D', size: 'small', connects: ['C'] }
                    ],
                    inputRotation: { gear: 'A', direction: 'clockwise' }
                },
                options: [
                    { direction: 'clockwise' },
                    { direction: 'counterclockwise' },
                    { direction: 'no rotation' },
                    { direction: 'oscillating' }
                ],
                answer: 0,
                explanation: 'Each gear rotates opposite to the one it connects to: A→B (counter), B→C (clock), C→D (counter), but D is small so rotates clockwise',
                hints: [
                    'Each connected gear rotates in the opposite direction',
                    'Trace the rotation through each gear connection',
                    'Count the number of direction changes from A to D'
                ],
                visualType: 'gearSystem',
                category: 'mechanical_reasoning'
            },

            {
                id: 'sr_015',
                title: 'Water Flow',
                difficulty: 'hard',
                type: 'Physics Reasoning',
                description: 'Which container will fill up first when water is poured from the top?',
                containerSystem: {
                    containers: [
                        { id: 'A', capacity: 100, connections: [{ to: 'B', level: 80 }] },
                        { id: 'B', capacity: 50, connections: [{ to: 'C', level: 40 }] },
                        { id: 'C', capacity: 75, connections: [] },
                        { id: 'D', capacity: 60, connections: [{ to: 'C', level: 50 }] }
                    ],
                    waterInput: { target: 'A', rate: 10 }
                },
                options: [
                    { container: 'B' },
                    { container: 'C' },
                    { container: 'A' },
                    { container: 'D' }
                ],
                answer: 0,
                explanation: 'Water flows from A to B when A reaches level 80. B fills faster due to smaller capacity.',
                hints: [
                    'Follow the path of water flow',
                    'Consider the capacity of each container',
                    'Water flows when it reaches connection levels'
                ],
                visualType: 'fluidSystem',
                category: 'physics_reasoning'
            },

            // Advanced Spatial Logic (Hard - 16-20)
            {
                id: 'sr_016',
                title: 'Topological Equivalence',
                difficulty: 'hard',
                type: 'Topology',
                description: 'Which shape is topologically equivalent to a coffee cup?',
                options: [
                    { type: 'donut', description: 'Torus (donut shape)' },
                    { type: 'sphere', description: 'Perfect sphere' },
                    { type: 'cube', description: 'Six-sided cube' },
                    { type: 'cylinder', description: 'Circular cylinder' }
                ],
                answer: 0,
                explanation: 'Both a coffee cup and a donut have exactly one hole, making them topologically equivalent',
                hints: [
                    'Think about the number of holes in each shape',
                    'Topologically equivalent shapes can be deformed into each other',
                    'A coffee cup handle creates one hole, like a donut'
                ],
                visualType: 'topology',
                category: 'topology'
            },

            {
                id: 'sr_017',
                title: 'Perspective Drawing',
                difficulty: 'hard',
                type: 'Perspective',
                description: 'From which viewpoint was this 2D drawing made of the 3D scene?',
                scene3D: {
                    objects: [
                        { type: 'cube', position: { x: 0, y: 0, z: 0 } },
                        { type: 'sphere', position: { x: 2, y: 0, z: 0 } },
                        { type: 'cylinder', position: { x: 1, y: 0, z: -1 } }
                    ]
                },
                drawing2D: {
                    shapes: ['square', 'circle', 'rectangle'],
                    positions: ['left', 'right', 'behind']
                },
                options: [
                    { viewpoint: 'front', angle: 0 },
                    { viewpoint: 'side', angle: 90 },
                    { viewpoint: 'top', angle: 270 },
                    { viewpoint: 'diagonal', angle: 45 }
                ],
                answer: 0,
                explanation: 'From the front view, the cube appears as a square, sphere as circle, cylinder as rectangle',
                hints: [
                    'Consider how each 3D object appears from different angles',
                    'A cube looks like a square from the front',
                    'A sphere always looks like a circle from any angle'
                ],
                visualType: 'perspective',
                category: 'perspective'
            },

            {
                id: 'sr_018',
                title: 'Spatial Memory',
                difficulty: 'hard',
                type: 'Spatial Memory',
                description: 'After the objects are rearranged, where is the red cube?',
                initialState: {
                    objects: [
                        { type: 'red-cube', position: { x: 0, y: 0 } },
                        { type: 'blue-sphere', position: { x: 1, y: 0 } },
                        { type: 'green-cylinder', position: { x: 0, y: 1 } }
                    ]
                },
                transformations: [
                    { type: 'rotate-all', angle: 90, center: { x: 0.5, y: 0.5 } },
                    { type: 'move', object: 'red-cube', direction: 'up', distance: 1 }
                ],
                options: [
                    { position: { x: 1, y: 2 } },
                    { position: { x: 0, y: 1 } },
                    { position: { x: 2, y: 1 } },
                    { position: { x: 1, y: 0 } }
                ],
                answer: 0,
                explanation: 'After rotation and movement, the red cube ends up at position (1, 2)',
                hints: [
                    'Track the red cube through each transformation',
                    'First, all objects rotate 90° around the center',
                    'Then the red cube moves up by 1 unit'
                ],
                visualType: 'spatialMemory',
                category: 'spatial_memory'
            },

            {
                id: 'sr_019',
                title: 'Symmetry Analysis',
                difficulty: 'hard',
                type: 'Symmetry',
                description: 'How many lines of symmetry does this complex shape have?',
                shape: {
                    type: 'complex-polygon',
                    vertices: 8,
                    pattern: 'alternating-star',
                    regularity: 'perfect'
                },
                options: [
                    { count: 8 },
                    { count: 4 },
                    { count: 2 },
                    { count: 16 }
                ],
                answer: 0,
                explanation: 'A regular 8-pointed star has 8 lines of symmetry - 4 through vertices and 4 through edge midpoints',
                hints: [
                    'Count lines that divide the shape into identical halves',
                    'Consider both vertex-to-vertex and edge-to-edge lines',
                    'Regular polygons have as many symmetry lines as sides'
                ],
                visualType: 'symmetryAnalysis',
                category: 'symmetry'
            },

            {
                id: 'sr_020',
                title: 'Dimensional Transition',
                difficulty: 'hard',
                type: 'Dimensional Analysis',
                description: 'If a 2D square moves through 3D space, what 4D shape does it create?',
                movement: {
                    shape: '2D-square',
                    path: '3D-linear',
                    distance: 'equal-to-side-length'
                },
                options: [
                    { type: '4D-hypercube', description: 'Tesseract (4D cube)' },
                    { type: '3D-cube', description: 'Regular 3D cube' },
                    { type: '4D-sphere', description: '4D hypersphere' },
                    { type: '3D-cylinder', description: '3D cylinder' }
                ],
                answer: 0,
                explanation: 'A 2D square moving through 3D space traces out a 3D cube, and this creates a 4D hypercube',
                hints: [
                    'Think about how moving shapes create higher dimensions',
                    'A line moving creates a square, a square moving creates a cube',
                    'Following this pattern, a cube moving creates a hypercube'
                ],
                visualType: 'dimensionalTransition',
                category: 'dimensional_analysis'
            },

            // Expert Level Spatial Reasoning (Hard - 21-25)
            {
                id: 'sr_021',
                title: 'Origami Fold Sequence',
                difficulty: 'hard',
                type: 'Complex Folding',
                description: 'Following this origami sequence, what is the final shape?',
                foldSequence: [
                    { step: 1, action: 'fold-diagonal', result: 'triangle' },
                    { step: 2, action: 'fold-tip-to-base', result: 'smaller-triangle' },
                    { step: 3, action: 'fold-sides-inward', result: 'diamond-shape' },
                    { step: 4, action: 'pull-corners-out', result: '?' }
                ],
                options: [
                    { shape: 'bird-base', description: 'Origami bird base' },
                    { shape: 'flower', description: 'Four-petal flower' },
                    { shape: 'boat', description: 'Paper boat shape' },
                    { shape: 'square', description: 'Back to square' }
                ],
                answer: 0,
                explanation: 'This sequence creates the classic origami bird base - a fundamental form in origami',
                hints: [
                    'Follow each fold step carefully',
                    'The diamond shape with pulled corners forms a bird-like base',
                    'This is a common sequence in origami for creating bird shapes'
                ],
                visualType: 'origamiFolding',
                category: 'complex_folding'
            },

            {
                id: 'sr_022',
                title: 'Non-Euclidean Geometry',
                difficulty: 'hard',
                type: 'Non-Euclidean',
                description: 'On a sphere surface, what is the sum of angles in a triangle?',
                context: {
                    surface: 'sphere',
                    triangleType: 'spherical',
                    example: 'triangle-on-globe'
                },
                options: [
                    { value: 'greater than 180°', explanation: 'More than 180 degrees' },
                    { value: 'exactly 180°', explanation: 'Exactly 180 degrees' },
                    { value: 'less than 180°', explanation: 'Less than 180 degrees' },
                    { value: 'depends on size', explanation: 'Varies with triangle size' }
                ],
                answer: 0,
                explanation: 'On a sphere (positive curvature), triangle angles sum to more than 180°',
                hints: [
                    'Think about triangles drawn on a globe',
                    'Curved surfaces behave differently than flat surfaces',
                    'Positive curvature makes angle sums larger'
                ],
                visualType: 'nonEuclidean',
                category: 'non_euclidean'
            },

            {
                id: 'sr_023',
                title: 'Hyperdimensional Rotation',
                difficulty: 'hard',
                type: 'Higher Dimensions',
                description: 'A 4D hypercube rotates in 4D space. How many 3D faces does it have?',
                object: {
                    type: '4D-hypercube',
                    dimension: 4,
                    structure: 'tesseract'
                },
                options: [
                    { count: 8, description: 'Eight 3D cubic faces' },
                    { count: 6, description: 'Six 3D cubic faces' },
                    { count: 12, description: 'Twelve 3D cubic faces' },
                    { count: 16, description: 'Sixteen 3D cubic faces' }
                ],
                answer: 0,
                explanation: 'A 4D hypercube (tesseract) has 8 cubic 3D faces, just as a 3D cube has 6 square 2D faces',
                hints: [
                    'Think about the pattern: 2D square has 4 edges, 3D cube has 6 faces',
                    'Each dimension doubles the number of lower-dimensional boundaries',
                    'A tesseract has 8 cubic faces'
                ],
                visualType: 'hyperdimensional',
                category: 'higher_dimensions'
            },

            {
                id: 'sr_024',
                title: 'Spatial Paradox',
                difficulty: 'hard',
                type: 'Spatial Paradox',
                description: 'Klein bottle: how many surfaces does this object have?',
                object: {
                    type: 'klein-bottle',
                    property: 'non-orientable',
                    description: 'bottle that connects inside to outside'
                },
                options: [
                    { count: 1, description: 'One continuous surface' },
                    { count: 2, description: 'Inside and outside surfaces' },
                    { count: 0, description: 'No distinct surfaces' },
                    { count: 'infinite', description: 'Infinitely many surfaces' }
                ],
                answer: 0,
                explanation: 'A Klein bottle has only one surface - the inside connects to the outside',
                hints: [
                    'This is a special mathematical object',
                    'The inside and outside are actually the same surface',
                    'It has no distinct "inside" or "outside"'
                ],
                visualType: 'spatialParadox',
                category: 'spatial_paradox'
            },

            {
                id: 'sr_025',
                title: 'Spatial Reasoning Synthesis',
                difficulty: 'hard',
                type: 'Synthesis',
                description: 'Combine rotation, reflection, and projection to solve this multi-step spatial problem',
                problem: {
                    object: '3D-L-shape',
                    operations: [
                        { type: 'rotate', axis: 'x', angle: 90 },
                        { type: 'reflect', plane: 'yz' },
                        { type: 'project', direction: 'z', target: 'xy-plane' }
                    ]
                },
                options: [
                    { result: 'L-shape-rotated-reflected-projected' },
                    { result: 'original-L-shape' },
                    { result: 'mirrored-L-shape' },
                    { result: 'impossible-result' }
                ],
                answer: 0,
                explanation: 'Sequential application of rotation, reflection, and projection transforms the L-shape in a specific way',
                hints: [
                    'Apply each operation step by step',
                    'First rotate around x-axis, then reflect across yz-plane',
                    'Finally project onto xy-plane to get 2D result'
                ],
                visualType: 'multiStepSpatial',
                category: 'synthesis'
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

        if (typeof puzzle.answer === 'object' && puzzle.answer.hasOwnProperty('value')) {
            return userAnswer.toString().toLowerCase() === puzzle.answer.value.toLowerCase();
        }

        // String or other comparison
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

        // Render based on visual type
        switch (puzzle.visualType) {
            case 'rotation2D':
                this.renderRotation2D(puzzle, container);
                break;
            case 'reflection':
                this.renderReflection(puzzle, container);
                break;
            case 'block3D':
                this.renderBlock3D(puzzle, container);
                break;
            case 'completion':
                this.renderCompletion(puzzle, container);
                break;
            case 'folding':
                this.renderFolding(puzzle, container);
                break;
            case 'netFolding':
                this.renderNetFolding(puzzle, container);
                break;
            case 'paperPunching':
                this.renderPaperPunching(puzzle, container);
                break;
            case 'shadowProjection':
                this.renderShadowProjection(puzzle, container);
                break;
            case 'crossSection':
                this.renderCrossSection(puzzle, container);
                break;
            default:
                this.renderDefault(puzzle, container);
        }

        // Add answer input
        this.renderAnswerInput(puzzle, container);
    }

    renderRotation2D(puzzle, container) {
        const spatialContainer = Utils.dom.create('div', { className: 'spatial-container' });

        // Original shape
        const originalSection = Utils.dom.create('div', { className: 'shape-section' });
        const originalTitle = Utils.dom.create('h4', {}, ['Original:']);
        const originalShape = this.createShape(puzzle.originalShape);

        originalSection.appendChild(originalTitle);
        originalSection.appendChild(originalShape);

        // Options
        const optionsSection = Utils.dom.create('div', { className: 'options-section' });
        const optionsTitle = Utils.dom.create('h4', {}, ['Options:']);
        optionsSection.appendChild(optionsTitle);

        const optionsGrid = Utils.dom.create('div', { className: 'options-grid' });

        puzzle.options.forEach((option, index) => {
            const optionElement = Utils.dom.create('div', {
                className: 'option-item',
                'data-option': index,
                tabindex: '0',
                role: 'button',
                'aria-label': `Option ${index + 1}`
            });

            const shape = this.createShape(option);
            const label = Utils.dom.create('div', { className: 'option-label' }, [`${String.fromCharCode(65 + index)}`]);

            optionElement.appendChild(shape);
            optionElement.appendChild(label);

            // Click handler
            Utils.dom.on(optionElement, 'click', () => {
                this.selectOption(index, optionsGrid);
            });

            optionsGrid.appendChild(optionElement);
        });

        optionsSection.appendChild(optionsGrid);

        spatialContainer.appendChild(originalSection);
        spatialContainer.appendChild(optionsSection);
        container.appendChild(spatialContainer);
    }

    renderDefault(puzzle, container) {
        const info = Utils.dom.create('div', {
            className: 'puzzle-info-text'
        }, ['Use your spatial reasoning skills to solve this puzzle.']);

        container.appendChild(info);

        // If it's a multiple choice with options
        if (puzzle.options) {
            this.renderMultipleChoice(puzzle, container);
        }
    }

    renderMultipleChoice(puzzle, container) {
        const optionsContainer = Utils.dom.create('div', { className: 'multiple-choice' });

        puzzle.options.forEach((option, index) => {
            const optionElement = Utils.dom.create('div', {
                className: 'choice-option',
                'data-option': index,
                tabindex: '0',
                role: 'radio',
                'aria-label': `Option ${index + 1}: ${option.description || option}`
            });

            const radio = Utils.dom.create('div', { className: 'choice-radio' });
            const text = Utils.dom.create('div', { className: 'choice-text' }, [
                `${String.fromCharCode(65 + index)}. ${option.description || option.toString()}`
            ]);

            optionElement.appendChild(radio);
            optionElement.appendChild(text);

            // Click and keyboard handlers
            Utils.dom.on(optionElement, 'click', () => {
                this.selectMultipleChoiceOption(index, optionsContainer);
            });

            Utils.dom.on(optionElement, 'keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.selectMultipleChoiceOption(index, optionsContainer);
                }
            });

            optionsContainer.appendChild(optionElement);
        });

        container.appendChild(optionsContainer);
    }

    createShape(shapeData) {
        const shape = Utils.dom.create('div', {
            className: `shape ${shapeData.type}`,
            style: `background-color: ${shapeData.color || 'blue'}`,
            'aria-label': `${shapeData.color || 'blue'} ${shapeData.type}`
        });

        // Add orientation class if present
        if (shapeData.orientation) {
            shape.classList.add(shapeData.orientation);
        }

        // Add specific styling based on shape type
        this.styleShape(shape, shapeData);

        return shape;
    }

    styleShape(element, shapeData) {
        const baseSize = 60;

        switch (shapeData.type) {
            case 'L':
                element.style.width = `${baseSize}px`;
                element.style.height = `${baseSize}px`;
                element.style.position = 'relative';
                element.style.clipPath = this.getLClipPath(shapeData.orientation);
                break;

            case 'arrow':
                element.style.width = `${baseSize}px`;
                element.style.height = `${baseSize}px`;
                element.style.clipPath = this.getArrowClipPath(shapeData.direction);
                break;

            case 'triangle':
                element.style.width = `${baseSize}px`;
                element.style.height = `${baseSize}px`;
                element.style.clipPath = this.getTriangleClipPath(shapeData.orientation);
                break;

            case 'circle':
                element.style.width = `${baseSize}px`;
                element.style.height = `${baseSize}px`;
                element.style.borderRadius = '50%';
                break;

            case 'square':
                element.style.width = `${baseSize}px`;
                element.style.height = `${baseSize}px`;
                break;

            default:
                element.style.width = `${baseSize}px`;
                element.style.height = `${baseSize}px`;
        }
    }

    getLClipPath(orientation) {
        const paths = {
            'up-right': 'polygon(0% 0%, 40% 0%, 40% 60%, 100% 60%, 100% 100%, 0% 100%)',
            'down-right': 'polygon(0% 0%, 100% 0%, 100% 40%, 40% 40%, 40% 100%, 0% 100%)',
            'down-left': 'polygon(0% 0%, 100% 0%, 100% 100%, 60% 100%, 60% 40%, 0% 40%)',
            'up-left': 'polygon(0% 60%, 60% 60%, 60% 0%, 100% 0%, 100% 100%, 0% 100%)'
        };
        return paths[orientation] || paths['up-right'];
    }

    getArrowClipPath(direction) {
        const paths = {
            'right': 'polygon(0% 40%, 60% 40%, 60% 20%, 100% 50%, 60% 80%, 60% 60%, 0% 60%)',
            'left': 'polygon(40% 40%, 100% 40%, 100% 60%, 40% 60%, 40% 80%, 0% 50%, 40% 20%)',
            'up': 'polygon(40% 0%, 60% 0%, 80% 40%, 60% 40%, 60% 100%, 40% 100%, 40% 40%, 20% 40%)',
            'down': 'polygon(40% 0%, 60% 0%, 60% 60%, 80% 60%, 50% 100%, 20% 60%, 40% 60%)'
        };
        return paths[direction] || paths['right'];
    }

    getTriangleClipPath(orientation) {
        const paths = {
            'up': 'polygon(50% 0%, 0% 100%, 100% 100%)',
            'down': 'polygon(0% 0%, 100% 0%, 50% 100%)',
            'left': 'polygon(0% 50%, 100% 0%, 100% 100%)',
            'right': 'polygon(0% 0%, 100% 50%, 0% 100%)'
        };
        return paths[orientation] || paths['right'];
    }

    selectOption(index, container) {
        // Remove previous selections
        const options = container.querySelectorAll('.option-item');
        options.forEach(option => option.classList.remove('selected'));

        // Select current option
        const selectedOption = container.querySelector(`[data-option="${index}"]`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
            selectedOption.setAttribute('aria-selected', 'true');
        }

        // Store selected answer
        this.selectedAnswer = index;

        // Enable submit button
        const submitBtn = Utils.dom.find('#submit-answer');
        if (submitBtn) {
            submitBtn.disabled = false;
        }
    }

    selectMultipleChoiceOption(index, container) {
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

        // For puzzles with options, we handle selection in the render methods
        if (puzzle.options) {
            // Answer is selected through options, no additional input needed
            return;
        }

        // For other puzzles, create appropriate input
        let input;
        if (typeof puzzle.answer === 'number') {
            input = Utils.dom.create('input', {
                type: 'number',
                id: 'spatial-answer',
                placeholder: 'Enter your answer',
                'aria-label': 'Enter your numerical answer'
            });
        } else {
            input = Utils.dom.create('input', {
                type: 'text',
                id: 'spatial-answer',
                placeholder: 'Enter your answer',
                'aria-label': 'Enter your answer'
            });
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

    // Get user's answer
    getUserAnswer() {
        if (this.selectedAnswer !== undefined) {
            return this.selectedAnswer;
        }

        const input = Utils.dom.find('#spatial-answer');
        if (input) {
            return input.value.trim();
        }

        return null;
    }

    // Educational content
    getSpatialConcepts() {
        return {
            mental_rotation: {
                name: 'Mental Rotation',
                description: 'The ability to rotate objects in your mind',
                skills: ['Visualizing 2D and 3D rotations', 'Understanding orientation changes', 'Spatial transformation']
            },
            reflection: {
                name: 'Reflection and Mirroring',
                description: 'Understanding how objects appear when flipped or mirrored',
                skills: ['Mirror symmetry', 'Reflection across axes', 'Left-right orientation']
            },
            projection: {
                name: 'Spatial Projection',
                description: 'Understanding how 3D objects appear from different viewpoints',
                skills: ['2D representations of 3D objects', 'Multiple perspectives', 'Shadow casting']
            },
            cross_section: {
                name: 'Cross-Sectional Analysis',
                description: 'Visualizing slices through 3D objects',
                skills: ['Internal structure', 'Geometric properties', 'Dimensional relationships']
            }
        };
    }
}

// Create global instance
window.SpatialReasoningPuzzles = new SpatialReasoningPuzzles();