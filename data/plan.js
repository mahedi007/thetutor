/* Course plan: Dec 2026 → exams in 2028. Edit the dates freely; progress bars come from the tracker. */
window.PLAN = {
  exam: '2028 (IGCSE 0580 Extended + 0478)',
  intro: String.raw`
**Starting point (Dec 2026):** school is teaching **Chapter 9** of the Maths coursebook and goes through the book in order. Exams are in **2028** — about 17 months away if he sits May/June 2028.

**Weekly rhythm (suggested — adjust to your timetable):**
- **Maths A — 90 min:** the school chapter (Track A). Aim to stay **one lesson ahead** of school, so school becomes his second exposure, not his first.
- **Maths B — 60 min:** first 20 min spaced review (the dashboard's *Review due* list), then 40 min on Track B (core gaps) or Track C (Extended stretch).
- **Computer Science — 90 min:** the CS sequence below, plus 15 min of coding practice every week from February.

**Rules that keep the plan honest**
1. A chapter is *done* when its topics are **Secure** in the tracker (80%+ on independent questions), not when the school finishes it.
2. After every chapter, give a 30–40 minute chapter test and record it with the topics ticked.
3. If school speeds up or slows down, move Track A's dates — the order stays the same.
`,
  maths: [
    {
      name: 'Track A — Follow the school (coursebook order)',
      why: 'Pre-teach or reinforce exactly what school is doing, so classwork and school tests go well.',
      items: [
        { ch: 9, when: 'Dec 2026', weeks: 3, focus: 'Sequences (linear, quadratic, cubic, exponential nth terms), rational & irrational numbers, surds, sets & Venn diagrams. Full lesson plans ready.' },
        { ch: 10, when: 'Jan 2027', weeks: 4, focus: 'Straight-line graphs (gradient, y = mx + c, parallel/perpendicular, length & midpoint) and quadratic expressions & equations.' },
        { ch: 11, when: 'Feb 2027', weeks: 3, focus: "Pythagoras' theorem, similar triangles and shapes (length/area/volume factors), congruence." },
        { ch: 12, when: 'Feb–Mar 2027', weeks: 2, focus: 'Averages, range, quartiles and IQR; grouped data; comparing distributions.' },
        { ch: 13, when: 'Mar 2027', weeks: 2, focus: 'Units, time, upper and lower bounds, conversion graphs, money.' },
        { ch: 14, when: 'Apr 2027', weeks: 4, focus: 'Simultaneous equations (incl. one non-linear), inequalities & regions, completing the square, quadratic formula, algebraic fractions.' },
        { ch: 15, when: 'May 2027', weeks: 4, focus: 'Scale drawings, bearings, SOH CAH TOA, exact values, trig graphs, sine/cosine rules, 3D trigonometry.' },
        { ch: 16, when: 'Jun 2027', weeks: 1, focus: 'Scatter diagrams, correlation, line of best fit.' },
        { ch: 17, when: 'Jun–Jul 2027', weeks: 2, focus: 'Percentages in finance, simple & compound interest, growth and decay.' },
        { ch: 18, when: 'Jul–Aug 2027', weeks: 4, focus: 'Quadratic, cubic, reciprocal and exponential graphs; solving graphically; gradients and differentiation.' },
        { ch: 19, when: 'Aug 2027', weeks: 2, focus: 'Symmetry in 2D/3D and circle theorems.' },
        { ch: 20, when: 'Sep 2027', weeks: 2, focus: 'Histograms (frequency density) and cumulative frequency.' },
        { ch: 21, when: 'Sep–Oct 2027', weeks: 3, focus: 'Ratio, rates, direct & inverse proportion, kinematics graphs.' },
        { ch: 22, when: 'Oct 2027', weeks: 3, focus: 'Constructing and rearranging formulae; functions (already pre-taught in Track C → this becomes revision).' },
        { ch: 23, when: 'Nov 2027', weeks: 3, focus: 'All four transformations; vectors and vector geometry.' },
        { ch: 24, when: 'Nov–Dec 2027', weeks: 3, focus: 'Tree and Venn diagram probability, conditional probability.' }
      ]
    },
    {
      name: 'Track B — Secure the core chapters already covered (1–8)',
      why: 'School has already done chapters 1–8. Weak foundations cause most lost marks later, so test them once and fix gaps in short slots.',
      items: [
        { when: 'Dec 2026 (1 session)', title: 'Diagnostic test on chapters 1–8', focus: 'A 45-minute mixed test. Record it with the topics ticked — the tracker then shows which core topics need work.', topics: ['m1.1','m1.3','m1.4','m1.6','m1.7','m1.8','m1.13','m2.1','m2.2','m2.5','m4.6','m5.2','m5.3','m8.1'] },
        { ch: 1, when: 'Jan 2027', focus: 'Only the weak topics from the diagnostic: primes, HCF/LCM, directed numbers, order of operations, rounding.' },
        { ch: 5, when: 'Jan 2027', focus: 'Fractions without a calculator, percentages with multipliers, standard form.' },
        { ch: 2, when: 'Feb 2027', focus: 'Expanding, simplifying, index laws.' },
        { ch: 6, when: 'Feb 2027', focus: 'Linear equations, factorising, changing the subject.' },
        { ch: 3, when: 'Mar 2027', focus: 'Angle facts with reasons, polygons, constructions.' },
        { ch: 7, when: 'Mar 2027', focus: 'Area, circles, arcs & sectors, surface area & volume.' },
        { ch: 4, when: 'Apr 2027', focus: 'Data types, two-way tables, charts incl. stem-and-leaf.' },
        { ch: 8, when: 'Apr 2027', focus: 'Basic probability, relative & expected frequency.' }
      ]
    },
    {
      name: 'Track C — Extended stretch (the A/A* topics)',
      why: 'Extended-only topics carry many of the high-mark questions on Paper 2 and Paper 4. Teach them early and revisit often.',
      items: [
        { ch: 22, when: 'Dec 2026 – Jan 2027', title: 'Functions (Extended) — in depth', topics: ['m2.13'], focus: 'Function notation, domain & range, composite and inverse functions. Full lesson plans ready.' },
        { when: 'Jan 2027', title: 'Surds and rationalising (with Ch 9)', topics: ['m1.18'], focus: 'Covered inside the Chapter 9 lesson plans.' },
        { when: 'Aug 2027', title: 'Differentiation (with Ch 18)', topics: ['m2.12'], focus: 'Gradient function of axⁿ, stationary points, max/min.' },
        { when: 'May 2027', title: 'Exact trig values & trig graphs (with Ch 15)', topics: ['m6.3', 'm6.4'], focus: 'Exact values of sin/cos/tan; graphs 0°–360°; solving trig equations.' },
        { when: 'Dec 2027', title: 'Conditional probability (with Ch 24)', topics: ['m8.4'], focus: 'From Venn diagrams, tree diagrams and tables.' }
      ]
    }
  ],
  cs: [
    {
      name: 'Computer Science sequence (logic gates first)',
      why: 'Boolean logic is self-contained and builds confidence quickly; data representation follows because binary is the base for everything else. Programming practice runs every week from February.',
      items: [
        { ch: 10, when: 'Dec 2026 – Jan 2027', weeks: 5, focus: 'Logic gates, truth tables, logic expressions, circuits from problem statements. Full lesson plans ready.' },
        { ch: 1, when: 'Jan – Mar 2027', weeks: 7, focus: 'Binary, denary, hex, binary addition & overflow, shifts, two’s complement, text/sound/images, file sizes, compression.' },
        { ch: 2, when: 'Mar – Apr 2027', weeks: 4, focus: 'Packets, serial/parallel, simplex/duplex, USB, error detection, encryption.' },
        { ch: 3, when: 'Apr – Jun 2027', weeks: 7, focus: 'CPU & FDE cycle, input/output devices, storage, network hardware.' },
        { ch: 4, when: 'Jun 2027', weeks: 3, focus: 'Operating system, interrupts, translators, IDEs.' },
        { ch: 5, when: 'Jul 2027', weeks: 3, focus: 'Web, URLs, HTTP/HTTPS, DNS, cookies, digital currency, cyber security.' },
        { ch: 6, when: 'Aug 2027', weeks: 3, focus: 'Automated systems, robotics, AI.' },
        { ch: 7, when: 'Sep – Oct 2027', weeks: 6, focus: 'Algorithm design, flowcharts, pseudocode, standard methods, validation, test data, trace tables.' },
        { ch: 8, when: 'Feb 2027 → Nov 2027', weeks: 0, focus: 'Weekly 15-minute Python practice from Feb 2027; formal programming chapter Oct–Nov 2027 (arrays, procedures/functions, file handling).' },
        { ch: 9, when: 'Dec 2027', weeks: 2, focus: 'Single-table databases and SQL.' }
      ]
    }
  ],
  final: String.raw`
**Jan – Apr 2028 — exam phase**
- **Maths:** one full past paper every week, alternating Paper 2 (no calculator) and Paper 4 (calculator), timed (2 h). Record each one with marks lost by reason; use the *Where marks are lost* chart to pick the next week's revision topics.
- **Computer Science:** alternate Paper 1 and Paper 2; one **15-mark scenario question** every week, written in pseudocode or Python.
- **Every week:** clear the *Re-teach now* and *Review due* lists first.
- **If he sits Oct/Nov 2028 instead:** keep the same order and add a second consolidation cycle May–Aug 2028.
`
};
