/* Cambridge O Level syllabus map — versions valid for exams in 2027.
   Source: official syllabus documents from cambridgeinternational.org
   - Mathematics (Syllabus D) 4024 — syllabus for 2025, 2026 and 2027 (version 2)
   - Physics 5054, Chemistry 5070, Biology 5090 — syllabuses for 2026, 2027 and 2028
   - Computer Science 2210 — syllabus for 2026, 2027 and 2028 (version 2)
   Learning outcomes are condensed; always check the full wording in the official PDF. */
window.SYLLABUS = {
  maths: {
    code: '4024', name: 'Mathematics (Syllabus D)', short: 'Maths', color: '#2563eb', icon: '∑',
    version: 'Syllabus for 2025, 2026 and 2027 (version 2)',
    pdf: 'https://www.cambridgeinternational.org/Images/662480-2025-2027-syllabus.pdf',
    papers: [
      'Paper 1 Non-calculator — 2 h, 100 marks, 50%. All content except 1.14.',
      'Paper 2 Calculator — 2 h, 100 marks, 50%. All content. Scientific calculator (no graphic/algebraic).',
      'Formula sheet on page 2 of both papers. Pythagoras, trig ratios, speed–distance–time and percentage formulas are NOT given.',
      'Paper 2 accuracy: 3 significant figures, angles to 1 decimal place, π from calculator or 3.142.'
    ],
    units: [
      { n: 1, title: 'Number', topics: [
        ['m1.1', 'Types of number', 'Natural numbers, integers, primes, squares, cubes, rational/irrational, factors, multiples, reciprocals; prime factors, HCF, LCM; numbers in words.'],
        ['m1.2', 'Sets', 'Set language and notation; Venn diagrams (up to three sets); complement, union, intersection, subset, empty set.'],
        ['m1.3', 'Powers and roots', 'Squares, cubes, roots; recall squares 1–15 and cubes of 1–5 and 10.'],
        ['m1.4', 'Fractions, decimals and percentages', 'Language of each form; convert between them; simplest form; recurring decimals.'],
        ['m1.5', 'Ordering', 'Order quantities; use =, ≠, <, >, ≤, ≥.'],
        ['m1.6', 'The four operations', 'Integers, fractions, decimals, negatives, mixed numbers, brackets, order of operations, in context.'],
        ['m1.7', 'Indices I', 'Positive, zero, negative and fractional indices; laws of indices.'],
        ['m1.8', 'Standard form', 'A × 10ⁿ, 1 ≤ A < 10; convert; calculate.'],
        ['m1.9', 'Estimation', 'Round to d.p. and s.f.; estimate calculations; round sensibly in context.'],
        ['m1.10', 'Limits of accuracy', 'Upper and lower bounds of rounded data and of calculated results.'],
        ['m1.11', 'Ratio and proportion', 'Simplify ratios; divide in a ratio; proportional reasoning.'],
        ['m1.12', 'Rates', 'Common rates; other rates (pressure, density) — formula given; average speed (formula must be known).'],
        ['m1.13', 'Percentages', 'Percentage of a quantity; one quantity as % of another; % change; simple and compound interest; reverse %. Formulas not given.'],
        ['m1.14', 'Using a calculator', 'Efficient use, correct entry (e.g. time as decimal hours), interpreting the display. Paper 2 only.'],
        ['m1.15', 'Time', 'Time calculations and conversions; 12- and 24-hour clocks; timetables; time zones; 1 year = 365 days.'],
        ['m1.16', 'Money', 'Calculations with money; currency conversion.'],
        ['m1.17', 'Exponential growth and decay', 'Depreciation, population change etc. Knowledge of e not required.'],
        ['m1.18', 'Surds', 'Simplify surds; rationalise the denominator.']
      ]},
      { n: 2, title: 'Algebra and graphs', topics: [
        ['m2.1', 'Introduction to algebra', 'Letters for numbers; substitute into expressions and formulas.'],
        ['m2.2', 'Algebraic manipulation', 'Collect like terms; expand (including more than two brackets); factorise fully: common factor, grouping, difference of two squares, perfect squares, ax²+bx+c, ax³+bx²+cx; complete the square.'],
        ['m2.3', 'Algebraic fractions', 'Manipulate algebraic fractions; factorise and simplify rational expressions.'],
        ['m2.4', 'Indices II', 'Index laws to simplify and solve equations. Logarithms not required.'],
        ['m2.5', 'Equations', 'Construct and solve linear, fractional, simultaneous linear, quadratic (factorise, complete the square, formula — formula given); change the subject (subject twice, powers, roots).'],
        ['m2.6', 'Inequalities', 'Number lines; solve linear inequalities; graph two-variable inequalities; list inequalities for a region. Shade the UNWANTED region. Linear programming excluded.'],
        ['m2.7', 'Sequences', 'Continue sequences; term-to-term rules; nth term of linear, quadratic, cubic, exponential and combined sequences.'],
        ['m2.8', 'Proportion', 'Direct and inverse proportion (linear, square, square root, cube, cube root); use ∝.'],
        ['m2.9', 'Graphs in practical situations', 'Travel and conversion graphs; distance–time and speed–time; acceleration/deceleration; distance = area under speed–time graph.'],
        ['m2.10', 'Graphs of functions', 'Tables and graphs of axⁿ (up to three terms) and abˣ + c; solve equations graphically; exponential graphs; gradient by tangent.'],
        ['m2.11', 'Sketching curves', 'Sketch linear, quadratic, cubic, reciprocal, exponential; roots, turning points, symmetry, asymptotes; turning point by completing the square.'],
        ['m2.12', 'Functions', 'Domain, range, function notation; inverse functions; composite functions.']
      ]},
      { n: 3, title: 'Coordinate geometry', topics: [
        ['m3.1', 'Coordinates', 'Cartesian coordinates in two dimensions.'],
        ['m3.2', 'Drawing linear graphs', 'Draw straight-line graphs from their equations.'],
        ['m3.3', 'Gradient of linear graphs', 'Gradient from a graph and from two points.'],
        ['m3.4', 'Length and midpoint', 'Length and midpoint of a line segment.'],
        ['m3.5', 'Equations of linear graphs', 'ax + by = c, y = mx + c, x = k; read gradient and intercept.'],
        ['m3.6', 'Parallel lines', 'Gradient and equation of a parallel line.'],
        ['m3.7', 'Perpendicular lines', 'Gradient and equation of a perpendicular line, including perpendicular bisectors.']
      ]},
      { n: 4, title: 'Geometry', topics: [
        ['m4.1', 'Geometrical terms', 'Points, lines, planes, bearings, angle types, similarity, congruence, scale factor; polygons, nets, solids; circle vocabulary.'],
        ['m4.2', 'Geometrical constructions', 'Measure/draw lines and angles; triangle from three sides with ruler and compasses (arcs shown); nets.'],
        ['m4.3', 'Scale drawings', 'Draw and interpret scale drawings; three-figure bearings clockwise from north.'],
        ['m4.4', 'Similarity', 'Lengths in similar shapes; length/area/volume scale factors; show triangles are similar.'],
        ['m4.5', 'Symmetry', 'Line and rotational symmetry in 2D; planes and axes of symmetry of prisms, cylinders, pyramids, cones.'],
        ['m4.6', 'Angles', 'Angles at a point, on a line, vertically opposite, triangles, quadrilaterals; parallel lines with reasons; polygon angles.'],
        ['m4.7', 'Circle theorems I', 'Angle in a semicircle; tangent ⟂ radius; angle at centre; same segment; cyclic quadrilateral; alternate segment.'],
        ['m4.8', 'Circle theorems II', 'Equal chords equidistant from centre; perpendicular bisector of a chord passes through centre; equal tangents from an external point.']
      ]},
      { n: 5, title: 'Mensuration', topics: [
        ['m5.1', 'Units of measure', 'Metric units of mass, length, area, volume, capacity; convert, e.g. cm² ↔ m², m³ ↔ litres.'],
        ['m5.2', 'Area and perimeter', 'Rectangle, triangle, parallelogram, trapezium (only triangle formula given).'],
        ['m5.3', 'Circles, arcs and sectors', 'Circumference and area; arc length and sector area as fractions of a circle. Answers may be in terms of π.'],
        ['m5.4', 'Surface area and volume', 'Cuboid, prism, cylinder, sphere, pyramid, cone (curved-surface and volume formulas given).'],
        ['m5.5', 'Compound shapes and parts of shapes', 'Compound areas/perimeters; compound solids and parts, e.g. frustum.']
      ]},
      { n: 6, title: 'Trigonometry', topics: [
        ['m6.1', "Pythagoras' theorem", 'Know and use (not given on formula sheet).'],
        ['m6.2', 'Right-angled triangles', 'sin, cos, tan; 2D problems; shortest distance is perpendicular; elevation and depression. Angles to 1 d.p.'],
        ['m6.3', 'Non-right-angled triangles', 'Sine rule, cosine rule (given), area = ½ab sin C; obtuse angles; ambiguous case.'],
        ['m6.4', 'Pythagoras and trigonometry in 3D', '3D problems including the angle between a line and a plane.']
      ]},
      { n: 7, title: 'Transformations and vectors', topics: [
        ['m7.1', 'Transformations', 'Reflection, rotation (multiples of 90°), enlargement (positive, fractional, negative), translation; combinations.'],
        ['m7.2', 'Vectors in two dimensions', 'Column vectors, AB and bold notation; add, subtract, multiply by a scalar.'],
        ['m7.3', 'Magnitude of a vector', 'Magnitude of a column vector; modulus notation.'],
        ['m7.4', 'Vector geometry', 'Directed line segments; position vectors; express in terms of two vectors; show parallel, collinear, ratios.']
      ]},
      { n: 8, title: 'Probability', topics: [
        ['m8.1', 'Introduction to probability', 'Scale 0–1; notation; single events; P(not A) = 1 − P(A).'],
        ['m8.2', 'Relative and expected frequencies', 'Relative frequency as an estimate; expected frequency; fair, biased, random.'],
        ['m8.3', 'Probability of combined events', 'Sample space, Venn and tree diagrams; with and without replacement.']
      ]},
      { n: 9, title: 'Statistics', topics: [
        ['m9.1', 'Classifying statistical data', 'Classify and tabulate: tally tables, two-way tables.'],
        ['m9.2', 'Interpreting statistical data', 'Read, interpret, compare; limits of conclusions.'],
        ['m9.3', 'Averages and measures of spread', 'Mean, median, mode, range; estimate mean of grouped data; modal class.'],
        ['m9.4', 'Statistical charts and diagrams', 'Bar charts (composite, dual), pie charts, pictograms, frequency distributions.'],
        ['m9.5', 'Scatter diagrams', 'Correlation (positive, negative, none); line of best fit by eye.'],
        ['m9.6', 'Cumulative frequency diagrams', 'Draw; estimate median, percentiles, quartiles, IQR. Smooth curve.'],
        ['m9.7', 'Histograms', 'Draw and interpret; frequency density = frequency ÷ class width.']
      ]}
    ]
  },

  physics: {
    code: '5054', name: 'Physics', short: 'Physics', color: '#7c3aed', icon: '⚛',
    version: 'Syllabus for 2026, 2027 and 2028',
    pdf: 'https://www.cambridgeinternational.org/Images/697324-2026-2028-syllabus.pdf',
    papers: [
      'Paper 1 Multiple Choice — 1 h, 40 marks, 30%.',
      'Paper 2 Theory — 1 h 45 min, 80 marks, 50%.',
      'Paper 3 Practical Test (1 h 30 min) OR Paper 4 Alternative to Practical (1 h) — 40 marks, 20%.',
      'AO1 50%, AO2 30%, AO3 20%. Candidates must recall the listed equations.'
    ],
    units: [
      { n: 1, title: 'Motion, forces and energy', topics: [
        ['p1.1', 'Physical quantities and measurement techniques', 'Measure length, volume, time; averaging for small distances/intervals; scalars vs vectors; resultant of two perpendicular vectors.'],
        ['p1.2', 'Motion', 'v = s/t; average speed; a = Δv/Δt; distance–time and speed–time graphs; g ≈ 9.8 m/s².'],
        ['p1.3', 'Mass and weight', 'g = W/m; mass as quantity of matter / inertia; balances and force meters.'],
        ['p1.4', 'Density', 'ρ = m/V; liquids, regular solids, irregular solids by displacement.'],
        ['p1.5.1', 'Balanced and unbalanced forces', 'Free-body diagrams; F = ma; Newton’s first and third laws.'],
        ['p1.5.2', 'Friction', 'Friction, drag, terminal velocity; thinking, braking and stopping distance.'],
        ['p1.5.3', 'Elastic deformation', 'k = F/x; load–extension graphs; limit of proportionality.'],
        ['p1.5.4', 'Circular motion', 'Qualitative only.'],
        ['p1.5.5', 'Turning effect of forces', 'Moment = F × perpendicular distance; principle of moments.'],
        ['p1.5.6', 'Centre of gravity', 'Plumb-line method; stability.'],
        ['p1.6', 'Momentum', 'p = mv; impulse = FΔt = Δ(mv); conservation of momentum; F = Δp/Δt.'],
        ['p1.7.1', 'Energy', 'Energy stores and transfers; conservation; Ek = ½mv²; ΔEp = mgΔh.'],
        ['p1.7.2', 'Work', 'W = Fd.'],
        ['p1.7.3', 'Energy resources', 'Renewable and non-renewable; advantages and disadvantages.'],
        ['p1.7.4', 'Efficiency', 'Efficiency = useful output / total input × 100%.'],
        ['p1.7.5', 'Power', 'P = W/t = ΔE/t.'],
        ['p1.8', 'Pressure', 'p = F/A; liquid barometers; Δp = ρgΔh.']
      ]},
      { n: 2, title: 'Thermal physics', topics: [
        ['p2.1.1', 'States of matter', 'Properties of solids, liquids, gases; changes of state.'],
        ['p2.1.2', 'Particle model', 'Particle motion and temperature; absolute zero; gas pressure; p₁V₁ = p₂V₂.'],
        ['p2.2.1', 'Thermal expansion', 'Applications and consequences; T (K) = θ (°C) + 273.'],
        ['p2.2.2', 'Specific heat capacity', 'c = ΔE/(mΔθ); experiments.'],
        ['p2.2.3', 'Melting, boiling and evaporation', 'Energy transfer without temperature change; evaporation and cooling; boiling vs evaporation.'],
        ['p2.3.1', 'Conduction', 'Good and bad conductors; lattice vibrations and free electrons.'],
        ['p2.3.2', 'Convection', 'Density changes in fluids.'],
        ['p2.3.3', 'Radiation', 'Infrared needs no medium; effect of colour, texture, temperature, surface area.'],
        ['p2.3.4', 'Consequences of thermal energy transfer', 'Everyday applications; insulation.']
      ]},
      { n: 3, title: 'Waves', topics: [
        ['p3.1', 'General properties of waves', 'v = fλ; transverse and longitudinal; reflection, refraction, diffraction; ripple tank.'],
        ['p3.2.1', 'Reflection of light', 'i = r; plane mirror images.'],
        ['p3.2.2', 'Refraction of light', 'n = sin i / sin r; critical angle n = 1/sin c; total internal reflection; optical fibres.'],
        ['p3.2.3', 'Thin lenses', 'Focal length; ray diagrams; real/virtual images; magnification; sight defects.'],
        ['p3.2.4', 'Dispersion of light', 'Prism; seven colours of the spectrum.'],
        ['p3.3', 'Electromagnetic spectrum', 'Order; c = 3.0 × 10⁸ m/s; uses and hazards.'],
        ['p3.4', 'Sound', 'Longitudinal; 20 Hz–20 kHz; speed in solids/liquids/gases; ultrasound; echoes.']
      ]},
      { n: 4, title: 'Electricity and magnetism', topics: [
        ['p4.1', 'Simple magnetism and magnetic fields', 'Poles; induced magnetism; field lines; soft iron vs steel; permanent and electromagnets.'],
        ['p4.2.1', 'Electrical charge', 'Charging by friction; electric field patterns.'],
        ['p4.2.2', 'Electrical current', 'I = Q/t; conventional current vs electron flow; ammeters.'],
        ['p4.2.3', 'Electromotive force and potential difference', 'E = W/Q, V = W/Q; voltmeters; cells in series/parallel.'],
        ['p4.2.4', 'Resistance', 'R = V/I; length and area dependence; Ohm’s law; I–V graphs.'],
        ['p4.3.1', 'Circuit diagrams and components', 'Standard symbols.'],
        ['p4.3.2', 'Series and parallel circuits', 'Current, p.d. and resistance rules; combined resistance.'],
        ['p4.3.3', 'Action and use of circuit components', 'NTC thermistor, LDR; potential divider R₁/R₂ = V₁/V₂.'],
        ['p4.4.1', 'Uses of electricity', 'P = IV; E = IVt; cost in kWh.'],
        ['p4.4.2', 'Electrical safety', 'Hazards; fuses, trip switches; earthing; double insulation; wiring.'],
        ['p4.5.1', 'Electromagnetic induction', 'Factors affecting induced e.m.f.; Lenz’s law.'],
        ['p4.5.2', 'The a.c. generator', 'Structure; e.m.f.–time graph.'],
        ['p4.5.3', 'Magnetic effect of a current', 'Fields of wire and solenoid; relays, loudspeakers.'],
        ['p4.5.4', 'Forces on a current-carrying conductor', 'Relative directions of force, field and current.'],
        ['p4.5.5', 'The d.c. motor', 'Turning effect; split-ring commutator.'],
        ['p4.5.6', 'The transformer', 'Vp/Vs = Np/Ns; step-up/down; high-voltage transmission.'],
        ['p4.6', 'Uses of an oscilloscope', 'Display waveforms; Y-gain and timebase measurements.']
      ]},
      { n: 5, title: 'Nuclear physics', topics: [
        ['p5.1.1', 'The atom', 'Nuclear model; alpha-scattering evidence.'],
        ['p5.1.2', 'The nucleus', 'Protons, neutrons; Z, A; nuclide notation; isotopes.'],
        ['p5.2.1', 'Detection of radioactivity', 'Detectors; count rate; background correction.'],
        ['p5.2.2', 'The three types of nuclear emission', 'α, β⁻, γ: nature, ionising, penetration, deflection.'],
        ['p5.2.3', 'Radioactive decay', 'Spontaneous and random; decay equations.'],
        ['p5.2.4', 'Fission and fusion', 'Fusion in stars; chain reactions; reactor parts.'],
        ['p5.2.5', 'Half-life', 'Calculations; carbon dating; applications.'],
        ['p5.2.6', 'Safety precautions', 'Effects of radiation; time, distance, shielding.']
      ]},
      { n: 6, title: 'Space physics', topics: [
        ['p6.1.1', 'The Earth', 'Orbits, rotation, Moon; light from Sun ~500 s; v = 2πr/T.'],
        ['p6.1.2', 'The Solar System', 'Bodies; planetary data; gravitational field strength with distance.'],
        ['p6.2.1', 'The Sun as a star', 'Hydrogen fusion; IR, visible, UV.'],
        ['p6.2.2', 'Stars', 'Galaxies; light-years; life cycle of stars.'],
        ['p6.2.3', 'The Universe', 'Milky Way size; redshift; Big Bang evidence.']
      ]}
    ]
  },

  chemistry: {
    code: '5070', name: 'Chemistry', short: 'Chemistry', color: '#059669', icon: '⚗',
    version: 'Syllabus for 2026, 2027 and 2028',
    pdf: 'https://www.cambridgeinternational.org/Images/697326-2026-2028-syllabus.pdf',
    papers: [
      'Paper 1 Multiple Choice — 1 h, 40 marks, 30%.',
      'Paper 2 Theory — 1 h 45 min, 80 marks, 50%.',
      'Paper 3 Practical Test (1 h 30 min) OR Paper 4 Alternative to Practical (1 h) — 40 marks, 20%.',
      'AO1 50%, AO2 30%, AO3 20%. Qualitative analysis notes are in the syllabus.'
    ],
    units: [
      { n: 1, title: 'States of matter', topics: [
        ['c1.1', 'Solids, liquids and gases', 'Structure of the three states; changes of state; heating/cooling curves; gas volume vs temperature and pressure.'],
        ['c1.2', 'Diffusion', 'Kinetic particle theory; effect of relative molecular mass on rate.']
      ]},
      { n: 2, title: 'Atoms, elements and compounds', topics: [
        ['c2.1', 'Elements, compounds and mixtures', 'Distinguish them.'],
        ['c2.2', 'Atomic structure and the Periodic Table', 'Subatomic particles; proton and mass number; electronic configuration (1–20).'],
        ['c2.3', 'Isotopes', 'Definition; same chemistry; relative atomic mass from abundances.'],
        ['c2.4', 'Ions and ionic bonds', 'Ion formation; lattices; dot-and-cross; properties.'],
        ['c2.5', 'Simple molecules and covalent bonds', 'Shared pairs; dot-and-cross; properties.'],
        ['c2.6', 'Giant covalent structures', 'Graphite, diamond, SiO₂; uses.'],
        ['c2.7', 'Metallic bonding', 'Sea of delocalised electrons; conductivity, malleability, ductility.']
      ]},
      { n: 3, title: 'Stoichiometry', topics: [
        ['c3.1', 'Formulae', 'Molecular and empirical formulae; word, symbol, ionic equations with state symbols.'],
        ['c3.2', 'Relative masses of atoms and molecules', 'Ar (based on ¹²C), Mr.'],
        ['c3.3', 'The mole and the Avogadro constant', 'n = m/M; 24 dm³ at r.t.p.; concentration; reacting masses; limiting reactant; titrations; % yield, composition, purity.']
      ]},
      { n: 4, title: 'Electrochemistry', topics: [
        ['c4.1', 'Electrolysis', 'Electrodes, products for PbBr₂, conc. NaCl, dil. H₂SO₄, CuSO₄; half-equations; electroplating.'],
        ['c4.2', 'Hydrogen–oxygen fuel cells', 'Product is water; compare with petrol engines.']
      ]},
      { n: 5, title: 'Chemical energetics', topics: [
        ['c5.1', 'Exothermic and endothermic reactions', 'ΔH sign; activation energy; reaction pathway diagrams; bond energies.']
      ]},
      { n: 6, title: 'Chemical reactions', topics: [
        ['c6.1', 'Physical and chemical changes', 'Distinguish them.'],
        ['c6.2', 'Rate of reaction', 'Collision theory; factors; practical methods; interpreting data.'],
        ['c6.3', 'Reversible reactions and equilibrium', 'Hydrated salts; dynamic equilibrium; position shifts; Haber and Contact processes.'],
        ['c6.4', 'Redox', 'Oxidation numbers; oxidation/reduction definitions; agents; KMnO₄ and KI tests.']
      ]},
      { n: 7, title: 'Acids, bases and salts', topics: [
        ['c7.1', 'Characteristic properties of acids and bases', 'Proton donors/acceptors; reactions; neutralisation; strong vs weak; indicators and pH.'],
        ['c7.2', 'Oxides', 'Acidic, basic, amphoteric (Al₂O₃, ZnO).'],
        ['c7.3', 'Preparation of salts', 'Soluble and insoluble salts; solubility rules; water of crystallisation.']
      ]},
      { n: 8, title: 'The Periodic Table', topics: [
        ['c8.1', 'Arrangement of elements', 'Periods, groups; metallic to non-metallic trend; predictions.'],
        ['c8.2', 'Group I properties', 'Trends in melting point, density, reactivity.'],
        ['c8.3', 'Group VII properties', 'Diatomic; colours; trends; displacement.'],
        ['c8.4', 'Transition elements', 'High density/melting point; variable oxidation states; coloured compounds; catalysts.'],
        ['c8.5', 'Noble gases', 'Unreactive monatomic gases; full outer shells.']
      ]},
      { n: 9, title: 'Metals', topics: [
        ['c9.1', 'Properties of metals', 'Physical properties; reactions with acids, water/steam, oxygen.'],
        ['c9.2', 'Uses of metals', 'Aluminium and copper uses linked to properties.'],
        ['c9.3', 'Alloys and their properties', 'Brass, stainless steel; why alloys are harder.'],
        ['c9.4', 'Reactivity series', 'Order; displacement; aluminium oxide layer.'],
        ['c9.5', 'Corrosion of metals', 'Rusting conditions; barrier and sacrificial protection; galvanising.'],
        ['c9.6', 'Extraction of metals', 'Blast furnace; aluminium by electrolysis (cryolite).']
      ]},
      { n: 10, title: 'Chemistry of the environment', topics: [
        ['c10.1', 'Water', 'Tests for water and purity; treatment of water supply.'],
        ['c10.2', 'Fertilisers', 'Ammonium salts and nitrates; NPK.'],
        ['c10.3', 'Air quality and climate', 'Composition of air; pollutants; greenhouse effect; reduction strategies; photosynthesis equation.']
      ]},
      { n: 11, title: 'Organic chemistry', topics: [
        ['c11.1', 'Formulae, functional groups and terminology', 'Structural/displayed formulae; general formulae; isomers; homologous series.'],
        ['c11.2', 'Naming organic compounds', 'Alkanes, alkenes, alcohols, carboxylic acids (≤4 C); simple esters.'],
        ['c11.3', 'Fuels', 'Fossil fuels; fractional distillation of petroleum; uses of fractions.'],
        ['c11.4', 'Alkanes', 'Combustion; substitution with chlorine.'],
        ['c11.5', 'Alkenes', 'Cracking; bromine water; addition reactions.'],
        ['c11.6', 'Alcohols', 'Fermentation vs hydration of ethene; combustion; uses.'],
        ['c11.7', 'Carboxylic acids', 'Reactions; oxidation of ethanol; esterification.'],
        ['c11.8', 'Polymers', 'Addition vs condensation; nylon, PET, proteins; disposal and recycling.']
      ]},
      { n: 12, title: 'Experimental techniques and chemical analysis', topics: [
        ['c12.1', 'Experimental design', 'Apparatus; solvent, solute, solution, residue, filtrate.'],
        ['c12.2', 'Acid–base titrations', 'Burette, pipette, indicator, end-point.'],
        ['c12.3', 'Chromatography', 'Paper chromatography; locating agents; Rf.'],
        ['c12.4', 'Separation and purification', 'Filtration, crystallisation, distillation, solvent extraction; purity.'],
        ['c12.5', 'Identification of ions and gases', 'Qualitative analysis: anions, cations, gases, flame tests.']
      ]}
    ]
  },

  biology: {
    code: '5090', name: 'Biology', short: 'Biology', color: '#16a34a', icon: '🧬',
    version: 'Syllabus for 2026, 2027 and 2028 (latest version Dec 2025)',
    pdf: 'https://www.cambridgeinternational.org/Images/697330-2026-2028-syllabus.pdf',
    papers: [
      'Paper 1 Multiple Choice — 1 h, 40 marks, 30%.',
      'Paper 2 Theory — 1 h 45 min, 80 marks, 50%.',
      'Paper 3 Practical Test (1 h 30 min) OR Paper 4 Alternative to Practical (1 h) — 40 marks, 20%.',
      'AO1 50%, AO2 30%, AO3 20%.'
    ],
    units: [
      { n: 1, title: 'Cells', topics: [
        ['b1.1', 'Cell structure and function', 'Animal, plant, bacterial cells; organelles; magnification formula.'],
        ['b1.2', 'Specialised cells, tissues and organs', 'Specialised cells; cell, tissue, organ, organ system, organism.']
      ]},
      { n: 2, title: 'Classification', topics: [
        ['b2.1', 'Concept and use of a classification system', 'Species; binomial system; dichotomous keys.'],
        ['b2.2', 'Features of organisms', 'Five kingdoms; vertebrates, arthropods, ferns, flowering plants; viruses.']
      ]},
      { n: 3, title: 'Movement into and out of cells', topics: [
        ['b3.1', 'Diffusion and osmosis', 'Definitions; factors; turgor, plasmolysis; dialysis tubing.'],
        ['b3.2', 'Active transport', 'Against gradient using respiration energy; root hair ion uptake.']
      ]},
      { n: 4, title: 'Biological molecules', topics: [
        ['b4.1', 'Biological molecules', 'Elements and building blocks; food tests.']
      ]},
      { n: 5, title: 'Enzymes', topics: [
        ['b5.1', 'Enzyme action', 'Catalyst; active site; enzyme–substrate complex; lock and key.'],
        ['b5.2', 'Effects of temperature and pH', 'Investigations; denaturation.']
      ]},
      { n: 6, title: 'Plant nutrition', topics: [
        ['b6.1', 'Photosynthesis', 'Equations; chlorophyll; uses of glucose; limiting factors.'],
        ['b6.2', 'Leaf structure', 'Tissues and adaptations.'],
        ['b6.3', 'Mineral nutrition', 'Nitrate and magnesium.']
      ]},
      { n: 7, title: 'Transport in flowering plants', topics: [
        ['b7.1', 'Uptake and transport of water and ions', 'Root hairs; pathway of water; stain experiment.'],
        ['b7.2', 'Transpiration and translocation', 'Factors; wilting; transpiration pull; sources and sinks; xylem and phloem.']
      ]},
      { n: 8, title: 'Human nutrition', topics: [
        ['b8.1', 'Diet', 'Nutrients; deficiency diseases; balanced diet.'],
        ['b8.2', 'Human digestive system', 'Organs; physical and chemical digestion; enzymes; bile; teeth; peristalsis.'],
        ['b8.3', 'Absorption and assimilation', 'Small intestine; villi and microvilli; hepatic portal vein.']
      ]},
      { n: 9, title: 'Human gas exchange', topics: [
        ['b9.1', 'Human gas exchange', 'Gas exchange surfaces; breathing mechanism; protection; exercise.']
      ]},
      { n: 10, title: 'Respiration', topics: [
        ['b10.1', 'Respiration', 'Energy release; uses of energy; yeast and temperature.'],
        ['b10.2', 'Aerobic respiration', 'Word and balanced equations.'],
        ['b10.3', 'Anaerobic respiration', 'Humans and yeast; lactic acid; oxygen debt.']
      ]},
      { n: 11, title: 'Transport in humans', topics: [
        ['b11.1', 'Circulatory system', 'Double circulation.'],
        ['b11.2', 'Heart', 'Structure; heartbeat; monitoring; coronary heart disease.'],
        ['b11.3', 'Blood vessels', 'Arteries, veins, capillaries; major vessels.'],
        ['b11.4', 'Blood', 'Cells and components; tissue fluid exchange.']
      ]},
      { n: 12, title: 'Disease and immunity', topics: [
        ['b12.1', 'Disease', 'Pathogens; transmission; malaria, HIV, cholera; alcohol and tobacco.'],
        ['b12.2', 'Antibiotics', 'Drugs; antibiotics vs viruses; resistance and MRSA.'],
        ['b12.3', 'Immunity', 'Antigens, antibodies; active and passive immunity; vaccination.']
      ]},
      { n: 13, title: 'Excretion', topics: [
        ['b13.1', 'Excretion', 'CO₂ and urea; urea formation in the liver.'],
        ['b13.2', 'Urinary system', 'Organs; nephron; filtration, reabsorption; deamination.']
      ]},
      { n: 14, title: 'Coordination and control', topics: [
        ['b14.1', 'Mammalian nervous system', 'CNS and PNS; neurones; reflex arc; synapses.'],
        ['b14.2', 'Mammalian sense organs', 'Eye; pupil reflex; accommodation.'],
        ['b14.3', 'Mammalian hormones', 'Endocrine glands; adrenaline; nervous vs hormonal.'],
        ['b14.4', 'Homeostasis', 'Negative feedback; set point.'],
        ['b14.5', 'Temperature control', 'Skin; hypothalamus; sweating, shivering, vasodilation/constriction.'],
        ['b14.6', 'Blood glucose control', 'Insulin and glucagon; Type 1 diabetes.']
      ]},
      { n: 15, title: 'Coordination and response in plants', topics: [
        ['b15.1', 'Coordination and response in plants', 'Gravitropism, phototropism; auxin.']
      ]},
      { n: 16, title: 'Development of organisms and continuity of life', topics: [
        ['b16.1', 'Nuclear division', 'Haploid, diploid; mitosis and meiosis; stem cells; cancer.'],
        ['b16.2', 'Asexual and sexual reproduction', 'Definitions; fertilisation; pros and cons.'],
        ['b16.3', 'Sexual reproduction in plants', 'Flowers; pollination; fertilisation; seeds and dispersal; germination.'],
        ['b16.4', 'Sexual reproduction in humans', 'Organs; gametes; puberty; menstrual cycle; placenta.']
      ]},
      { n: 17, title: 'Inheritance', topics: [
        ['b17.1', 'Variation', 'Continuous and discontinuous.'],
        ['b17.2', 'DNA', 'Structure; base pairing; gene; protein synthesis control.'],
        ['b17.3', 'Inheritance', 'Genetic terms; Punnett squares; codominance (ABO); sex determination; mutation.'],
        ['b17.4', 'Selection', 'Natural and artificial selection; antibiotic resistance.']
      ]},
      { n: 18, title: 'Biotechnology and genetic modification', topics: [
        ['b18.1', 'Biotechnology', 'Yeast; fermenters; enzymes in industry.'],
        ['b18.2', 'Genetic modification', 'Insulin from bacteria; GM crops; pros and risks.']
      ]},
      { n: 19, title: 'Relationships of organisms with one another and with the environment', topics: [
        ['b19.1', 'Energy flow', 'Food chains and webs; trophic levels; pyramids.'],
        ['b19.2', 'Nutrient cycles', 'Carbon and nitrogen cycles; decomposers.'],
        ['b19.3', 'Ecosystems and biodiversity', 'Population, community, ecosystem; limiting factors.'],
        ['b19.4', 'Effects of humans on ecosystems', 'Deforestation; over-harvesting; eutrophication; pollution.'],
        ['b19.5', 'Conservation', 'Reasons; forests and fish stocks; sustainable resources.']
      ]}
    ]
  },

  cs: {
    code: '2210', name: 'Computer Science', short: 'Computer Sci', color: '#ea580c', icon: '⌨',
    version: 'Syllabus for 2026, 2027 and 2028 (version 2)',
    pdf: 'https://www.cambridgeinternational.org/Images/697287-2026-2028-syllabus.pdf',
    papers: [
      'Paper 1 Computer Systems — 1 h 45 min, 75 marks, 50%. Topics 1–6.',
      'Paper 2 Algorithms, Programming and Logic — 1 h 45 min, 75 marks, 50%. Topics 7–10, includes a 15-mark scenario question (pseudocode, Python, Visual Basic or Java).',
      'No calculators in either paper.'
    ],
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
        ['cs10', 'Boolean logic', 'NOT, AND, OR, NAND, NOR, XOR; circuits, truth tables and expressions (up to three inputs).']
      ]}
    ]
  }
};

/* Flatten helper */
window.SYL = (function () {
  const byId = {};
  const order = {};
  for (const [key, s] of Object.entries(window.SYLLABUS)) {
    order[key] = [];
    for (const u of s.units) for (const [id, title, outline] of u.topics) {
      byId[id] = { id, title, outline, subject: key, unit: u.n, unitTitle: u.title };
      order[key].push(id);
    }
  }
  return { byId, order, subjects: Object.keys(window.SYLLABUS) };
})();
