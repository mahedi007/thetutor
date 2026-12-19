/* Syllabus + coursebook map
   - Mathematics: Cambridge IGCSE Mathematics 0580, EXTENDED tier (all Core + Extended content).
     Exam in 2028 uses the 0580 syllabus for 2028, 2029 and 2030 (same papers; Cambridge reports no significant
     changes affecting teaching). Topic numbering below follows the 0580 Extended subject content (E1.1 … E9.7).
   - Computer Science: Cambridge IGCSE Computer Science 0478 syllabus for 2026, 2027 and 2028
     (same content as O Level 2210).
   Learning outcomes are condensed; check the full wording in the official syllabus PDF. */
window.SYLLABUS = {
  maths: {
    code: '0580', name: 'IGCSE Mathematics (Extended)', short: 'Maths', color: '#2563eb', icon: '∑',
    version: 'IGCSE 0580 Extended — exams in 2028 (syllabus for 2028–2030)',
    pdf: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-mathematics-0580/',
    papers: [
      'Paper 2 Non-calculator (Extended) — 2 h, 100 marks, 50%.',
      'Paper 4 Calculator (Extended) — 2 h, 100 marks, 50%. Scientific calculator.',
      'Grades A*–E. A formula list is printed on page 2 of each paper (areas/volumes of solids, quadratic formula, sine rule, cosine rule, ½ab sin C). Not all formulas are given: Pythagoras, SOH CAH TOA, speed, percentages, trapezium and parallelogram areas must be learnt.',
      'Accuracy: 3 significant figures, angles to 1 decimal place; don\'t round until the final answer; π from the calculator or 3.142.'
    ],
    book: {
      title: 'Cambridge IGCSE™ Mathematics Core and Extended Coursebook, 3rd edition (Morrison & Hamshaw)',
      note: 'Chapter→syllabus links are based on chapter titles. If a sub-topic sits in a different chapter in your copy, tell me and I will move it.',
      chapters: [
        [1, 'Review of number concepts', ['m1.1', 'm1.3', 'm1.5', 'm1.6', 'm1.9'], 'ch01'],
        [2, 'Making sense of algebra', ['m2.1', 'm2.2', 'm1.7', 'm2.4'], 'ch02'],
        [3, 'Lines, angles and shapes', ['m4.1', 'm4.6', 'm4.2'], 'ch03'],
        [4, 'Collecting, organising and displaying data', ['m9.1', 'm9.2', 'm9.4'], 'ch04'],
        [5, 'Fractions, percentages and standard form', ['m1.4', 'm1.13', 'm1.8', 'm1.14'], 'ch05'],
        [6, 'Equations, factors and formulae', ['m2.5', 'm2.2'], 'ch06'],
        [7, 'Perimeter, area and volume', ['m5.2', 'm5.3', 'm5.4', 'm5.5'], 'ch07'],
        [8, 'Introduction to probability', ['m8.1', 'm8.2'], 'ch08'],
        [9, 'Sequences, surds and sets', ['m2.7', 'm1.1', 'm1.18', 'm1.2'], 'ch09'],
        [10, 'Straight lines and quadratic equations', ['m3.1', 'm3.2', 'm3.3', 'm3.4', 'm3.5', 'm3.6', 'm3.7', 'm2.2', 'm2.5'], 'ch10'],
        [11, "Pythagoras' theorem and similar shapes", ['m6.1', 'm4.4'], 'ch11'],
        [12, 'Averages and measures of spread', ['m9.3'], 'ch12'],
        [13, 'Understanding measurement', ['m5.1', 'm1.15', 'm1.10', 'm1.16'], 'ch13'],
        [14, 'Further solving of equations and inequalities', ['m2.5', 'm2.6', 'm2.3'], 'ch14'],
        [15, 'Scale drawings, bearings and trigonometry', ['m4.3', 'm6.2', 'm6.3', 'm6.4', 'm6.5', 'm6.6'], 'ch15'],
        [16, 'Scatter diagrams and correlation', ['m9.5'], 'ch16'],
        [17, 'Managing money', ['m1.13', 'm1.16', 'm1.17'], 'ch17'],
        [18, 'Curved graphs', ['m2.10', 'm2.11', 'm2.12'], 'ch18'],
        [19, 'Symmetry', ['m4.5', 'm4.7', 'm4.8'], 'ch19'],
        [20, 'Histograms and cumulative frequency diagrams', ['m9.6', 'm9.7'], 'ch20'],
        [21, 'Ratio, rate and proportion', ['m1.11', 'm1.12', 'm2.8', 'm2.9'], 'ch21'],
        [22, 'More equations, formulae and functions', ['m2.13', 'm2.5'], 'ch22'],
        [23, 'Transformations and vectors', ['m7.1', 'm7.2', 'm7.3', 'm7.4'], 'ch23'],
        [24, 'Probability using tree diagrams and Venn diagrams', ['m8.3', 'm8.4'], 'ch24']
      ]
    },
    units: [
      { n: 1, title: 'Number', topics: [
        ['m1.1', 'Types of number', 'Natural numbers, integers, primes, squares, cubes, common factors and multiples, rational and irrational numbers, reciprocals; numbers in words; prime factors; HCF and LCM.'],
        ['m1.2', 'Sets', 'Set language, notation and Venn diagrams (two or three sets): ∈, ∉, ∅, ⊆, ⊈, ∪, ∩, complement, n(A), universal set.'],
        ['m1.3', 'Powers and roots', 'Squares, square roots, cubes, cube roots and other powers and roots.'],
        ['m1.4', 'Fractions, decimals and percentages', 'Equivalent fractions, decimals and percentages; convert between them, including recurring decimals.'],
        ['m1.5', 'Ordering', 'Order quantities by magnitude; use =, ≠, >, <, ≥, ≤.'],
        ['m1.6', 'The four operations', 'Four operations with integers, fractions and decimals, negatives, mixed numbers; correct order of operations and brackets.'],
        ['m1.7', 'Indices I', 'Positive, zero, negative and fractional indices; rules of indices.'],
        ['m1.8', 'Standard form', 'Convert into and out of standard form; calculate with standard form.'],
        ['m1.9', 'Estimation', 'Round to decimal places and significant figures; estimate calculations; round answers sensibly in context.'],
        ['m1.10', 'Limits of accuracy', 'Upper and lower bounds of rounded values and of results of calculations.'],
        ['m1.11', 'Ratio and proportion', 'Use ratio and proportion; divide a quantity in a given ratio.'],
        ['m1.12', 'Rates', 'Common measures of rate; average speed; other rates (formula given).'],
        ['m1.13', 'Percentages', 'Percentage of a quantity, % change, reverse %, simple and compound interest (formulas not given).'],
        ['m1.14', 'Using a calculator', 'Use a calculator efficiently; enter values correctly and interpret the display (calculator paper only).'],
        ['m1.15', 'Time', 'Time calculations, 12- and 24-hour clocks, timetables, time zones.'],
        ['m1.16', 'Money', 'Calculations with money; currency conversion.'],
        ['m1.17', 'Exponential growth and decay', 'Use exponential growth and decay, e.g. depreciation, population change.'],
        ['m1.18', 'Surds', 'Understand and use surds, including simplifying expressions; rationalise the denominator.']
      ]},
      { n: 2, title: 'Algebra and graphs', topics: [
        ['m2.1', 'Introduction to algebra', 'Use letters for numbers; substitute into expressions and formulas.'],
        ['m2.2', 'Algebraic manipulation', 'Simplify, expand (including several brackets), factorise fully (common factor, grouping, difference of two squares, quadratics), complete the square.'],
        ['m2.3', 'Algebraic fractions', 'Manipulate and simplify algebraic fractions.'],
        ['m2.4', 'Indices II', 'Understand and use indices with algebra; solve equations involving indices.'],
        ['m2.5', 'Equations', 'Construct and solve linear, simultaneous (linear and one non-linear), quadratic and fractional equations; change the subject.'],
        ['m2.6', 'Inequalities', 'Represent and solve linear inequalities; regions on a graph (shade the unwanted region).'],
        ['m2.7', 'Sequences', 'Continue sequences; term-to-term rules; nth term of linear, quadratic, cubic, exponential sequences and simple combinations; subscript notation Tn.'],
        ['m2.8', 'Proportion', 'Direct and inverse proportion (including powers and roots).'],
        ['m2.9', 'Graphs in practical situations', 'Travel and conversion graphs; distance–time and speed–time graphs; area under a speed–time graph.'],
        ['m2.10', 'Graphs of functions', 'Tables and graphs of linear, quadratic, cubic, reciprocal, exponential and simple sums of these; solve equations graphically; gradient by tangent.'],
        ['m2.11', 'Sketching curves', 'Recognise and sketch linear, quadratic, cubic, reciprocal and exponential graphs; key features.'],
        ['m2.12', 'Differentiation', 'Estimate gradients by tangents; differentiate axⁿ (sums of up to three terms); gradients and stationary points; distinguish maxima and minima (no inflection points).'],
        ['m2.13', 'Functions', 'Domain, range and function notation (including mapping diagrams); inverse functions; composite functions gf(x) = g(f(x)). Domains and ranges of composite functions not required.']
      ]},
      { n: 3, title: 'Coordinate geometry', topics: [
        ['m3.1', 'Coordinates', 'Use and interpret Cartesian coordinates in two dimensions.'],
        ['m3.2', 'Drawing linear graphs', 'Draw straight-line graphs from their equations.'],
        ['m3.3', 'Gradient of linear graphs', 'Gradient from a graph and from two points.'],
        ['m3.4', 'Length and midpoint', 'Length and midpoint of a line segment from coordinates.'],
        ['m3.5', 'Equations of linear graphs', 'Interpret and find equations of straight lines: y = mx + c, ax + by = c, x = k.'],
        ['m3.6', 'Parallel lines', 'Find the gradient and equation of a line parallel to a given line.'],
        ['m3.7', 'Perpendicular lines', 'Gradient and equation of a perpendicular line, including perpendicular bisectors.']
      ]},
      { n: 4, title: 'Geometry', topics: [
        ['m4.1', 'Geometrical terms', 'Vocabulary of points, lines, angles, triangles, quadrilaterals, polygons, solids, circles; similar and congruent.'],
        ['m4.2', 'Geometrical constructions', 'Measure and draw lines and angles; construct a triangle from three sides with ruler and compasses; nets.'],
        ['m4.3', 'Scale drawings', 'Draw and interpret scale drawings; three-figure bearings.'],
        ['m4.4', 'Similarity', 'Similar shapes; length, area and volume scale factors.'],
        ['m4.5', 'Symmetry', 'Line and rotational symmetry in 2D; symmetry of 3D solids.'],
        ['m4.6', 'Angles', 'Angle facts at a point, on a line, in triangles, quadrilaterals, polygons and with parallel lines — with reasons.'],
        ['m4.7', 'Circle theorems I', 'Angle in a semicircle, tangent and radius, angle at the centre, same segment, cyclic quadrilateral, alternate segment.'],
        ['m4.8', 'Circle theorems II', 'Symmetry properties: equal chords, perpendicular bisector of a chord, tangents from an external point.']
      ]},
      { n: 5, title: 'Mensuration', topics: [
        ['m5.1', 'Units of measure', 'Metric units of mass, length, area, volume and capacity; conversions.'],
        ['m5.2', 'Area and perimeter', 'Rectangle, triangle, parallelogram, trapezium (only the triangle formula is given).'],
        ['m5.3', 'Circles, arcs and sectors', 'Circumference and area; arc length and sector area as fractions of a circle.'],
        ['m5.4', 'Surface area and volume', 'Cuboid, prism, cylinder, sphere, pyramid, cone (formulas on the formula list).'],
        ['m5.5', 'Compound shapes and parts of shapes', 'Compound 2D and 3D shapes; parts of shapes such as a frustum.']
      ]},
      { n: 6, title: 'Trigonometry', topics: [
        ['m6.1', "Pythagoras' theorem", 'Know and use Pythagoras\' theorem (not given).'],
        ['m6.2', 'Right-angled triangles', 'sin, cos, tan; angles of elevation and depression; bearings problems.'],
        ['m6.3', 'Exact trigonometric values', 'Exact values of sin x and cos x for 0°, 30°, 45°, 60°, 90°, and tan x for 0°, 30°, 45°, 60°.'],
        ['m6.4', 'Trigonometric functions', 'Graphs and properties of y = sin x, y = cos x, y = tan x for 0° ≤ x ≤ 360°; solve simple trig equations in that interval.'],
        ['m6.5', 'Non-right-angled triangles', 'Sine rule, cosine rule, area = ½ab sin C (all given); ambiguous case; obtuse angles.'],
        ['m6.6', "Pythagoras' theorem and trigonometry in 3D", '3D problems, including the angle between a line and a plane.']
      ]},
      { n: 7, title: 'Transformations and vectors', topics: [
        ['m7.1', 'Transformations', 'Reflection, rotation, enlargement (positive, fractional, negative scale factors), translation; describe fully.'],
        ['m7.2', 'Vectors in two dimensions', 'Vector notation; add, subtract, multiply by a scalar.'],
        ['m7.3', 'Magnitude of a vector', 'Magnitude of a column vector.'],
        ['m7.4', 'Vector geometry', 'Position vectors; express vectors in terms of others; parallel and collinear; ratio problems.']
      ]},
      { n: 8, title: 'Probability', topics: [
        ['m8.1', 'Introduction to probability', 'Probability scale; single events; P(not A) = 1 − P(A).'],
        ['m8.2', 'Relative and expected frequencies', 'Relative frequency as an estimate; expected frequency; fair and biased.'],
        ['m8.3', 'Probability of combined events', 'Sample spaces, Venn and tree diagrams; with and without replacement.'],
        ['m8.4', 'Conditional probability', 'Calculate conditional probability using Venn diagrams, tree diagrams and tables (P(A|B) notation and formulas not required).']
      ]},
      { n: 9, title: 'Statistics', topics: [
        ['m9.1', 'Classifying statistical data', 'Classify and tabulate data; tally tables, two-way tables.'],
        ['m9.2', 'Interpreting statistical data', 'Read, interpret and compare data; conclusions and their limitations.'],
        ['m9.3', 'Averages and measures of spread', 'Mean, median, mode, range, quartiles, interquartile range; estimated mean of grouped data; modal class.'],
        ['m9.4', 'Statistical charts and diagrams', 'Bar charts, pie charts, pictograms, stem-and-leaf diagrams, frequency distributions.'],
        ['m9.5', 'Scatter diagrams', 'Correlation; line of best fit by eye; interpret.'],
        ['m9.6', 'Cumulative frequency diagrams', 'Draw and interpret; median, quartiles, percentiles, IQR.'],
        ['m9.7', 'Histograms', 'Draw and interpret histograms with unequal class widths; frequency density.']
      ]}
    ]
  },

  addmaths: {
    code: '4037', name: 'O Level Additional Mathematics', short: 'Add Maths', color: '#7c3aed', icon: '∫',
    version: 'O Level 4037 — syllabus for 2025, 2026 and 2027 (check for the 2028 update before the exam year)',
    pdf: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-o-level-mathematics-additional-4037/',
    papers: [
      'Paper 1 — 2 hours, 80 marks, 50%. No calculator.',
      'Paper 2 — 2 hours, 80 marks, 50%. Scientific calculator required.',
      'Both papers: structured and unstructured questions on all 14 topics. A List of formulas is given (it includes the quadratic formula).',
      'Knowledge of O Level / IGCSE Mathematics is assumed.'
    ],
    book: {
      title: 'Cambridge IGCSE and O Level Additional Mathematics Coursebook — Sue Pemberton, 3rd edition (Cambridge University Press)',
      note: 'Chapters 1–5 follow the book exactly. Chapters 6 onwards follow the syllabus order and will be matched to the book when its contents page (second part) is shared.',
      chapters: [
        [0, 'Before you start: surds and indices (revision)', [], 'ch00'],
        [1, 'Functions', ['a1.1','a1.2','a1.3','a1.4','a1.5','a1.6'], 'ch01'],
        [2, 'Simultaneous equations and quadratics', ['a2.1','a2.2','a2.3','a2.4','a5'], 'ch02'],
        [3, 'Factors and polynomials', ['a3'], 'ch03'],
        [4, 'Equations, inequalities and graphs', ['a4'], 'ch04'],
        [5, 'Logarithmic and exponential functions', ['a6'], 'ch05'],
        [6, 'Straight-line graphs (provisional)', ['a7']],
        [7, 'Coordinate geometry of the circle (provisional)', ['a8']],
        [8, 'Circular measure (provisional)', ['a9']],
        [9, 'Trigonometry (provisional)', ['a10']],
        [10, 'Permutations and combinations (provisional)', ['a11']],
        [11, 'Series (provisional)', ['a12']],
        [12, 'Vectors in two dimensions (provisional)', ['a13']],
        [13, 'Calculus (provisional)', ['a14']]
      ]
    },
    units: [
      { n: 1, title: 'Functions', topics: [
        ['a1.1', 'Function language', 'Function, domain, range (image set), one-one and many-one functions; explain why a relation is a function.'],
        ['a1.2', 'Domain and range', 'Find domains and ranges, including of inverse and composite functions; restrict a domain so f⁻¹ or gf exists.'],
        ['a1.3', 'Composite functions', 'Notation fg(x), f²(x); order matters.'],
        ['a1.4', 'Inverse functions', 'Explain why a function has no inverse; find f⁻¹ of a one-one function; graphs of f and f⁻¹ reflect in y = x.'],
        ['a1.5', 'Modulus functions', 'Relationship between y = |f(x)| and y = f(x) for linear, quadratic, cubic and trigonometric f.'],
        ['a1.6', 'Function notation with e and lg', 'Use notation such as f(x) = 2eˣ and f: x ↦ lg x, x > 0.']
      ]},
      { n: 2, title: 'Quadratic functions', topics: [
        ['a2.1', 'Maximum and minimum', 'Completing the square (or differentiation) to find the max/min point; sketch; range for a given domain.'],
        ['a2.2', 'The discriminant', 'Conditions for two real, equal or no real roots; line meets, touches or misses a curve.'],
        ['a2.3', 'Solving quadratic equations', 'Factorising, the quadratic formula, completing the square.'],
        ['a2.4', 'Quadratic inequalities', 'Solution sets found graphically or algebraically, in correct form.']
      ]},
      ...[[3,'Factors of polynomials','Factor and remainder theorems; factorising and solving cubics.'],[4,'Equations, inequalities and graphs','Modulus equations and inequalities; sketching cubics and their modulus graphs.'],[5,'Simultaneous equations','One linear and one non-linear equation.'],[6,'Logarithmic and exponential functions','Laws of logarithms, change of base, solving equations, graphs of eˣ and ln x.'],[7,'Straight-line graphs','Gradient, length, mid-point, perpendicular lines; converting relationships to linear form.'],[8,'Coordinate geometry of the circle','Equation of a circle; intersections with lines.'],[9,'Circular measure','Radians, arc length and sector area.'],[10,'Trigonometry','Six trigonometric functions, graphs, identities, equations.'],[11,'Permutations and combinations','Arrangements and selections.'],[12,'Series','Binomial expansion; arithmetic and geometric progressions.'],[13,'Vectors in two dimensions','Vector notation, magnitude, position vectors, velocity problems.'],[14,'Calculus','Differentiation and integration and their applications.']].map(([n,t,o]) => ({ n, title: t, topics: [['a' + n, t, o]] }))
    ]
  },
  cs: {
    code: '0478', name: 'IGCSE Computer Science', short: 'Computer Sci', color: '#ea580c', icon: '⌨',
    version: 'IGCSE 0478 — syllabus for 2026, 2027 and 2028 (same content as O Level 2210)',
    pdf: 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-computer-science-0478/',
    papers: [
      'Paper 1 Computer Systems — 1 h 45 min, 75 marks, 50%. Topics 1–6.',
      'Paper 2 Algorithms, Programming and Logic — 1 h 45 min, 75 marks, 50%. Topics 7–10, including a 15-mark scenario question (pseudocode or Python / Visual Basic / Java).',
      'No calculators in either paper.',
      'Logic: NOT is the only one-input gate; other gates have two inputs; circuits have at most three inputs and one output; draw circuits for the statement given, without simplification.'
    ],
    book: {
      title: 'Cambridge IGCSE™ and O Level Computer Science, 2nd edition (Watson & Williams, Hodder)',
      note: 'The book\'s chapters follow the syllabus topic order 1–10.',
      chapters: [
        [1, 'Data representation', ['cs1.1', 'cs1.2', 'cs1.3']],
        [2, 'Data transmission', ['cs2.1', 'cs2.2', 'cs2.3']],
        [3, 'Hardware', ['cs3.1', 'cs3.2', 'cs3.3', 'cs3.4']],
        [4, 'Software', ['cs4.1', 'cs4.2']],
        [5, 'The internet and its uses', ['cs5.1', 'cs5.2', 'cs5.3']],
        [6, 'Automated and emerging technologies', ['cs6.1', 'cs6.2', 'cs6.3']],
        [7, 'Algorithm design and problem-solving', ['cs7']],
        [8, 'Programming', ['cs8.1', 'cs8.2', 'cs8.3']],
        [9, 'Databases', ['cs9']],
        [10, 'Boolean logic', ['cs10'], 'ch10']
      ]
    },
    units: [
      { n: 1, title: 'Data representation', topics: [
        ['cs1.1', 'Number systems', 'Binary, denary, hexadecimal; binary addition and overflow; logical shifts; two’s complement.'],
        ['cs1.2', 'Text, sound and images', 'ASCII vs Unicode; sample rate and resolution; image resolution and colour depth.'],
        ['cs1.3', 'Data storage and compression', 'Units (1024-based); file size calculations; lossy vs lossless.']
      ]},
      { n: 2, title: 'Data transmission', topics: [
        ['cs2.1', 'Types and methods of data transmission', 'Packets; packet switching; serial/parallel; simplex, half- and full-duplex; USB.'],
        ['cs2.2', 'Methods of error detection', 'Parity, checksum, echo check, check digits, ARQ.'],
        ['cs2.3', 'Encryption', 'Symmetric and asymmetric encryption.']
      ]},
      { n: 3, title: 'Hardware', topics: [
        ['cs3.1', 'Computer architecture', 'CPU, ALU, CU, registers, buses; FDE cycle; cores, cache, clock; instruction sets; embedded systems.'],
        ['cs3.2', 'Input and output devices', 'Devices and sensors.'],
        ['cs3.3', 'Data storage', 'Primary/secondary; magnetic, optical, solid-state; virtual memory; cloud.'],
        ['cs3.4', 'Network hardware', 'NIC; MAC; IP (IPv4/IPv6, static/dynamic); routers.']
      ]},
      { n: 4, title: 'Software', topics: [
        ['cs4.1', 'Types of software and interrupts', 'System vs application; OS functions; interrupts.'],
        ['cs4.2', 'Programming languages, translators and IDEs', 'High/low level; assemblers, compilers, interpreters; IDE features.']
      ]},
      { n: 5, title: 'The internet and its uses', topics: [
        ['cs5.1', 'The internet and the world wide web', 'URLs, HTTP/HTTPS, browsers, DNS, cookies.'],
        ['cs5.2', 'Digital currency', 'Digital currency; blockchain.'],
        ['cs5.3', 'Cyber security', 'Threats and solutions.']
      ]},
      { n: 6, title: 'Automated and emerging technologies', topics: [
        ['cs6.1', 'Automated systems', 'Sensors, microprocessors, actuators; pros and cons.'],
        ['cs6.2', 'Robotics', 'Characteristics, uses, pros and cons.'],
        ['cs6.3', 'Artificial intelligence', 'Characteristics; expert systems; machine learning.']
      ]},
      { n: 7, title: 'Algorithm design and problem-solving', topics: [
        ['cs7', 'Algorithm design and problem-solving', 'Development life cycle; decomposition; standard methods (linear search, bubble sort, totalling, counting, max/min/average); validation and verification; test data; trace tables; pseudocode and flowcharts.']
      ]},
      { n: 8, title: 'Programming', topics: [
        ['cs8.1', 'Programming concepts', 'Variables, constants, data types; I/O; sequence, selection, iteration; strings; operators; procedures and functions; local/global; library routines.'],
        ['cs8.2', 'Arrays', '1D and 2D arrays with iteration.'],
        ['cs8.3', 'File handling', 'Open, close, read, write files.']
      ]},
      { n: 9, title: 'Databases', topics: [
        ['cs9', 'Databases', 'Single-table design; data types; primary keys; SQL SELECT, FROM, WHERE, ORDER BY, SUM, COUNT, AND, OR.']
      ]},
      { n: 10, title: 'Boolean logic', topics: [
        ['cs10', 'Boolean logic', 'Standard symbols for NOT, AND, OR, NAND, NOR, XOR; logic circuits from a problem statement, expression or truth table; truth tables from a statement, expression or circuit; logic expressions from a statement, circuit or truth table (max three inputs, one output).']
      ]}
    ]
  }
};

/* Flatten helper */
window.SYL = (function () {
  const byId = {};
  const order = {};
  const chapters = {};
  for (const [key, s] of Object.entries(window.SYLLABUS)) {
    order[key] = [];
    for (const u of s.units) for (const [id, title, outline] of u.topics) {
      byId[id] = { id, title, outline, subject: key, unit: u.n, unitTitle: u.title };
      order[key].push(id);
    }
    chapters[key] = (s.book?.chapters || []).map(([n, title, topics, doc]) => ({ n, title, topics, doc: doc || '' }));
  }
  return { byId, order, chapters, subjects: Object.keys(window.SYLLABUS) };
})();
