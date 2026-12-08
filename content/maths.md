# 1 Number

## m1.1 Types of number

### Teacher guide (বাংলা)
**সহজ কথায়:** সংখ্যাগুলো একটা পরিবারের মতো। সবচেয়ে ভেতরে natural number (1, 2, 3…), তার বাইরে integer (ঋণাত্মক ও 0 সহ), তার বাইরে rational (ভগ্নাংশ আকারে লেখা যায়)। আর irrational (যেমন π, √2) কখনো ভগ্নাংশ হয় না — দশমিকের পর অঙ্ক শেষও হয় না, একই প্যাটার্নে ঘোরেও না।

**বাস্তব উদাহরণ:** ২৪টা চকলেট সমান ভাগে কয়জনকে দেওয়া যায়? 1, 2, 3, 4, 6, 8, 12, 24 জনকে — এগুলোই 24-এর **factor (গুণনীয়ক)**। 7টা চকলেট শুধু 1 জন বা 7 জনকে সমান ভাগ করা যায় — তাই 7 **prime (মৌলিক সংখ্যা)**।

**ক্লাসে যেভাবে বোঝাবেন:**
1. খাতায় 1–30 লিখে ছাত্রকে বলুন প্রতিটির factor গুনতে। যাদের ঠিক 2টা factor — তারা prime।
2. Factor tree আঁকুন: 60 → 6 × 10 → 2 × 3 × 2 × 5। বলুন "ভাঙতে ভাঙতে শুধু prime না পাওয়া পর্যন্ত থামবে না।"
3. HCF (গ.সা.গু) = দুই সংখ্যার **কমন** prime গুলো (ছোট power)। LCM (ল.সা.গু) = **সবগুলো** prime (বড় power)। একটা Venn diagram এঁকে কমন prime মাঝখানে বসান — খুব সহজে বোঝে।

**দুর্বল ছাত্রের সাধারণ ভুল:** 1-কে prime বলা; HCF আর LCM উল্টে ফেলা। মনে করিয়ে দিন: HCF ছোট সংখ্যা, LCM বড় সংখ্যা।

**চেক প্রশ্ন:** (ক) 1 কি prime? → না, factor মাত্র একটা। (খ) 6 আর 8-এর LCM? → 24।
### Easy start
**In one line:** numbers belong to "families", and primes are the building blocks of all whole numbers.

**Think of it like LEGO:** every whole number can be built by multiplying prime "bricks" together. 12 = 2 × 2 × 3.

**Steps to find prime factors:**
1. Divide by the smallest prime that works (2, then 3, then 5, then 7…).
2. Keep dividing until you reach 1.
3. Write all the primes you used, multiplied together.

**Tiny example:** 18 ÷ 2 = 9, 9 ÷ 3 = 3, 3 ÷ 3 = 1 → \(18 = 2 \times 3 \times 3 = 2 \times 3^2\)

**Remember:** a prime has **exactly two** factors. 1 is **not** prime. HCF is **small** (shared), LCM is **large** (everything).


### Learn
Think of numbers as a **family tree**. Every family inside is part of the bigger family around it.

<figure class="fig"><svg viewBox="0 0 520 250" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="13"><rect x="5" y="5" width="510" height="240" rx="16" fill="#eef2ff" stroke="#6366f1"/><text x="20" y="28" font-weight="700" fill="#3730a3">Real numbers</text><rect x="20" y="40" width="330" height="195" rx="14" fill="#e0f2fe" stroke="#0284c7"/><text x="34" y="62" font-weight="700" fill="#075985">Rational: can be written as a/b</text><rect x="34" y="74" width="230" height="150" rx="12" fill="#dcfce7" stroke="#16a34a"/><text x="48" y="96" font-weight="700" fill="#166534">Integers ... −2, −1, 0, 1, 2 ...</text><rect x="48" y="108" width="190" height="104" rx="10" fill="#fef9c3" stroke="#ca8a04"/><text x="62" y="132" font-weight="700" fill="#854d0e">Natural numbers</text><text x="62" y="152" fill="#854d0e">1, 2, 3, 4, ...</text><text x="62" y="176" fill="#854d0e">primes, squares, cubes</text><text x="62" y="196" fill="#854d0e">live in here</text><text x="276" y="120" fill="#075985">0.75</text><text x="276" y="150" fill="#075985">−2/3</text><text x="276" y="180" fill="#075985">0.3̇</text><text x="370" y="70" font-weight="700" fill="#9f1239">Irrational</text><text x="370" y="100" fill="#9f1239">π</text><text x="370" y="130" fill="#9f1239">√2, √5</text><text x="370" y="160" fill="#9f1239">never-ending,</text><text x="370" y="178" fill="#9f1239">never-repeating</text><text x="370" y="196" fill="#9f1239">decimals</text></svg><figcaption>Every natural number is an integer, every integer is rational, and rational + irrational together make the real numbers.</figcaption></figure>

- **Natural numbers**: the counting numbers 1, 2, 3, … *(Teacher note: some books include 0; the 0580 syllabus does not define this, so don't build a question on it.)*
- **Integers**: whole numbers, positive, negative and zero: …, −2, −1, 0, 1, 2, …
- **Prime number**: has **exactly two** factors, 1 and itself. 2 is the only even prime. **1 is not prime** (it has only one factor).
- **Square numbers**: 1, 4, 9, 16, 25, … **Cube numbers**: 1, 8, 27, 64, 125, …
- **Rational**: can be written as a fraction \(\frac{a}{b}\) of integers (b ≠ 0). All terminating and recurring decimals are rational.
- **Irrational**: cannot be written as a fraction, e.g. \(\pi\), \(\sqrt{2}\), \(\sqrt{3}\). A square root of a non-square integer is irrational.
- **Factor** of n: divides n exactly. **Multiple** of n: in n's times table.
- **Reciprocal** of x is \(\frac{1}{x}\). Reciprocal of \(\frac{2}{3}\) is \(\frac{3}{2}\).
- **Prime factorisation** = writing a number as a product of primes, e.g. \(360 = 2^3 \times 3^2 \times 5\).
- **HCF** (highest common factor) and **LCM** (lowest common multiple) are found from prime factors.

### Key facts
- Primes below 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. [learn]
- **HCF** = multiply the primes they **share**, each to its **lowest** power. [learn]
- **LCM** = multiply **every** prime that appears, each to its **highest** power. [learn]
- Check: HCF × LCM = product of the two numbers (for two numbers).
- Answers in index form are acceptable when asked for "as a product of prime factors", e.g. \(2^3 \times 3^2 \times 5\).

### Worked examples
#### Example 1 — Prime factors, HCF and LCM (Paper 2 style)
(a) Write 84 and 90 as products of their prime factors. (b) Find the HCF and LCM of 84 and 90.
>>>
**(a)** Use a factor tree or repeated division:
\(84 = 2 \times 42 = 2 \times 2 \times 21 = 2^2 \times 3 \times 7\)
\(90 = 2 \times 45 = 2 \times 3 \times 15 = 2 \times 3^2 \times 5\)

**(b)** Shared primes: 2 and 3. Lowest powers: \(2^1\), \(3^1\).
HCF \(= 2 \times 3 = 6\)

LCM: all primes 2, 3, 5, 7 to highest powers: \(2^2 \times 3^2 \times 5 \times 7 = 4 \times 9 \times 35 = 1260\)

Check: \(6 \times 1260 = 7560 = 84 \times 90\) ✔

#### Example 2 — Real-life LCM
Bus A leaves every 12 minutes, bus B every 18 minutes. Both leave at 08 00. When do they next leave together?
>>>
"Next time together" means **LCM**.
\(12 = 2^2 \times 3\), \(18 = 2 \times 3^2\) → LCM \(= 2^2 \times 3^2 = 36\) minutes.
Next together at **08 36**.

### Practice
#### Q1 [2 marks]
From the list \(\sqrt{16},\ \frac{22}{7},\ \sqrt{7},\ 0.\dot{3},\ \pi,\ -5\) write down (a) the irrational numbers, (b) the integers.
>>>
(a) \(\sqrt{7}\) and \(\pi\). (Note \(\frac{22}{7}\) is rational — it is only an approximation of \(\pi\).)
(b) \(\sqrt{16} = 4\) and \(-5\).

#### Q2 [3 marks]
(a) Write 252 as a product of its prime factors. (b) Find the smallest positive integer k such that 252k is a square number.
>>>
(a) \(252 = 2 \times 126 = 2 \times 2 \times 63 = 2^2 \times 3^2 \times 7\)
(b) For a square, every prime power must be even. \(2^2\) ✔, \(3^2\) ✔, \(7^1\) ✘ → multiply by 7.
**k = 7** (252 × 7 = 1764 = 42²).

#### Q3 [2 marks]
Write the number 3 040 006 in words, and write the reciprocal of 0.25.
>>>
Three million, forty thousand and six.
\(0.25 = \frac{1}{4}\), so its reciprocal is **4**.

### Common mistakes
- Saying 1 is prime. It has only one factor.
- Mixing up HCF (shared, lowest powers — a *smaller* number) with LCM (everything, highest powers — a *bigger* number).
- Thinking \(\frac{22}{7}\) is irrational because it is "like π".
- Leaving a composite number (like 9 or 15) inside a "prime factorisation".

### Teacher tip
Play "**Prime or not?**" for 2 minutes at the start: you say a number, he says prime/not and gives a factor. For HCF/LCM, draw a **Venn diagram of prime factors**: shared primes go in the overlap. HCF = product of the overlap, LCM = product of everything. This links nicely to topic 1.2 Sets.

### Quiz
? Which of these is a prime number?
- 21
- 27
+ 29
- 33
= 29 has only two factors, 1 and 29. 21 = 3×7, 27 = 3³, 33 = 3×11.
? Which number is irrational?
- \(\sqrt{49}\)
- \(0.\dot{1}\dot{2}\)
+ \(\sqrt{12}\)
- \(\frac{5}{8}\)
= 12 is not a square number, so \(\sqrt{12}\) is irrational. Recurring decimals are rational.
? The LCM of 8 and 12 is
- 4
+ 24
- 48
- 96
= \(8 = 2^3\), \(12 = 2^2 \times 3\). LCM \(= 2^3 \times 3 = 24\).

## m1.2 Sets

### Teacher guide (বাংলা)
**সহজ কথায়:** Set মানে কিছু জিনিসের দল। Venn diagram-এ প্রতিটা বৃত্ত একটা দল, আর বাইরের আয়তক্ষেত্র (ℰ) হলো "সবাই"।

**বাস্তব উদাহরণ:** ক্লাসের সবাই = ℰ। যারা ক্রিকেট খেলে = বৃত্ত C, যারা ফুটবল খেলে = বৃত্ত F। দুইটাই খেলে যারা = মাঝখানের অংশ **∩ (intersection)**। যে কোনো একটা খেলে = **∪ (union)**। কোনোটাই খেলে না = বৃত্তের বাইরে।

**ক্লাসে যেভাবে বোঝাবেন:**
1. ∩ কে বলুন "**AND** — দুই দলেই আছে", ∪ কে বলুন "**OR** — অন্তত একটা দলে আছে"। চিহ্ন মনে রাখার কৌশল: ∪ দেখতে বাটির মতো — সবাইকে ধরে রাখে।
2. A′ মানে "A-তে নেই" — বৃত্তের বাইরের সব।
3. সংখ্যা বসানোর নিয়ম: সবসময় **মাঝখান থেকে শুরু**, তারপর "শুধু A", "শুধু B", শেষে বাইরে।

**দুর্বল ছাত্রের সাধারণ ভুল:** A-এর মোট সংখ্যা (যেমন 18) সরাসরি "শুধু A"-তে বসিয়ে দেয়। আগে মাঝের সংখ্যা বিয়োগ করতে হবে।

**চেক প্রশ্ন:** 20 জনের মধ্যে 12 জন চা, 10 জন কফি, 5 জন দুটোই খায়। কেউ কোনোটা খায় না — কতজন? → 12 + 10 − 5 = 17, তাই 3 জন।
### Easy start
**In one line:** a set is a group of things; a Venn diagram shows who is in which group.

**Think of it like friend groups:** circle A = students who play cricket, circle B = students who play football. The overlap = students who play **both**.

**Steps to fill a Venn diagram:**
1. Put the "both" number in the **middle** first.
2. Fill "A only" and "B only" (subtract the middle).
3. Put the "neither" number **outside** the circles.

**Tiny example:** 10 like tea, 7 like coffee, 3 like both → tea only 7, coffee only 4, both 3.

**Remember:** ∩ = **AND** (in both). ∪ = **OR** (in either) — ∪ looks like a cup that holds everything.


### Learn
A **set** is a collection of objects (elements). Cambridge uses this notation — he must know every symbol:

| Notation | Meaning |
|---|---|
| \(\mathscr{E}\) | universal set (everything we are talking about) |
| \(n(A)\) | number of elements in A |
| \(x \in A\) / \(x \notin A\) | x is / is not an element of A |
| \(A'\) | complement: elements **not** in A |
| \(A \cup B\) | union: in A **or** B (or both) |
| \(A \cap B\) | intersection: in A **and** B |
| \(A \subseteq B\) / \(A \nsubseteq B\) | A is / is not a subset of B |
| \(\varnothing\) | the empty set |

Set-builder notation: \(A = \{x : x \text{ is a natural number}\}\), \(C = \{x : 2 \le x \le 5\}\).

<figure class="fig"><svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="13"><rect x="5" y="5" width="250" height="150" fill="#f8fafc" stroke="#334155"/><text x="14" y="24" font-weight="700">ℰ</text><circle cx="100" cy="85" r="52" fill="#60a5fa" fill-opacity=".45" stroke="#1d4ed8"/><circle cx="160" cy="85" r="52" fill="#f472b6" fill-opacity=".45" stroke="#be185d"/><text x="70" y="60">A</text><text x="180" y="60">B</text><text x="130" y="178" text-anchor="middle" font-weight="700">A ∩ B = overlap only</text><rect x="265" y="5" width="250" height="150" fill="#fde68a" stroke="#334155"/><text x="274" y="24" font-weight="700">ℰ</text><circle cx="360" cy="85" r="52" fill="#fff" stroke="#1d4ed8"/><circle cx="420" cy="85" r="52" fill="#fff" fill-opacity=".6" stroke="#be185d"/><text x="330" y="60">A</text><text x="440" y="60">B</text><text x="390" y="178" text-anchor="middle" font-weight="700">(A ∪ B)′ = shaded outside</text><text x="260" y="210" text-anchor="middle" fill="#475569">Shade carefully: read the symbol, then decide which regions are included.</text></svg><figcaption>Intersection vs the complement of a union.</figcaption></figure>

**How to fill a Venn diagram with numbers:** always start from the **middle** (the intersection) and work outwards, then put the "neither" number outside the circles. All regions must add up to \(n(\mathscr{E})\).

### Key facts
- Venn diagrams in 0580 are limited to **two or three** sets. [learn]
- \(n(A \cup B) = n(A) + n(B) - n(A \cap B)\) — useful check, not a formula you are given. [learn]
- \(A \cap B\) is always a subset of A and of B.
- "Neither A nor B" is \((A \cup B)'\).

### Worked examples
#### Example 1 — Two-set problem
In a class of 30 students, 18 study Physics (P), 14 study Biology (B) and 5 study neither. How many study both?
>>>
Let x = number studying both. Students in at least one subject: \(30 - 5 = 25\).
\(n(P) + n(B) - x = 25 \Rightarrow 18 + 14 - x = 25 \Rightarrow x = 7\).
Venn: P only = 11, both = 7, B only = 7, outside = 5. Check: 11 + 7 + 7 + 5 = 30 ✔

#### Example 2 — Listing elements
\(\mathscr{E} = \{x : x \text{ is an integer}, 1 \le x \le 12\}\), A = {multiples of 3}, B = {factors of 12}. List (a) \(A \cap B\), (b) \(A' \cap B\), (c) find \(n(A \cup B)\).
>>>
A = {3, 6, 9, 12}, B = {1, 2, 3, 4, 6, 12}
(a) \(A \cap B = \{3, 6, 12\}\)
(b) In B but not in A: \(\{1, 2, 4\}\)
(c) \(A \cup B = \{1, 2, 3, 4, 6, 9, 12\}\), so \(n(A \cup B) = 7\).

### Practice
#### Q1 [1 mark]
\(\mathscr{E} = \{a, b, c, d, e, f\}\), \(P = \{a, c, e\}\). List \(P'\).
>>>
\(P' = \{b, d, f\}\)

#### Q2 [3 marks]
40 people were asked about tea (T) and coffee (C). 23 like tea, 21 like coffee, 9 like both. (a) How many like neither? (b) Find \(n(T \cap C')\).
>>>
(a) \(n(T \cup C) = 23 + 21 - 9 = 35\). Neither \(= 40 - 35 =\) **5**.
(b) \(T \cap C'\) = tea but not coffee \(= 23 - 9 =\) **14**.

#### Q3 [2 marks]
Three sets A, B, C: describe in words the region \(A \cap B \cap C'\), and say whether \(\{2\} \subseteq \{x : x \text{ is prime}\}\) is true.
>>>
Elements in A **and** in B but **not** in C. True — 2 is prime, so the set {2} is a subset of the primes.

### Common mistakes
- Putting the total for A (e.g. 18) inside "A only". Subtract the overlap first.
- Forgetting the region outside all circles.
- Writing \(n(A) = \{3, 6, 9\}\) — n(A) is a **number** (3), not a list.
- Confusing \(\in\) (an element belongs to a set) with \(\subseteq\) (a set is inside a set).

### Teacher tip
Give him three coloured pens. For each symbol, he shades a blank Venn diagram (A′, A ∪ B, A ∩ B′, (A ∩ B)′ …). Ten diagrams in 10 minutes builds fluency fast. Then do a three-set word problem, always "middle first".

### Quiz
? If n(A) = 12, n(B) = 9 and n(A ∩ B) = 4, then n(A ∪ B) =
- 25
+ 17
- 21
- 13
= 12 + 9 − 4 = 17.
? Which region is "in B but not in A"?
- \(A \cap B\)
- \(A' \cap B'\)
+ \(A' \cap B\)
- \(A \cup B'\)
= Not in A gives \(A'\); "and in B" means intersect with B.
? \(\varnothing\) means
- zero
+ the empty set
- the universal set
- the complement
= \(\varnothing\) is the set with no elements.

## m1.3 Powers and roots

### Teacher guide (বাংলা)
**সহজ কথায়:** Square (বর্গ) মানে একই সংখ্যা দুইবার গুণ; cube (ঘন) মানে তিনবার। Root (মূল) হলো উল্টো কাজ — "কোন সংখ্যাকে নিজের সাথে গুণ করলে এটা হয়?"

**বাস্তব উদাহরণ:** একটা বর্গাকার ঘরের মেঝে 49 বর্গমিটার হলে এক পাশ কত? → √49 = 7 মিটার। একটা ঘনক বাক্সে 27টা ছোট কিউব থাকলে প্রতি পাশে কয়টা? → ∛27 = 3।

**ক্লাসে যেভাবে বোঝাবেন:**
1. খাতায় ডট দিয়ে 1, 4, 9, 16 আঁকুন — দেখান কেন এগুলোকে "square number" বলে (আসলেই বর্গ তৈরি হয়)।
2. 1–15 পর্যন্ত বর্গ আর 1, 2, 3, 4, 5, 10-এর ঘন মুখস্থ করাতে হবে (Paper 2-এ calculator নেই)। প্রতিদিন ১ মিনিটের মুখে মুখে টেস্ট নিন।
3. দশমিকের root: 0.09 = 9/100, তাই √ = 3/10 = 0.3।

**দুর্বল ছাত্রের সাধারণ ভুল:** 2³ = 6 লিখে ফেলে (2 × 3 করে)। বলুন "power মানে কতবার গুণ, গুণফল নয়।"

**চেক প্রশ্ন:** 13² = ? → 169। √0.16 = ? → 0.4।
### Easy start
**In one line:** a square multiplies a number by itself; a root undoes it.

**Think of it like tiles:** 5² means a square of 5 × 5 = 25 tiles. √25 asks "how long is each side?" → 5.

**Steps:**
1. Square: number × number. Cube: number × number × number.
2. Square root: find the number that multiplies by itself to give you the target.
3. Check by squaring your answer.

**Tiny example:** \(4^3 = 4 \times 4 \times 4 = 64\), so \(\sqrt[3]{64} = 4\).

**Remember:** \(2^3\) is 8, **not** 6. Learn squares up to 15² = 225 by heart.


### Learn
- \(5^2\) "five squared" \(= 25\); \(\sqrt{25} = 5\) (the positive square root).
- \(4^3\) "four cubed" \(= 64\); \(\sqrt[3]{64} = 4\). Cube roots of negatives exist: \(\sqrt[3]{-8} = -2\).
- Other powers/roots: \(2^5 = 32\), \(\sqrt[4]{81} = 3\).
- In Paper 2 he must do these **without a calculator**, so recall is essential.

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| n² | 1 | 4 | 9 | 16 | 25 | 36 | 49 | 64 | 81 | 100 | 121 | 144 | 169 | 196 | 225 |

| n | 1 | 2 | 3 | 4 | 5 | 10 |
|---|---|---|---|---|---|---|
| n³ | 1 | 8 | 27 | 64 | 125 | 1000 |

### Key facts
- Recall squares of 1 to 15 and their square roots. [learn]
- Recall cubes of 1, 2, 3, 4, 5 and 10 and their cube roots. [learn]
- \((-3)^2 = 9\) but \(-3^2 = -9\) (the power is done before the minus sign).
- \(\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}\), e.g. \(\sqrt{900} = \sqrt{9}\times\sqrt{100} = 30\).

### Worked examples
#### Example 1 — Non-calculator
Work out (a) \(\sqrt{0.09}\) (b) \(\sqrt[3]{0.008}\) (c) \(\sqrt{1\tfrac{9}{16}}\)
>>>
(a) \(0.09 = \frac{9}{100}\), so \(\sqrt{0.09} = \frac{3}{10} = 0.3\)
(b) \(0.008 = \frac{8}{1000}\), so \(\sqrt[3]{0.008} = \frac{2}{10} = 0.2\)
(c) \(1\tfrac{9}{16} = \frac{25}{16}\), so the root is \(\frac{5}{4} = 1\tfrac{1}{4}\)

#### Example 2 — Between which integers?
Between which two consecutive integers does \(\sqrt{130}\) lie?
>>>
\(11^2 = 121 < 130 < 144 = 12^2\), so \(11 < \sqrt{130} < 12\).

### Practice
#### Q1 [2 marks]
Work out \(2^3 + 3^2 - \sqrt{169}\).
>>>
\(8 + 9 - 13 = 4\)

#### Q2 [1 mark]
Find the value of \((-2)^5\).
>>>
\(-2 \times -2 \times -2 \times -2 \times -2 = -32\) (odd power of a negative is negative).

#### Q3 [2 marks]
A square has area 1.44 m². Find its perimeter.
>>>
Side \(= \sqrt{1.44} = 1.2\) m (since \(12^2 = 144\)). Perimeter \(= 4 \times 1.2 = 4.8\) m.

### Common mistakes
- \(2^3 = 6\) (multiplying base by power instead of repeated multiplication).
- \(\sqrt{0.4} = 0.2\) ✘ — check by squaring: \(0.2^2 = 0.04\).
- Forgetting that \(\sqrt{\ }\) on its own means the positive root.

### Teacher tip
Make a 60-second "squares and cubes sprint" card. Time him every lesson for two weeks and plot his time — he will see the improvement, which builds motivation.

### Quiz
? \(\sqrt{196} =\)
- 13
+ 14
- 16
- 98
= \(14^2 = 196\).
? \(\sqrt[3]{125} + 10^3 =\)
+ 1005
- 1015
- 130
- 1025
= \(5 + 1000 = 1005\).
? \(\sqrt{0.16} =\)
- 0.04
- 0.08
+ 0.4
- 4
= \(0.4^2 = 0.16\).

## m1.4 Fractions, decimals and percentages

### Teacher guide (বাংলা)
**সহজ কথায়:** ভগ্নাংশ, দশমিক আর শতকরা — তিনটা একই জিনিস, শুধু তিন রকম পোশাকে। ½ = 0.5 = 50%।

**বাস্তব উদাহরণ:** একটা পিৎজা 4 টুকরো, 3 টুকরো খেলে → ¾ খাওয়া হলো = 0.75 = 75%। দোকানে "25% ছাড়" মানে দামের ¼ কম।

**ক্লাসে যেভাবে বোঝাবেন:**
1. ত্রিভুজ কার্ড আঁকুন: কোণায় F, D, %। F→D: উপরেরটাকে নিচেরটা দিয়ে ভাগ। D→%: ×100।
2. Recurring decimal (আবৃত্ত দশমিক) → fraction: "কয়টা অঙ্ক ঘুরছে? 1টা হলে ×10, 2টা হলে ×100।" তারপর দুই লাইন বিয়োগ করলে লেজটা কেটে যায়।
3. সবসময় ভগ্নাংশ লঘিষ্ঠ আকারে (simplest form) দিতে হবে।

**দুর্বল ছাত্রের সাধারণ ভুল:** 0.5%-কে অর্ধেক ভাবা (আসলে অর্ধেক = 50%)। আর recurring বিয়োগে লাইন মেলাতে ভুল।

**চেক প্রশ্ন:** ⅗ কে % এ? → 60%। \(0.\dot{4}\) ভগ্নাংশে? → 4/9।
### Easy start
**In one line:** fractions, decimals and percentages are three ways to write the same amount.

**Think of it like money:** half a dollar = $0.50 = 50 cents out of 100 = 50%.

**Steps:**
1. Fraction → decimal: top ÷ bottom.
2. Decimal → percentage: × 100.
3. Percentage → fraction: put over 100 and simplify.

**Tiny example:** \(\frac{3}{4} = 3 \div 4 = 0.75 = 75\%\)

**Remember:** "per cent" means "out of 100". For repeating decimals: 1 repeating digit → ×10, 2 repeating digits → ×100, then subtract.


### Learn
Fractions, decimals and percentages are **three ways to write the same amount**.

| Fraction | Decimal | Percentage |
|---|---|---|
| \(\frac{1}{2}\) | 0.5 | 50% |
| \(\frac{1}{4}\) | 0.25 | 25% |
| \(\frac{3}{4}\) | 0.75 | 75% |
| \(\frac{1}{5}\) | 0.2 | 20% |
| \(\frac{1}{8}\) | 0.125 | 12.5% |
| \(\frac{1}{3}\) | \(0.\dot{3}\) | \(33\tfrac{1}{3}\)% |

- Fraction → decimal: divide top by bottom.
- Decimal → percentage: × 100.
- **Proper fraction** (top < bottom), **improper fraction** (top ≥ bottom), **mixed number** \(2\tfrac{1}{3}\).
- **Recurring decimal → fraction** (algebra method). Example: \(x = 0.\dot{2}\dot{7}\)
\[100x = 27.\dot{2}\dot{7}, \quad 100x - x = 27, \quad x = \tfrac{27}{99} = \tfrac{3}{11}\]
Multiply by 10 for 1 repeating digit, 100 for 2 repeating digits, 1000 for 3.

### Key facts
- Fractions must be given in **simplest form** unless told otherwise. [learn]
- Dot notation: \(0.\dot{1}\dot{2} = 0.121212…\); \(0.1\dot{2} = 0.1222…\); \(0.\dot{1}2\dot{3} = 0.123123…\)
- A fraction in simplest form gives a terminating decimal only if the denominator's prime factors are 2s and/or 5s.

### Worked examples
#### Example 1 — Recurring with a non-repeating digit
Write \(0.4\dot{5}\) as a fraction in its simplest form.
>>>
\(x = 0.4555…\)
\(10x = 4.555…\) and \(100x = 45.555…\)
\(100x - 10x = 45.555… - 4.555… = 41\)
\(90x = 41 \Rightarrow x = \frac{41}{90}\)

#### Example 2 — Ordering mixed forms
Write in order, smallest first: \(\frac{5}{8}\), 0.6, 62%, \(\frac{2}{3}\).
>>>
Convert all to decimals: \(\frac{5}{8} = 0.625\), 0.6, 62% = 0.62, \(\frac{2}{3} = 0.666…\)
Order: **0.6, 62%, \(\frac{5}{8}\), \(\frac{2}{3}\)**

### Practice
#### Q1 [2 marks]
Write \(0.\dot{3}\dot{6}\) as a fraction in its simplest form.
>>>
\(x = 0.3636…\), \(100x = 36.3636…\), \(99x = 36\), \(x = \frac{36}{99} = \frac{4}{11}\).

#### Q2 [1 mark]
Write 0.035 as a percentage.
>>>
\(0.035 \times 100 = 3.5\%\)

#### Q3 [2 marks]
Show that \(0.1\dot{6} = \frac{1}{6}\).
>>>
\(x = 0.1666…\), \(10x = 1.666…\), \(100x = 16.666…\)
\(100x - 10x = 15 \Rightarrow 90x = 15 \Rightarrow x = \frac{15}{90} = \frac{1}{6}\) ✔ (every step shown, as required by "show that").

### Common mistakes
- Writing 0.5% for one-half (it is 50%).
- Subtracting the wrong multiples in recurring-decimal algebra — line the repeating parts up so they cancel exactly.
- Not simplifying \(\frac{36}{99}\).

### Teacher tip
Use a "**triangle conversion card**" with F, D, % at the corners and the operation on each edge. For recurring decimals, teach him to say aloud "how many digits repeat? — that's how many zeros".

### Quiz
? \(\frac{3}{8}\) as a decimal is
- 0.38
+ 0.375
- 0.83
- 0.3125
= \(3 \div 8 = 0.375\).
? \(0.\dot{7}\) as a fraction is
- \(\frac{7}{10}\)
- \(\frac{7}{100}\)
+ \(\frac{7}{9}\)
- \(\frac{77}{100}\)
= \(10x - x = 7\), so \(x = \frac{7}{9}\).
? Which is largest?
- 0.7
- 69%
+ \(\frac{5}{7}\)
- \(\frac{7}{10}\)
= \(\frac{5}{7} \approx 0.714\), larger than 0.7 and 0.69.

## m1.5 Ordering

### Teacher guide (বাংলা)
**সহজ কথায়:** ছোট থেকে বড় সাজাতে হলে সবগুলোকে **একই রূপে** আনতে হবে (সাধারণত দশমিক)। তারপর তুলনা করে **প্রশ্নে যেভাবে ছিল সেভাবেই** উত্তর লিখতে হবে।

**বাস্তব উদাহরণ:** তাপমাত্রা −8°C আর −3°C — কোনটা বেশি ঠান্ডা? −8। সংখ্যারেখায় যত বামে, তত ছোট।

**ক্লাসে যেভাবে বোঝাবেন:**
1. মেঝেতে বা খাতায় বড় সংখ্যারেখা আঁকুন; কার্ডে লেখা সংখ্যা ছাত্র নিজে বসাক।
2. দশমিক তুলনা: বাম থেকে ঘর ধরে ধরে। 0.305 আর 0.35 → দশমাংশ সমান (3), শতাংশে 0 বনাম 5 → 0.35 বড়।
3. চিহ্ন: < এর খোলা মুখ সবসময় বড় সংখ্যার দিকে — "কুমির বড় খাবার খায়।"

**দুর্বল ছাত্রের সাধারণ ভুল:** 0.25-কে 0.3 থেকে বড় ভাবে কারণ "25 > 3"। দশমিকের পর শূন্য বসিয়ে সমান লম্বা করুন: 0.25 vs 0.30।

**চেক প্রশ্ন:** কোনটা বড়: ⅔ না 0.6? → ⅔ (0.666…)।
### Easy start
**In one line:** to put numbers in order, change them all to decimals first, then compare.

**Think of it like a number line:** further right = bigger, further left = smaller. −8 is to the left of −3, so −8 is smaller.

**Steps:**
1. Change every number to a decimal.
2. Give them the same number of decimal places (add zeros): 0.3 → 0.30.
3. Compare, then write the answer using the **original** numbers.

**Tiny example:** \(\frac{1}{2}\), 0.45, 48% → 0.50, 0.45, 0.48 → order: 0.45, 48%, \(\frac{1}{2}\).

**Remember:** the open mouth of < and > faces the **bigger** number.


### Learn
- Symbols: \(=\) equal, \(\ne\) not equal, \(<\) less than, \(>\) greater than, \(\le\) less than or equal to, \(\ge\) greater than or equal to.
- Memory trick: the symbol's **open mouth faces the bigger number**.
- To order mixed numbers: convert everything to the **same form** (usually decimals), compare, then write the answer **in the original form**.
- Negative numbers: −8 < −3 (further left on the number line is smaller).

### Key facts
- Always write the final list using the numbers **as given** in the question. [learn]
- For decimals, compare place value from the left: 0.305 < 0.35 because 0 hundredths < 5 hundredths.

### Worked examples
#### Example 1
Write these in order, starting with the smallest: \(-0.5,\ -\frac{3}{4},\ 0.05,\ -\frac{1}{3}\)
>>>
Decimals: −0.5, −0.75, 0.05, −0.333…
Order: \(-\frac{3}{4},\ -0.5,\ -\frac{1}{3},\ 0.05\)

#### Example 2
Insert \(<\), \(>\) or \(=\): (a) \(2^5 \ \square\ 5^2\) (b) \(0.4 \ \square\ \frac{2}{5}\)
>>>
(a) \(32 > 25\), so \(2^5 > 5^2\). (b) \(\frac{2}{5} = 0.4\), so \(=\).

### Practice
#### Q1 [2 marks]
Order, largest first: 3.03, 3.3, 3.033, \(3\tfrac{1}{30}\).
>>>
\(3\tfrac{1}{30} = 3.0333…\). Largest first: **3.3, \(3\tfrac{1}{30}\), 3.033, 3.03**.

#### Q2 [1 mark]
Write down an integer n such that \(-4 < n \le -3\).
>>>
\(n = -3\) (−4 is not allowed because of the strict "<").

### Common mistakes
- Thinking 0.25 > 0.3 because "25 > 3".
- Thinking −8 > −3.
- Leaving the answer in converted decimals instead of the original numbers.

### Teacher tip
Draw a long number line on paper and ask him to place cards (fractions, decimals, negatives). Physically placing numbers fixes most ordering misconceptions.

### Quiz
? Which statement is true?
- \(-6 > -2\)
+ \(0.3 > 0.29\)
- \(\frac{1}{3} = 0.3\)
- \(3^2 < 2^3\)
= 0.30 > 0.29. The others are false.
? The smallest of 0.07, 0.7%, \(\frac{7}{1000}\times 2\), 0.0071 is
- 0.07
+ 0.7%
- \(\frac{7}{1000}\times 2\)
- 0.0071
= 0.7% = 0.007; 0.014; 0.0071; 0.07. Smallest is 0.007.

## m1.6 The four operations

### Teacher guide (বাংলা)
**সহজ কথায়:** যোগ, বিয়োগ, গুণ, ভাগ — কোনটা আগে করতে হয় তার নিয়ম আছে: **BIDMAS** (Brackets → Indices → Division/Multiplication → Addition/Subtraction)। ভগ্নাংশের নিয়ম: যোগ-বিয়োগে হর সমান করো, গুণে উপর-উপর নিচ-নিচ, ভাগে দ্বিতীয়টা উল্টে গুণ।

**বাস্তব উদাহরণ:** বাজারে 3টা আম (প্রতিটা 20 টাকা) আর 1টা কলা 10 টাকা: 3 × 20 + 10 = 70 টাকা। আগে যোগ করলে (3 × 30 = 90) ভুল হবে — এভাবে BIDMAS-এর দরকার বোঝান।

**ক্লাসে যেভাবে বোঝাবেন:**
1. ভাগের নিয়ম "Keep – Change – Flip" (রাখো – চিহ্ন বদলাও – উল্টাও) বলে বলে করান।
2. Mixed number (যেমন 2¼) আগে improper fraction (9/4) বানাতে হবে।
3. ঋণাত্মক: একই চিহ্ন গুণ/ভাগ = ধনাত্মক, ভিন্ন চিহ্ন = ঋণাত্মক। "শত্রুর শত্রু বন্ধু" — এই গল্পটা কাজে দেয়।

**দুর্বল ছাত্রের সাধারণ ভুল:** ½ + ⅓ = 2/5 লেখা (উপর-নিচ যোগ)। পিৎজার ছবি এঁকে দেখান কেন ভুল।

**চেক প্রশ্ন:** ¾ ÷ ½ = ? → 3/2। 5 + 2 × 3 = ? → 11।
### Easy start
**In one line:** follow BIDMAS, and use simple rules for fractions.

**Think of it like getting dressed:** socks before shoes — brackets before powers, before × ÷, before + −.

**Steps for fractions:**
1. **Add/subtract:** make the bottoms the same, then add the tops.
2. **Multiply:** top × top, bottom × bottom.
3. **Divide:** Keep the first, Change ÷ to ×, Flip the second.

**Tiny example:** \(\frac{1}{2} \div \frac{1}{4} = \frac{1}{2} \times \frac{4}{1} = 2\) — there are two quarters in a half!

**Remember:** same signs → positive, different signs → negative (for × and ÷).


### Learn
**Order of operations** — brackets, then powers/roots, then × and ÷ (left to right), then + and − (left to right). Many students know it as **BIDMAS**.

**Fractions without a calculator**
- Add/subtract: common denominator. \(\frac{2}{3} + \frac{1}{4} = \frac{8}{12} + \frac{3}{12} = \frac{11}{12}\)
- Multiply: top × top, bottom × bottom (cancel first). \(\frac{4}{9} \times \frac{3}{8} = \frac{1}{6}\)
- Divide: **keep, change, flip**. \(\frac{3}{5} \div \frac{9}{10} = \frac{3}{5} \times \frac{10}{9} = \frac{2}{3}\)
- Mixed numbers: change to improper fractions first.

**Negatives**: same signs → positive; different signs → negative (for × and ÷).

**Decimals without a calculator**: \(0.3 \times 0.04\): do \(3 \times 4 = 12\), count decimal places (1 + 2 = 3) → 0.012. For \(4.2 \div 0.06\): multiply both by 100 → \(420 \div 6 = 70\).

### Key facts
- Paper 2 tests these skills with **no calculator** — he must show the fraction steps. [learn]
- Final fraction answers in simplest form; mixed numbers are fine unless a form is requested.

### Worked examples
#### Example 1 — Mixed numbers (Paper 2)
Work out \(2\tfrac{1}{4} \div 1\tfrac{1}{8}\), giving your answer in its simplest form.
>>>
\(2\tfrac{1}{4} = \frac{9}{4}\), \(1\tfrac{1}{8} = \frac{9}{8}\)
\(\frac{9}{4} \div \frac{9}{8} = \frac{9}{4} \times \frac{8}{9} = \frac{72}{36} = 2\)

#### Example 2 — Order of operations
Work out \(12 - 3 \times (5 - 7)^2 \div 6\).
>>>
Brackets: \(5 - 7 = -2\). Power: \((-2)^2 = 4\).
\(3 \times 4 = 12\), \(12 \div 6 = 2\). Then \(12 - 2 = 10\).

### Practice
#### Q1 [2 marks]
Work out \(\frac{5}{6} - \frac{3}{8}\).
>>>
LCM of 6 and 8 is 24: \(\frac{20}{24} - \frac{9}{24} = \frac{11}{24}\)

#### Q2 [2 marks]
Work out \(1\tfrac{2}{3} \times 2\tfrac{1}{10}\).
>>>
\(\frac{5}{3} \times \frac{21}{10} = \frac{105}{30} = \frac{7}{2} = 3\tfrac{1}{2}\)

#### Q3 [2 marks]
The temperature at 6 am was −7 °C. By noon it rose by 12 °C, then fell by 9 °C by midnight. Find the midnight temperature.
>>>
\(-7 + 12 - 9 = -4\) °C

#### Q4 [1 mark]
Work out \(0.6 \div 0.002\).
>>>
Multiply both by 1000: \(600 \div 2 = 300\).

### Common mistakes
- Adding fractions by adding tops and bottoms: \(\frac{1}{2} + \frac{1}{3} \ne \frac{2}{5}\).
- Doing \(12 - 3\) first in Example 2 (ignoring order of operations).
- Flipping the **first** fraction when dividing.

### Teacher tip
Ask him to **explain** each step aloud ("why did you flip?"). If he can teach it back, it is secure. Use the starter slot for 3 fraction questions every lesson for a fortnight.

### Quiz
? \(\frac{2}{3} \div \frac{4}{9} =\)
- \(\frac{8}{27}\)
+ \(\frac{3}{2}\)
- \(\frac{2}{3}\)
- \(\frac{6}{12}\)
= \(\frac{2}{3} \times \frac{9}{4} = \frac{18}{12} = \frac{3}{2}\).
? \(-24 \div (-3) \times 2 =\)
- −16
- 4
+ 16
- −4
= \(-24 \div -3 = 8\); \(8 \times 2 = 16\).
? \(0.2 \times 0.03 =\)
- 0.06
+ 0.006
- 0.0006
- 0.6
= \(2 \times 3 = 6\) with 3 decimal places → 0.006.

## m1.7 Indices I

### Teacher guide (বাংলা)
**সহজ কথায়:** Index (সূচক/power) বলে কতবার গুণ করতে হবে। নিয়মগুলো সব এক কথা থেকে আসে: \(2^3 = 2 \times 2 \times 2\)।

**বাস্তব উদাহরণ:** একটা গুজব প্রতি ঘণ্টায় দ্বিগুণ মানুষ জানে — 1 ঘণ্টা পরে 2, 2 ঘণ্টা পরে 4 = 2², 3 ঘণ্টা পরে 8 = 2³।

**ক্লাসে যেভাবে বোঝাবেন:**
1. **গুণ → power যোগ:** \(2^2 \times 2^3\) = (2×2)×(2×2×2) = \(2^5\)। লিখে লিখে দেখান, তারপর নিয়ম বলুন।
2. **Zero ও negative:** টেবিল বানান: 2³=8, 2²=4, 2¹=2, 2⁰=?, 2⁻¹=? — প্রতিবার অর্ধেক হচ্ছে, তাই 2⁰ = 1, 2⁻¹ = ½। ছাত্র নিজে আবিষ্কার করবে।
3. **ভগ্নাংশ power:** নিচের সংখ্যা = root, উপরেরটা = power। "আগে root, পরে power" — ছোট সংখ্যা নিয়ে কাজ সহজ।

**দুর্বল ছাত্রের সাধারণ ভুল:** negative power দেখে উত্তর negative দেয়। বলুন "negative power মানে উল্টে দাও (reciprocal), মাইনাস না।"

**চেক প্রশ্ন:** 5⁻² = ? → 1/25। 27^(1/3) = ? → 3।
### Easy start
**In one line:** a power tells you how many times to multiply a number by itself.

**Think of it like doubling:** \(2^1 = 2,\ 2^2 = 4,\ 2^3 = 8\). Going down, halve each time: \(2^0 = 1,\ 2^{-1} = \frac{1}{2}\).

**Steps (the three main rules):**
1. Multiply → **add** the powers: \(a^2 \times a^3 = a^5\)
2. Divide → **subtract** the powers: \(a^5 \div a^2 = a^3\)
3. Power of a power → **multiply**: \((a^2)^3 = a^6\)

**Tiny example:** \(9^{\frac{1}{2}} = \sqrt{9} = 3\); \(8^{\frac{2}{3}}\) → cube root 2, then square → 4.

**Remember:** a negative power means "flip it", **not** "make it negative": \(4^{-1} = \frac{1}{4}\).


### Learn
An index (power) tells you how many times the base is multiplied by itself.

| Law | Example |
|---|---|
| \(a^m \times a^n = a^{m+n}\) | \(2^3 \times 2^4 = 2^7\) |
| \(a^m \div a^n = a^{m-n}\) | \(2^3 \div 2^4 = 2^{-1}\) |
| \((a^m)^n = a^{mn}\) | \((2^3)^2 = 2^6\) |
| \(a^0 = 1\) | \(7^0 = 1\) |
| \(a^{-n} = \frac{1}{a^n}\) | \(7^{-2} = \frac{1}{49}\) |
| \(a^{\frac{1}{n}} = \sqrt[n]{a}\) | \(27^{\frac{1}{3}} = 3\) |
| \(a^{\frac{m}{n}} = (\sqrt[n]{a})^m\) | \(8^{\frac{2}{3}} = (\sqrt[3]{8})^2 = 4\) |

**Fractional index method — "root first, then power"**: smaller numbers, easier mental maths.

### Key facts
- All index laws must be memorised — none are on the formula sheet. [learn]
- Negative index → reciprocal (it does **not** make the answer negative).
- \(\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n}\)

### Worked examples
#### Example 1
Find the value of (a) \(16^{-\frac{1}{2}}\) (b) \(\left(\frac{27}{8}\right)^{-\frac{2}{3}}\)
>>>
(a) \(16^{\frac{1}{2}} = 4\), so \(16^{-\frac{1}{2}} = \frac{1}{4}\)
(b) Flip: \(\left(\frac{8}{27}\right)^{\frac{2}{3}}\). Cube root: \(\frac{2}{3}\). Square: \(\frac{4}{9}\).

#### Example 2
Write \(\frac{2^5 \times 2^{-3}}{2^6}\) as a single power of 2, and as a fraction.
>>>
\(2^{5 + (-3) - 6} = 2^{-4} = \frac{1}{16}\)

### Practice
#### Q1 [1 mark]
Find the value of \(5^0 + 5^{-1}\).
>>>
\(1 + \frac{1}{5} = 1\tfrac{1}{5}\)

#### Q2 [2 marks]
Find the value of \(32^{\frac{3}{5}}\).
>>>
\(\sqrt[5]{32} = 2\), \(2^3 = 8\).

#### Q3 [2 marks]
Find n if \(3^n = \frac{1}{81}\).
>>>
\(81 = 3^4\), so \(\frac{1}{81} = 3^{-4}\). **n = −4**.

### Common mistakes
- \(2^3 \times 2^4 = 4^7\) (multiplying the bases) — the base stays the same.
- \(5^{-1} = -5\) ✘ — it is \(\frac{1}{5}\).
- \(9^{\frac{1}{2}} = 4.5\) ✘ — it is \(\sqrt{9} = 3\).

### Teacher tip
Derive \(a^0 = 1\) and \(a^{-1} = \frac{1}{a}\) with a pattern table: \(2^3 = 8, 2^2 = 4, 2^1 = 2, 2^0 = ?, 2^{-1} = ?\) (halve each time). Students remember what they discover.

### Quiz
? \(4^{\frac{3}{2}} =\)
- 6
+ 8
- 12
- 64
= \(\sqrt{4} = 2\), \(2^3 = 8\).
? \(10^{-2} =\)
- −20
- −100
+ 0.01
- 0.2
= \(\frac{1}{10^2} = \frac{1}{100}\).
? \((x^3)^4 \div x^5 =\)
- \(x^2\)
+ \(x^7\)
- \(x^{12}\)
- \(x^{17}\)
= \(x^{12} \div x^5 = x^7\).

## m1.8 Standard form

### Teacher guide (বাংলা)
**সহজ কথায়:** খুব বড় বা খুব ছোট সংখ্যা ছোট করে লেখার উপায়: \(A \times 10^n\), যেখানে A অবশ্যই 1 থেকে 10-এর মধ্যে (1 হতে পারে, 10 না)।

**বাস্তব উদাহরণ:** বাংলাদেশের জনসংখ্যা প্রায় 17 কোটি = 170 000 000 = \(1.7 \times 10^8\)। একটা ধুলাকণার ভর 0.000 002 g = \(2 \times 10^{-6}\)।

**ক্লাসে যেভাবে বোঝাবেন:**
1. দশমিক বিন্দুকে লাফ দেওয়ান যতক্ষণ না সামনে মাত্র একটা অঙ্ক থাকে। কয়টা লাফ = power।
2. বড় সংখ্যা → power ধনাত্মক; ছোট সংখ্যা (0.00…) → power ঋণাত্মক।
3. গুণ: সামনের সংখ্যা গুণ, power যোগ; তারপর A ঠিক করো (12 × 10⁸ → 1.2 × 10⁹)।

**দুর্বল ছাত্রের সাধারণ ভুল:** \(12 \times 10^8\) রেখে দেয়। জিজ্ঞেস করুন "12 কি 10-এর কম?"

**চেক প্রশ্ন:** 45 000 → ? → \(4.5 \times 10^4\)। 0.03 → ? → \(3 \times 10^{-2}\)।
### Easy start
**In one line:** standard form writes huge or tiny numbers as (a number from 1 to just under 10) × (a power of 10).

**Think of it like counting jumps:** move the decimal point until only one digit is in front of it. The number of jumps is the power.

**Steps:**
1. Move the decimal point to get a number between 1 and 10.
2. Count the jumps.
3. Big number → positive power. Small number (0.00…) → negative power.

**Tiny example:** 6 300 → 6.3 (3 jumps) → \(6.3 \times 10^3\). 0.0071 → 7.1 (3 jumps) → \(7.1 \times 10^{-3}\).

**Remember:** the front number must be **at least 1 and less than 10**.


### Learn
Standard form writes very large or very small numbers as \(A \times 10^n\) where \(1 \le A < 10\) and n is an integer.

- \(52\,000\,000 = 5.2 \times 10^7\) (decimal point moves 7 places)
- \(0.00038 = 3.8 \times 10^{-4}\) (small number → negative power)

**Calculating (Paper 2 method):**
- Multiply: multiply the A parts, add the powers, then re-adjust. \((3 \times 10^5) \times (4 \times 10^3) = 12 \times 10^8 = 1.2 \times 10^9\)
- Divide: divide the A parts, subtract the powers.
- Add/subtract: change to ordinary numbers (or the same power of 10) first.

### Key facts
- A must satisfy \(1 \le A < 10\) — \(12 \times 10^8\) is **not** standard form. [learn]
- On a calculator, use the ×10ˣ (EXP) key; don't type "×10^" with brackets carelessly.

### Worked examples
#### Example 1 — Paper 2
Work out \(\frac{6 \times 10^{4}}{1.5 \times 10^{-2}}\), giving your answer in standard form.
>>>
\(6 \div 1.5 = 4\); \(10^{4 - (-2)} = 10^6\). Answer \(4 \times 10^6\).

#### Example 2 — Adding
Work out \(3.2 \times 10^4 + 5 \times 10^3\) in standard form.
>>>
\(32\,000 + 5\,000 = 37\,000 = 3.7 \times 10^4\)

### Practice
#### Q1 [2 marks]
Write (a) 0.000 070 6 (b) 812 000 in standard form.
>>>
(a) \(7.06 \times 10^{-5}\) (b) \(8.12 \times 10^5\)

#### Q2 [2 marks]
The mass of a dust particle is \(7.5 \times 10^{-10}\) g. Find the mass of \(4 \times 10^6\) particles, in standard form.
>>>
\(7.5 \times 4 = 30\); \(10^{-10+6} = 10^{-4}\). \(30 \times 10^{-4} = 3 \times 10^{-3}\) g.

#### Q3 [2 marks] — Paper 4
Light travels \(3 \times 10^8\) m/s. The Sun is \(1.5 \times 10^{11}\) m away. How long does light take to reach Earth, in minutes?
>>>
\(t = \frac{1.5 \times 10^{11}}{3 \times 10^8} = 500\) s \(= \frac{500}{60} = 8.33\) minutes (3 s.f.).

### Common mistakes
- \(0.00038 = 3.8 \times 10^4\) — small numbers need a **negative** power.
- Leaving \(12 \times 10^8\) unadjusted.
- Adding powers when adding numbers.

### Teacher tip
Use real data cards (mass of an electron, population of Bangladesh, distance to the Moon) — he orders them, then converts. Links nicely to Physics.

### Quiz
? \(0.0045\) in standard form is
- \(4.5 \times 10^{3}\)
+ \(4.5 \times 10^{-3}\)
- \(45 \times 10^{-4}\)
- \(4.5 \times 10^{-2}\)
= Move the point 3 places right → \(10^{-3}\).
? \((2 \times 10^3)(6 \times 10^5) =\)
- \(12 \times 10^8\)
+ \(1.2 \times 10^9\)
- \(1.2 \times 10^{8}\)
- \(8 \times 10^{8}\)
= \(12 \times 10^8 = 1.2 \times 10^9\).

## m1.9 Estimation

### Teacher guide (বাংলা)
**সহজ কথায়:** আনুমানিক হিসাব — প্রতিটা সংখ্যাকে **1 significant figure**-এ round করে সহজ অঙ্ক করা। Significant figure গোনা শুরু হয় **প্রথম অশূন্য অঙ্ক** থেকে।

**বাস্তব উদাহরণ:** দোকানে 48 টাকার 6টা জিনিস — মোটামুটি কত? 50 × 6 = 300 টাকা। মানিব্যাগে কত লাগবে, দ্রুত বোঝা যায়।

**ক্লাসে যেভাবে বোঝাবেন:**
1. Rounding: যে ঘর পর্যন্ত রাখবো তার **পরের অঙ্ক** দেখো — 5 বা বেশি হলে বাড়াও, কম হলে রেখে দাও।
2. s.f. গোনা: 0.00407 → প্রথম অশূন্য 4 থেকে: 4, 0, 7 = 3 s.f.।
3. Estimate প্রশ্নে rounded সংখ্যাগুলো **লিখে দেখাতে হবে** — নম্বর ওখানেই।

**দুর্বল ছাত্রের সাধারণ ভুল:** 48 650 কে 3 s.f.-এ "487" লেখা — শূন্য বসিয়ে মান ঠিক রাখতে হবে: 48 700।

**চেক প্রশ্ন:** 0.0638 কে 1 s.f.? → 0.06। 3 492 কে 2 s.f.? → 3 500।
### Easy start
**In one line:** estimating means rounding to easy numbers to get a quick, rough answer.

**Think of it like shopping:** 6 items at $4.95 each is about 6 × $5 = $30.

**Steps:**
1. Round each number to **1 significant figure** (the first non-zero digit).
2. Write the rounded numbers down.
3. Do the easy calculation.

**Tiny example:** \(\frac{19.6 \times 3.1}{5.8} \approx \frac{20 \times 3}{6} = 10\)

**Remember:** start counting significant figures at the **first non-zero digit**. Keep zeros as place holders: 3 492 → 3 000 (1 s.f.).


### Learn
- **Decimal places (d.p.)**: count digits after the decimal point. 3.14159 → 3.14 (2 d.p.)
- **Significant figures (s.f.)**: start counting from the **first non-zero digit**. 0.004 072 → 0.004 07 (3 s.f.); 48 650 → 48 700 (3 s.f.) — keep zeros as place holders.
- **Estimating**: round **each number to 1 significant figure**, then calculate. Show the rounded numbers.

### Key facts
- Paper 4 answers: 3 s.f. unless told otherwise (angles 1 d.p.). [learn]
- For an estimate, **show** the rounded values — the method mark is for them. [learn]
- A sensible answer in context: people/buses must be whole numbers — round up or down depending on the situation.

### Worked examples
#### Example 1 — Estimate
By rounding each number to 1 significant figure, estimate \(\frac{48.7 \times 0.613}{9.84}\).
>>>
\(\frac{50 \times 0.6}{10} = \frac{30}{10} = 3\)

#### Example 2 — Context rounding
A minibus holds 14 students. How many minibuses are needed for 120 students?
>>>
\(120 \div 14 = 8.57…\). You cannot leave students behind, so round **up**: **9 minibuses**.

### Practice
#### Q1 [2 marks]
Round 0.070 49 to (a) 2 s.f. (b) 3 d.p.
>>>
(a) 0.070 (b) 0.070

#### Q2 [2 marks]
Estimate \(\sqrt{98.6} \times 4.03^2\).
>>>
\(\sqrt{100} \times 4^2 = 10 \times 16 = 160\)

#### Q3 [2 marks]
Ribbon costs $1.35 per metre. How many whole metres can be bought with $20?
>>>
\(20 \div 1.35 = 14.81…\) → you cannot buy a part metre beyond the money, round **down**: **14 m**.

### Common mistakes
- Rounding 48 650 to "487" for 3 s.f. — the zeros keep the size.
- Counting the zeros after a decimal point as significant figures (0.0040 → the first two zeros are not significant).
- Using 2 s.f. or exact values in an "estimate" question — the method mark needs 1 s.f.

### Teacher tip
Before every Paper 4 calculation in later topics, ask "roughly what should this be?". Estimation then becomes his self-checking habit, cutting careless marks.

### Quiz
? 3.0495 to 3 s.f. is
- 3.04
+ 3.05
- 3.050
- 3.1
= Third s.f. is 4, next digit 9 → round up to 3.05.
? Estimate \(\frac{612}{0.198}\)
- 30
- 300
+ 3000
- 120
= \(\frac{600}{0.2} = 3000\).
## m1.10 Limits of accuracy

### Teacher guide (বাংলা)
**সহজ কথায়:** কোনো সংখ্যা round করা থাকলে আসল মান একটা সীমার মধ্যে থাকে। সীমা = মান ± (round-এর এককের **অর্ধেক**)।

**বাস্তব উদাহরণ:** কেউ বললো তার উচ্চতা 160 cm (কাছাকাছি cm-এ)। আসল উচ্চতা 159.5 থেকে 160.5-এর মধ্যে যেকোনো কিছু।

**ক্লাসে যেভাবে বোঝাবেন:**
1. প্রশ্ন করুন: "nearest 10-এ round, তাহলে একক 10, অর্ধেক 5" → 340 হলে 335 থেকে 345।
2. লিখুন: lower bound ≤ x < upper bound।
3. হিসাবের ক্ষেত্রে: "উত্তর সবচেয়ে বড় করতে চাইলে উপরের সংখ্যা বড়, নিচের (ভাগকারী) সংখ্যা ছোট নাও।" বিয়োগেও একই কথা।

**দুর্বল ছাত্রের সাধারণ ভুল:** অর্ধেক না নিয়ে পুরো একক যোগ-বিয়োগ করে (340 → 330 থেকে 350)।

**চেক প্রশ্ন:** 7.2 (1 d.p.)-এর lower bound? → 7.15।
### Easy start
**In one line:** a rounded number could really be up to **half a unit** bigger or smaller.

**Think of it like a target zone:** "8 cm to the nearest cm" means the true length is somewhere from 7.5 cm up to (but not including) 8.5 cm.

**Steps:**
1. What was it rounded to? (nearest 1, 10, 0.1…)
2. Halve that unit.
3. Subtract for the lower bound, add for the upper bound.

**Tiny example:** 340 to the nearest 10 → half of 10 is 5 → bounds 335 and 345.

**Remember:** to make an answer as **big** as possible: big top, **small** bottom.


### Learn
A rounded measurement hides a **range** of possible true values. The bounds are **half a unit** either side.

<figure class="fig"><svg viewBox="0 0 520 120" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="13"><line x1="30" y1="60" x2="490" y2="60" stroke="#334155" stroke-width="2"/><rect x="140" y="50" width="240" height="20" fill="#bfdbfe"/><circle cx="140" cy="60" r="6" fill="#1d4ed8"/><circle cx="380" cy="60" r="6" fill="#fff" stroke="#1d4ed8" stroke-width="2"/><line x1="260" y1="45" x2="260" y2="75" stroke="#334155"/><text x="260" y="95" text-anchor="middle">8 cm (rounded)</text><text x="140" y="35" text-anchor="middle" font-weight="700">7.5</text><text x="380" y="35" text-anchor="middle" font-weight="700">8.5</text><text x="140" y="95" text-anchor="middle" fill="#1d4ed8">lower bound</text><text x="380" y="95" text-anchor="middle" fill="#1d4ed8">upper bound</text><text x="260" y="115" text-anchor="middle" fill="#475569">7.5 ≤ length &lt; 8.5</text></svg><figcaption>Length = 8 cm to the nearest cm.</figcaption></figure>

**Calculated bounds** — choose the bound that pushes the answer in the direction you want:

| Calculation | Upper bound of result | Lower bound of result |
|---|---|---|
| a + b | UB a + UB b | LB a + LB b |
| a − b | UB a − **LB** b | LB a − **UB** b |
| a × b | UB × UB | LB × LB |
| a ÷ b | UB a ÷ **LB** b | LB a ÷ **UB** b |

### Key facts
- Bounds = value ± ½ × (the unit of rounding). [learn]
- Written as an inequality: lower bound ≤ x < upper bound. [learn]
- For subtraction and division, the **second** quantity uses the *opposite* bound.

### Worked examples
#### Example 1
A rectangle measures 12 cm by 7 cm, each correct to the nearest centimetre. Find the upper bound of its area.
>>>
Upper bounds: 12.5 cm and 7.5 cm. Area UB \(= 12.5 \times 7.5 = 93.75\) cm².

#### Example 2 — Speed (Paper 4)
A car travels 250 km (nearest 10 km) in 3.2 hours (nearest 0.1 h). Find the lower bound of its average speed.
>>>
Distance bounds: 245 ≤ d < 255. Time bounds: 3.15 ≤ t < 3.25.
Lower bound of speed = LB distance ÷ **UB** time \(= \frac{245}{3.25} = 75.4\) km/h (3 s.f.).

### Practice
#### Q1 [1 mark]
A length is 340 m, correct to the nearest 10 m. Write down its upper bound.
>>>
345 m

#### Q2 [2 marks]
\(m = 4.6\) kg correct to 1 d.p. Write the bounds as an inequality.
>>>
\(4.55 \le m < 4.65\)

#### Q3 [3 marks]
\(p = 8.4\) and \(q = 2.1\), both correct to 1 decimal place. Find the smallest possible value of \(p - q\) and the largest possible value of \(\frac{p}{q}\).
>>>
p: 8.35 to 8.45; q: 2.05 to 2.15.
Smallest \(p - q = 8.35 - 2.15 = 6.2\)
Largest \(\frac{p}{q} = \frac{8.45}{2.05} = 4.12\) (3 s.f.)

### Common mistakes
- Using ±1 instead of ±0.5 of the unit.
- Writing the upper bound as 8.49 or 8.4999 — Cambridge accepts 8.5 as the upper bound.
- For a − b or a ÷ b, using UB for both.

### Teacher tip
Ask "**what makes this answer as big as possible?**" — make the top big and the bottom small. Once he can say that sentence, he can do any bounds question.

### Quiz
? 6.3 cm correct to 1 d.p. has lower bound
- 6.2
+ 6.25
- 6.29
- 6.35
= Half of 0.1 is 0.05: 6.3 − 0.05 = 6.25.
? The upper bound of \(a \div b\) uses
- UB a ÷ UB b
+ UB a ÷ LB b
- LB a ÷ UB b
- LB a ÷ LB b
= Big top, small bottom.

## m1.11 Ratio and proportion

### Teacher guide (বাংলা)
**সহজ কথায়:** Ratio (অনুপাত) মানে ভাগের হিসাব। 2 : 3 মানে মোট 5 ভাগ — একজন 2 ভাগ, অন্যজন 3 ভাগ।

**বাস্তব উদাহরণ:** দুই ভাই 500 টাকা 2 : 3 অনুপাতে ভাগ করবে → মোট 5 ভাগ, 1 ভাগ = 100 টাকা → 200 আর 300 টাকা।

**ক্লাসে যেভাবে বোঝাবেন:**
1. **Bar model** আঁকুন: ছোট বাক্স দিয়ে ভাগ দেখান। বাক্স গুনে মোট ভাগ, তারপর 1 বাক্সের মান।
2. তিন ধাপের মন্ত্র: "মোট ভাগ → এক ভাগ → গুণ"।
3. "একজন অন্যজনের চেয়ে 21 বেশি পেলো" ধরনের প্রশ্নে: ভাগের পার্থক্য বের করো (5 − 2 = 3 ভাগ = 21)।

**দুর্বল ছাত্রের সাধারণ ভুল:** মোট ভাগ (5) না দিয়ে প্রথম সংখ্যা (2) দিয়ে ভাগ করে। আর একক না মিলিয়ে অনুপাত লেখে (cm আর m)।

**চেক প্রশ্ন:** 60 কে 1 : 2-এ ভাগ? → 20 আর 40।
### Easy start
**In one line:** a ratio shares something in parts.

**Think of it like mixing juice:** 1 : 4 means 1 cup of syrup for every 4 cups of water — 5 cups in total.

**Steps:**
1. Add the ratio numbers → total parts.
2. Total amount ÷ total parts → value of **one** part.
3. Multiply each ratio number by one part.

**Tiny example:** $40 in the ratio 3 : 5 → 8 parts → 1 part = $5 → $15 and $25.

**Remember:** "total parts → one part → multiply". Draw boxes (a bar model) if you get stuck.


### Learn
- A ratio compares parts: boys : girls = 3 : 5 means for every 3 boys there are 5 girls (8 parts in total).
- **Simplify** by dividing by the HCF: 18 : 24 = 3 : 4. Ratios with units must use the **same units** first (50 cm : 2 m = 50 : 200 = 1 : 4).
- **Share in a ratio**: total parts → value of one part → multiply.
- **Form 1 : n**: divide both by the first number (e.g. map scales).
- **Proportion**: if 5 pens cost $3.40, 1 pen costs $0.68, 8 pens cost $5.44 (unitary method).

### Key facts
- One part = total ÷ total number of parts. [learn]
- "The difference between the shares is …" → find the difference in parts first.
- Map scale 1 : 50 000 means 1 cm on map = 50 000 cm = 0.5 km.

### Worked examples
#### Example 1
Share $360 in the ratio 2 : 3 : 7.
>>>
Total parts \(= 12\); one part \(= 360 \div 12 = 30\).
Shares: \(2 \times 30 = \$60\), \(3 \times 30 = \$90\), \(7 \times 30 = \$210\). Check: 60 + 90 + 210 = 360 ✔

#### Example 2 — Difference
Ali and Bina share sweets in the ratio 5 : 2. Ali gets 21 more than Bina. How many sweets are there?
>>>
Difference in parts \(= 5 - 2 = 3\) parts \(= 21\) → 1 part \(= 7\).
Total \(= 7 \times 7 = 49\) sweets.

### Practice
#### Q1 [1 mark]
Write 45 minutes : 2 hours in its simplest form.
>>>
45 : 120 = **3 : 8**

#### Q2 [2 marks]
A recipe for 4 people uses 300 g of flour. How much flour for 10 people?
>>>
Per person: 75 g. For 10: **750 g**.

#### Q3 [2 marks]
A map has scale 1 : 25 000. Two towns are 18 cm apart on the map. Find the real distance in km.
>>>
\(18 \times 25\,000 = 450\,000\) cm \(= 4500\) m \(= 4.5\) km.

### Common mistakes
- Dividing by the first number of the ratio instead of the **total** number of parts.
- Not converting units before simplifying.

### Teacher tip
Draw **bar models** (boxes for parts). A 5 : 2 bar with "21 more" written over the 3 extra boxes makes Example 2 visual and almost obvious.

### Quiz
? $80 shared in the ratio 3 : 5. The larger share is
- $30
+ $50
- $48
- $16
= 8 parts, 1 part = $10, larger = $50.
? 2 : 0.5 in the form 1 : n is
- 1 : 4
+ 1 : 0.25
- 1 : 2.5
- 4 : 1
= Divide both by 2 → 1 : 0.25.

## m1.12 Rates

### Teacher guide (বাংলা)
**সহজ কথায়:** Rate মানে "প্রতি" কতো — প্রতি ঘণ্টায় কত km, প্রতি কেজিতে কত টাকা। সবচেয়ে গুরুত্বপূর্ণ: **speed = distance ÷ time** (এটা মুখস্থ, পরীক্ষায় দেওয়া থাকে না)।

**বাস্তব উদাহরণ:** ঢাকা থেকে চট্টগ্রাম 240 km, বাসে 6 ঘণ্টা → গড় গতি 40 km/h।

**ক্লাসে যেভাবে বোঝাবেন:**
1. D-S-T ত্রিভুজ আঁকুন (D উপরে, S ও T নিচে) — যেটা চাই আঙুল দিয়ে ঢাকো, বাকিটা সূত্র।
2. **একক থেকে সূত্র:** "km per hour" — km উপরে, hour নিচে। এক্ককে ভাগ চিহ্ন হিসেবে পড়ান।
3. সময় দশমিকে: 30 মিনিট = 0.5 h, 20 মিনিট = ⅓ h। 2 ঘণ্টা 20 মিনিট **2.2 নয়**।

**দুর্বল ছাত্রের সাধারণ ভুল:** গড় গতি বের করতে দুই গতির গড় নেয়। সবসময় **মোট দূরত্ব ÷ মোট সময়**।

**চেক প্রশ্ন:** 90 km যেতে 1.5 ঘণ্টা লাগলে গতি? → 60 km/h।
### Easy start
**In one line:** a rate tells you "how much **per** one" — per hour, per kg, per litre.

**Think of it like a taxi meter:** it adds the same amount **per** km.

**Steps for speed:**
1. Speed = distance ÷ time.
2. Distance = speed × time.
3. Time = distance ÷ speed.

**Tiny example:** 150 km in 3 hours → 150 ÷ 3 = 50 km/h.

**Remember:** the **units tell you the formula**: km **per** hour → km ÷ hours. 20 minutes is \(\frac{1}{3}\) hour, **not** 0.2.


### Learn
A **rate** compares two different quantities, e.g. km per hour, $ per kg, litres per minute.

- **Speed** = distance ÷ time — he must **know** this (not given).
- **Average speed** = **total** distance ÷ **total** time.
- Other rates (density, pressure, flow rates) — the formula is **given** in the question, e.g. density = mass ÷ volume.
- Best buy: compare cost per unit (or units per dollar).

Formula triangle: D on top, S and T at the bottom.

### Key facts
- \(\text{speed} = \dfrac{\text{distance}}{\text{time}}\) [learn]
- Average speed is **not** the average of the speeds. [learn]
- Convert time to hours properly: 45 min = 0.75 h, 20 min = \(\frac{1}{3}\) h.
- 1 m/s = 3.6 km/h.

### Worked examples
#### Example 1 — Average speed
A cyclist rides 30 km at 20 km/h, then 30 km at 12 km/h. Find the average speed for the whole journey.
>>>
Time 1 \(= 30 \div 20 = 1.5\) h; time 2 \(= 30 \div 12 = 2.5\) h.
Average speed \(= \frac{60}{4} = 15\) km/h. (Not 16 — that's the mean of the speeds.)

#### Example 2 — Density (formula given)
A metal block has mass 2.7 kg and volume 1000 cm³. Density = mass ÷ volume. Find the density in g/cm³.
>>>
2.7 kg = 2700 g. Density \(= \frac{2700}{1000} = 2.7\) g/cm³.

### Practice
#### Q1 [2 marks]
A train travels 210 km in 2 hours 20 minutes. Find its average speed.
>>>
2 h 20 min \(= 2\tfrac{1}{3}\) h. Speed \(= 210 \div \frac{7}{3} = 90\) km/h.

#### Q2 [2 marks]
Pack A: 500 g for $3.20. Pack B: 750 g for $4.65. Which is better value?
>>>
A: \(320 \div 500 = 0.64\) cents per g. B: \(465 \div 750 = 0.62\) cents per g. **B** is better value.

#### Q3 [2 marks]
Water flows into a tank at 12 litres per minute. How long to fill 1.5 m³? (1 m³ = 1000 litres)
>>>
1.5 m³ = 1500 litres. \(1500 \div 12 = 125\) minutes = 2 hours 5 minutes.

### Common mistakes
- Writing 2 h 20 min as 2.2 h.
- Averaging speeds instead of total distance ÷ total time.

### Teacher tip
Every rate question: ask him to say the **units** of the answer before calculating ("km per hour — so km on top"). Units tell you what to divide by what.

### Quiz
? A car travels 150 km in 1 h 15 min. Its speed is
- 100 km/h
+ 120 km/h
- 130 km/h
- 187.5 km/h
= 1 h 15 min = 1.25 h; 150 ÷ 1.25 = 120.
? 10 m/s in km/h is
- 2.78
- 10
+ 36
- 60
= Multiply by 3.6.

## m1.13 Percentages

### Teacher guide (বাংলা)
**সহজ কথায়:** Percent মানে "প্রতি 100-এ"। সবচেয়ে কাজের কৌশল **multiplier (গুণক)**: 15% বাড়ানো = × 1.15, 15% কমানো = × 0.85।

**বাস্তব উদাহরণ:** 2000 টাকার জুতায় 20% ছাড় → 2000 × 0.8 = 1600 টাকা। ব্যাংকে টাকা রাখলে প্রতি বছর সুদের উপর সুদ → compound interest।

**ক্লাসে যেভাবে বোঝাবেন:**
1. 100% থেকে শুরু: বাড়লে 100 + r, কমলে 100 − r, তারপর ÷ 100 → multiplier।
2. **Reverse percentage (উল্টো হিসাব):** ছাড়ের পর দাম 1600 টাকা (20% ছাড়) — আসল দাম? 1600 ÷ 0.8 = 2000। "উল্টো হিসাবে ভাগ করো, শতকরা যোগ করো না।"
3. **Simple vs compound:** simple = প্রতি বছর একই সুদ; compound = গুণক বারবার: \(P \times 1.05^n\)।

**দুর্বল ছাত্রের সাধারণ ভুল:** reverse প্রশ্নে 1600-এর 20% যোগ করে 1920 বানায় — ভুল, কারণ 20% ছিল **আসল দামের**।

**চেক প্রশ্ন:** 300-এর 12% বাড়ালে? → 336। 10% বাড়ার পর 220 হলে আসল? → 200।
### Easy start
**In one line:** percent means "out of 100", and a **multiplier** does most percentage questions in one step.

**Think of it like a shop sale:** 20% off means you pay 80% of the price → × 0.8.

**Steps:**
1. Increase by r% → multiply by \(1 + \frac{r}{100}\) (e.g. 15% up → × 1.15).
2. Decrease by r% → multiply by \(1 - \frac{r}{100}\) (e.g. 15% down → × 0.85).
3. Going **back** to the original → **divide** by the multiplier.

**Tiny example:** $50 increased by 10% → 50 × 1.1 = $55. Back again: 55 ÷ 1.1 = $50.

**Remember:** percentage change = change ÷ **original** × 100.


### Learn
**Multipliers** make percentages fast and are the key skill for Paper 4:

| Change | Multiplier |
|---|---|
| increase by 15% | × 1.15 |
| decrease by 15% | × 0.85 |
| increase by 4.5% | × 1.045 |
| find 35% of | × 0.35 |

- **Percentage change** \(= \frac{\text{change}}{\text{original}} \times 100\)
- **Reverse percentage**: price after a 20% rise is $96 → original \(= 96 \div 1.2 = \$80\).
- **Simple interest**: interest \(= \frac{P \times R \times T}{100}\) (same interest every year).
- **Compound interest**: value \(= P\left(1 + \frac{r}{100}\right)^n\) (interest on interest).

### Key facts
- None of the percentage or interest formulas are given on the formula sheet. [learn]
- Percentage change always divides by the **original** value. [learn]
- Reverse percentages: **divide** by the multiplier — never take the percentage of the new value.

### Worked examples
#### Example 1 — Reverse percentage
After a 12% discount, a phone costs $440. Find the original price.
>>>
Multiplier \(= 1 - 0.12 = 0.88\). Original \(= 440 \div 0.88 = \$500\).

#### Example 2 — Simple vs compound (Paper 4)
$2000 is invested for 3 years at 5% per year. Find the total interest with (a) simple interest (b) compound interest.
>>>
(a) \(\frac{2000 \times 5 \times 3}{100} = \$300\)
(b) \(2000 \times 1.05^3 = 2315.25\). Interest \(= \$315.25\)

### Practice
#### Q1 [2 marks]
A house's value rose from $85 000 to $97 750. Find the percentage increase.
>>>
Change \(= 12\,750\). \(\frac{12\,750}{85\,000} \times 100 = 15\%\).

#### Q2 [2 marks]
Find 17.5% of $240.
>>>
\(0.175 \times 240 = \$42\).

#### Q3 [3 marks]
A car worth $18 000 loses 15% of its value each year. Find its value after 4 years, to the nearest dollar.
>>>
\(18\,000 \times 0.85^4 = 18\,000 \times 0.52200625 = 9396.11…\) → **$9396**

#### Q4 [2 marks]
A price including 15% tax is $276. Find the price before tax.
>>>
\(276 \div 1.15 = \$240\).

### Common mistakes
- Reverse %: doing \(440 + 12\%\) of 440 — wrong, because 12% was of the *original*.
- Dividing by the new value in percentage change.
- Using simple interest when the question says "compound".

### Teacher tip
Ban the "find 1% then multiply" method on Paper 4 questions after week one — multipliers are faster and essential for compound interest and growth/decay (1.17).

### Quiz
? Decrease 60 by 35%
- 21
+ 39
- 25
- 81
= 60 × 0.65 = 39.
? A coat costs $90 after a 25% reduction. Original price?
- $112.50
+ $120
- $67.50
- $115
= 90 ÷ 0.75 = 120.
? $500 at 4% compound interest for 2 years becomes
- $540
+ $540.80
- $504
- $520
= 500 × 1.04² = 540.80.

## m1.14 Using a calculator

### Teacher guide (বাংলা)
**সহজ কথায়:** শুধু Paper 4-তে। ক্যালকুলেটর ঠিকমতো চালানো মানে: **brackets ব্যবহার**, সময় দশমিক ঘণ্টায় দেওয়া, আর শেষ পর্যন্ত round না করা।

**বাস্তব উদাহরণ:** \(\frac{3 + 5}{2}\) টাইপ করতে হবে (3 + 5) ÷ 2 = 4। bracket ছাড়া 3 + 5 ÷ 2 = 5.5 — ভুল!

**ক্লাসে যেভাবে বোঝাবেন:**
1. ছাত্রের নিজের ক্যালকুলেটর হাতে নিয়ে fraction key, ANS, S⇔D, ×10ˣ বাটন দেখান।
2. নিয়ম: "ভগ্নাংশ রেখার উপরের পুরোটা এক bracket, নিচের পুরোটা আরেক bracket।"
3. উত্তর: স্ক্রিনের সব অঙ্ক আগে লিখবে, তারপর 3 s.f.। কোণ হলে degree mode (স্ক্রিনে D) দেখে নেবে।

**দুর্বল ছাত্রের সাধারণ ভুল:** 2 ঘণ্টা 24 মিনিট = 2.24 টাইপ করা (আসলে 2.4)।

**চেক প্রশ্ন:** 1 ঘণ্টা 45 মিনিট দশমিকে? → 1.75।
### Easy start
**In one line:** use brackets, keep every digit until the end, and round only once.

**Think of it like a recipe:** if you change the order of steps, the cake goes wrong — brackets keep the order right.

**Steps:**
1. Put the whole top of a fraction in brackets, and the whole bottom in brackets.
2. Write down the full calculator answer.
3. Round at the end (usually 3 significant figures).

**Tiny example:** \(\frac{7 + 5}{4 - 1}\) → (7 + 5) ÷ (4 − 1) = 4.

**Remember:** minutes ÷ 60 = hours. 15 min = 0.25 h. Check your calculator shows **D** (degrees).


### Learn
This topic is **Paper 4 only**. Efficient calculator use avoids rounding errors.

- Put fractions in with the fraction key, or use **brackets**: \(\frac{3.2 + 4.1}{2.6 - 0.9}\) → (3.2 + 4.1) ÷ (2.6 − 0.9).
- Time must go in as **decimal hours**: 2 h 24 min = 2.4 h (since 24 ÷ 60 = 0.4). Or use the degrees-minutes-seconds key.
- Interpret the display: a display of 4.5 for money means $4.50; standard form displays like 3.2E−05 mean \(3.2 \times 10^{-5}\).
- Keep full values in the memory / ANS key — **round only at the end**.

### Key facts
- Excluded from Paper 2. [learn]
- Write down **more figures than needed** from the calculator, then round, e.g. 12.3456… = 12.3 (3 s.f.). [learn]
- Angles: calculator must be in **degree** mode (D on screen).

### Worked examples
#### Example 1
Work out \(\dfrac{\sqrt{17.3 + 2.8^2}}{4.1 - 0.68}\). Write down all the figures on your calculator, then give the answer to 3 s.f.
>>>
\(2.8^2 = 7.84\); \(17.3 + 7.84 = 25.14\); \(\sqrt{25.14} = 5.01398…\)
\(4.1 - 0.68 = 3.42\); \(5.01398… \div 3.42 = 1.466077…\)
Answer: 1.466077… = **1.47** (3 s.f.)

#### Example 2 — Time
Convert 3.85 hours into hours and minutes.
>>>
0.85 h \(= 0.85 \times 60 = 51\) min → **3 h 51 min**.

### Practice
#### Q1 [2 marks]
Work out \(\frac{5.6^3}{\sqrt{2.4} \times 1.7}\), giving all the figures then 3 s.f.
>>>
\(5.6^3 = 175.616\); \(\sqrt{2.4} = 1.549193…\); \(1.549193 \times 1.7 = 2.633629…\)
\(175.616 \div 2.633629… = 66.68214…\) → **66.7**

#### Q2 [1 mark]
Write 1 h 48 min as decimal hours.
>>>
48 ÷ 60 = 0.8 → **1.8 h**

### Common mistakes
- Typing \(3.2 + 4.1 \div 2.6 - 0.9\) without brackets.
- Typing 2.24 for 2 h 24 min.
- Rounding in the middle of a multi-step calculation.

### Teacher tip
Check his calculator model early and teach the specific keys (fraction, ANS, S⇔D, ×10ˣ). Make sure it is a model allowed by Cambridge (no graphic/algebraic calculators).

### Quiz
? 2 h 15 min in decimal hours is
- 2.15
+ 2.25
- 2.5
- 2.015
= 15 ÷ 60 = 0.25.
? A display of 4.7E−03 means
- 4700
+ 0.0047
- 0.047
- −4700
= \(4.7 \times 10^{-3}\).

## m1.15 Time

### Teacher guide (বাংলা)
**সহজ কথায়:** সময় দশমিক পদ্ধতিতে চলে না — 1 ঘণ্টা = **60** মিনিট, 100 নয়। তাই সময় যোগ-বিয়োগ করতে "ঘণ্টা পর্যন্ত গোনা" পদ্ধতি সবচেয়ে নিরাপদ।

**বাস্তব উদাহরণ:** ট্রেন 09:47-এ ছাড়ে, 13:12-এ পৌঁছায়। 09:47 → 10:00 = 13 মিনিট; 10:00 → 13:00 = 3 ঘণ্টা; 13:00 → 13:12 = 12 মিনিট। মোট 3 ঘণ্টা 25 মিনিট।

**ক্লাসে যেভাবে বোঝাবেন:**
1. সংখ্যারেখায় "লাফ" এঁকে সময় গুনুন (পরের পূর্ণ ঘণ্টা পর্যন্ত লাফ)।
2. 24-ঘণ্টা ঘড়ি: দুপুরের পরে 12 যোগ (3 pm = 15:00)।
3. Time zone: আগে নিজের শহরের সময়ে পুরো যাত্রা হিসাব করো, শেষে পার্থক্য যোগ/বিয়োগ। ঢাকা লন্ডনের চেয়ে এগিয়ে।

**দুর্বল ছাত্রের সাধারণ ভুল:** 13.12 − 9.47 = 3.65 লিখে ফেলা।

**চেক প্রশ্ন:** 11:50 + 25 মিনিট = ? → 12:15।
### Easy start
**In one line:** time works in 60s, not 100s, so count up in jumps.

**Think of it like climbing stairs:** jump to the next full hour, then jump whole hours, then the extra minutes.

**Steps:**
1. Jump from the start time to the next o'clock.
2. Jump whole hours.
3. Add the leftover minutes, then total the jumps.

**Tiny example:** 08:40 → 11:15: 20 min + 2 h + 15 min = **2 h 35 min**.

**Remember:** 1 hour = 60 minutes. Afternoon in 24-hour time: add 12 (5 pm = 17:00).


### Learn
- 1 minute = 60 s, 1 hour = 60 min, 1 day = 24 h, 1 week = 7 days, **1 year = 365 days** (syllabus convention).
- **12-hour clock** uses am/pm; **24-hour clock** uses 4 digits: 2.45 pm = 14 45; 12.10 am = 00 10.
- **Timetables**: read across rows, subtract times carefully (count up to the next hour).
- **Time zones**: if a city is "+3 hours", its clock is 3 hours ahead. Do the journey in one time zone, then convert.

### Key facts
- Time arithmetic is **not decimal**: 1.50 pm + 20 min = 2.10 pm, not 1.70. [learn]
- 1 year = 365 days in calculations. [learn]

### Worked examples
#### Example 1 — Duration
A train leaves at 09 47 and arrives at 13 12. How long is the journey?
>>>
09 47 → 10 00: 13 min; 10 00 → 13 00: 3 h; 13 00 → 13 12: 12 min.
Total **3 h 25 min**.

#### Example 2 — Time zones
A flight leaves Dhaka at 22 30 local time and takes 6 h 45 min to reach London. London time is 6 hours behind Dhaka. What is the local time in London when it lands?
>>>
Dhaka time on landing: 22 30 + 6 h 45 min = 05 15 (next day).
London = Dhaka − 6 h → **23 15** (same day it left).

### Practice
#### Q1 [1 mark]
Write 7.05 pm in 24-hour clock time.
>>>
19 05

#### Q2 [2 marks]
A film starts at 18 40 and lasts 2 hours 35 minutes. When does it end?
>>>
18 40 + 2 h = 20 40; + 35 min = **21 15**.

#### Q3 [2 marks]
How many seconds are there in a week?
>>>
\(7 \times 24 \times 60 \times 60 = 604\,800\) s

### Common mistakes
- Subtracting times like decimals (13.12 − 9.47 = 3.65 ✘).
- Adding instead of subtracting the time difference.

### Teacher tip
Use a real airline or bus timetable printout — he finds journey durations and connection waits. Real data increases engagement.

### Quiz
? 23 05 in 12-hour clock is
- 11.05 am
+ 11.05 pm
- 1.05 pm
- 3.05 pm
= 23 − 12 = 11 → pm.
? From 08 50 to 11 20 is
- 3 h 30 min
- 2 h 70 min
+ 2 h 30 min
- 2 h 50 min
= 08 50 → 09 00 is 10 min; 09 00 → 11 20 is 2 h 20 min.

## m1.16 Money

### Teacher guide (বাংলা)
**সহজ কথায়:** টাকা-পয়সার উত্তর সবসময় **দুই দশমিক ঘরে** ($4.50, $4.5 না)। মুদ্রা রূপান্তরে প্রদত্ত হার দিয়ে গুণ বা ভাগ।

**বাস্তব উদাহরণ:** $1 = 120 টাকা হলে $5 = 600 টাকা। আর 1200 টাকা = 1200 ÷ 120 = $10।

**ক্লাসে যেভাবে বোঝাবেন:**
1. "যে মুদ্রার সংখ্যা বড় হয় (টাকা), সেদিকে গেলে গুণ; উল্টো দিকে ভাগ।"
2. উত্তর পেয়ে যুক্তি দিয়ে যাচাই: "ডলার থেকে টাকায় গেলে সংখ্যা বড় হওয়া উচিত — হয়েছে কি?"
3. লাভ-ক্ষতি, মজুরি, overtime (1.5 গুণ হার) বাস্তব উদাহরণে করান।

**দুর্বল ছাত্রের সাধারণ ভুল:** গুণ-ভাগ উল্টে ফেলা আর $7.5 লেখা।

**চেক প্রশ্ন:** £1 = 140 টাকা হলে 700 টাকা = ? → £5।
### Easy start
**In one line:** money always has 2 decimal places, and exchange rates are just multipliers.

**Think of it like a price tag:** you'd never see "$7.5" on a tag — it's $7.50.

**Steps (converting):**
1. Read the rate, e.g. $1 = 120 taka.
2. Dollars → taka: **multiply** by 120.
3. Taka → dollars: **divide** by 120.

**Tiny example:** $8 = 8 × 120 = 960 taka. 2400 taka = 2400 ÷ 120 = $20.

**Remember:** check if your answer makes sense — taka numbers are bigger than dollar numbers.


### Learn
- Money answers are given to the **nearest cent** (2 d.p.): $4.5 should be written $4.50.
- **Currency conversion**: use the given rate as a multiplier.
  - If \$1 = 120 taka, then \$25 = 25 × 120 = 3000 taka, and 6000 taka = 6000 ÷ 120 = \$50.
- Typical contexts: bills, wages, profit/loss, best buys (links with 1.12 and 1.13).

### Key facts
- Write money with 2 decimal places: $3.50, not $3.5. [learn]
- Converting **to** the currency with the bigger number per unit → multiply; back → divide.

### Worked examples
#### Example 1
£1 = 1.27 US dollars. Convert £350 to dollars and $508 to pounds.
>>>
\(350 \times 1.27 = \$444.50\). \(508 \div 1.27 = £400\).

#### Example 2 — Wages
Sam earns $14.40 per hour for 38 hours, plus overtime at 1.5 times the hourly rate for 6 hours. Find his total pay.
>>>
Basic: \(14.40 \times 38 = \$547.20\). Overtime rate: \(14.40 \times 1.5 = \$21.60\); \(21.60 \times 6 = \$129.60\).
Total **$676.80**.

### Practice
#### Q1 [2 marks]
1 euro = 1.08 dollars. A bag costs 65 euros in Paris and $72 in New York. Where is it cheaper, and by how many dollars?
>>>
65 euros = \(65 \times 1.08 = \$70.20\). Paris is cheaper by **$1.80**.

#### Q2 [2 marks]
A shop buys a chair for $40 and sells it for $52. Find the profit as a percentage of the cost price.
>>>
Profit $12. \(\frac{12}{40} \times 100 = 30\%\).

### Common mistakes
- Writing $4.5.
- Multiplying when you should divide in conversions — check: does the answer size make sense?

### Teacher tip
Use real exchange rates from today's news for a starter; ask him to estimate before calculating.

### Quiz
? $1 = 110 taka. 4400 taka is
+ $40
- $400
- $4.40
- $484000
= 4400 ÷ 110 = 40.
? $12.5 written correctly is
- $12.5
+ $12.50
- $12.05
- $125
= Two decimal places for money.

## m1.17 Exponential growth and decay

### Teacher guide (বাংলা)
**সহজ কথায়:** কোনো কিছু প্রতি বছর **একই শতাংশে** বাড়লে বা কমলে, প্রতি বছর একই multiplier দিয়ে গুণ হয়। n বছর পরে: শুরু × (multiplier)ⁿ।

**বাস্তব উদাহরণ:** মোবাইলের দাম প্রতি বছর 20% কমে (depreciation): 20 000 → 16 000 → 12 800… প্রতিবার × 0.8। জনসংখ্যা 2% বাড়লে প্রতিবার × 1.02।

**ক্লাসে যেভাবে বোঝাবেন:**
1. খাতায় টেবিল: বছর 0, 1, 2, 3 — প্রতিবার ×0.8 করুন। ছাত্র দেখবে একই গুণ বারবার → power আসে।
2. বাড়লে multiplier 1-এর বেশি, কমলে 1-এর কম।
3. "কত বছরে …-এর নিচে নামবে?" → বছর বসিয়ে বসিয়ে চেষ্টা (trial)।

**দুর্বল ছাত্রের সাধারণ ভুল:** 20% কমাতে × 0.2 করে। বলুন "20% কমলে 80% থাকে।"

**চেক প্রশ্ন:** 1000 প্রতি বছর 10% বাড়লে 2 বছরে? → 1210।
### Easy start
**In one line:** when something changes by the same % every year, multiply by the same number again and again.

**Think of it like a snowball:** it grows a bit more each year because it's growing on what it already has.

**Steps:**
1. Find the multiplier (5% up → 1.05; 5% down → 0.95).
2. Raise it to the number of years: \(1.05^n\).
3. Multiply by the starting amount.

**Tiny example:** $100 growing 10% for 3 years → \(100 \times 1.1^3 = 133.10\)

**Remember:** a 20% **drop** leaves **80%** → multiplier 0.8, not 0.2.


### Learn
When something changes by the **same percentage** every period, it grows or decays exponentially:
\[ \text{value after } n \text{ periods} = \text{start} \times \left(1 \pm \tfrac{r}{100}\right)^n \]
- Growth (population, compound interest): multiplier **> 1**, e.g. 3% growth → 1.03.
- Decay (depreciation, radioactive/cooling contexts): multiplier **< 1**, e.g. 8% loss → 0.92.
- Finding n: try values (trial and improvement) or use a table on the calculator.

### Key facts
- Knowledge of e is **not** required. [learn]
- The formula is not given — he builds it from the multiplier idea (1.13). [learn]

### Worked examples
#### Example 1 — Population
A town has 48 000 people and grows by 2.5% per year. Find the population after 6 years.
>>>
\(48\,000 \times 1.025^6 = 55\,665.3…\) → about **55 700** (3 s.f.)

#### Example 2 — Finding the number of years
A machine worth $12 000 loses 20% of its value each year. After how many whole years is it first worth less than $4000?
>>>
\(12\,000 \times 0.8^n < 4000\)
n = 4: \(12\,000 \times 0.4096 = 4915.20\) ✘; n = 5: \(12\,000 \times 0.32768 = 3932.16\) ✔
After **5 years**.

### Practice
#### Q1 [2 marks]
Bacteria double every hour. There are 300 at the start. How many after 7 hours?
>>>
\(300 \times 2^7 = 300 \times 128 = 38\,400\)

#### Q2 [2 marks]
A car costs $25 000 and depreciates by 12% per year. Find its value after 3 years.
>>>
\(25\,000 \times 0.88^3 = 25\,000 \times 0.681472 = \$17\,036.80\)

#### Q3 [2 marks]
An investment grows from $5000 to $5832 in 2 years at a constant percentage rate. Find the rate.
>>>
\(5000 \times m^2 = 5832 \Rightarrow m^2 = 1.1664 \Rightarrow m = 1.08\). Rate = **8%** per year.

### Common mistakes
- Using simple growth (adding the same amount each year).
- Using 0.2 instead of 0.8 for a 20% decrease.

### Teacher tip
Use a quick spreadsheet or table on paper: year 0, 1, 2, 3 … multiplying by 1.025 each time. He sees why the power appears.

### Quiz
? A 6% annual decrease uses multiplier
- 1.06
- 0.6
+ 0.94
- 0.06
= 100% − 6% = 94%.
? $1000 growing at 10% per year for 2 years becomes
- $1200
+ $1210
- $1100
- $1020
= 1000 × 1.1² = 1210.

## m1.18 Surds

### Teacher guide (বাংলা)
**সহজ কথায়:** Surd হলো এমন root যার উত্তর পূর্ণ সংখ্যা নয় (√2, √5)। আমরা এগুলো root আকারেই রেখে দেই যাতে উত্তর **একদম নির্ভুল (exact)** থাকে।

**বাস্তব উদাহরণ:** √2 ≈ 1.41421… কখনো শেষ হয় না। তাই "√2" লেখাই সবচেয়ে সঠিক উত্তর।

**ক্লাসে যেভাবে বোঝাবেন:**
1. **সরল করা:** সংখ্যার ভেতরে সবচেয়ে বড় square number খোঁজো: √50 = √(25 × 2) = 5√2। আগে square number-এর তালিকা সামনে রাখুন (4, 9, 16, 25, 36, 49…)।
2. **যোগ-বিয়োগ:** √2-কে "x"-এর মতো ভাবো: 3√2 + 5√2 = 8√2 (3x + 5x = 8x)।
3. **Rationalise:** হরে root থাকলে উপর-নিচে সেই root দিয়ে গুণ: \(\frac{6}{\sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}\)।

**দুর্বল ছাত্রের সাধারণ ভুল:** √9 + √16 = √25 ভাবে। দেখান: 3 + 4 = 7, কিন্তু √25 = 5।

**চেক প্রশ্ন:** √12 সরল করো → 2√3। √3 × √3 = ? → 3।
### Easy start
**In one line:** a surd is a root that isn't a whole number — we keep it as a root to stay exact.

**Think of it like algebra:** treat \(\sqrt{2}\) like the letter x. \(3\sqrt{2} + 4\sqrt{2} = 7\sqrt{2}\), just like \(3x + 4x = 7x\).

**Steps to simplify:**
1. Find the biggest square number that divides into it (4, 9, 16, 25, 36…).
2. Split: \(\sqrt{18} = \sqrt{9 \times 2}\).
3. Root the square: \(= 3\sqrt{2}\).

**Tiny example:** \(\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}\)

**Remember:** \(\sqrt{a} \times \sqrt{a} = a\). To clear a root from the bottom, multiply top and bottom by that root.


### Learn
A **surd** is an irrational root left in root form, e.g. \(\sqrt{2}\), \(3\sqrt{5}\). Leaving surds gives **exact** answers.

**Rules**
- \(\sqrt{ab} = \sqrt{a}\sqrt{b}\), \(\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}\), \(\sqrt{a}\times\sqrt{a} = a\)
- **Simplify**: find the largest square factor. \(\sqrt{20} = \sqrt{4 \times 5} = 2\sqrt{5}\)
- **Add/subtract** like surds only: \(\sqrt{200} - \sqrt{32} = 10\sqrt{2} - 4\sqrt{2} = 6\sqrt{2}\)
- **Rationalise the denominator**: multiply top and bottom by the surd.
\[\frac{6}{\sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}\]
- For a denominator like \(a + \sqrt{b}\), multiply top and bottom by \(a - \sqrt{b}\) (difference of two squares):
\[\frac{2}{3 + \sqrt{5}} = \frac{2(3 - \sqrt{5})}{9 - 5} = \frac{3 - \sqrt{5}}{2}\]

### Key facts
- Simplified form has the **smallest possible** number under the root. [learn]
- A rationalised answer has **no root in the denominator**. [learn]
- \((\sqrt{a} + \sqrt{b})^2 = a + b + 2\sqrt{ab}\) — expand like brackets.

### Worked examples
#### Example 1
Simplify \(\sqrt{75} + \sqrt{12}\).
>>>
\(\sqrt{75} = \sqrt{25}\sqrt{3} = 5\sqrt{3}\); \(\sqrt{12} = 2\sqrt{3}\). Sum \(= 7\sqrt{3}\).

#### Example 2
Expand and simplify \((3 - \sqrt{2})^2\).
>>>
\((3 - \sqrt{2})(3 - \sqrt{2}) = 9 - 3\sqrt{2} - 3\sqrt{2} + 2 = 11 - 6\sqrt{2}\)

### Practice
#### Q1 [1 mark]
Simplify \(\sqrt{98}\).
>>>
\(\sqrt{49 \times 2} = 7\sqrt{2}\)

#### Q2 [2 marks]
Rationalise the denominator: \(\frac{10}{\sqrt{5}}\).
>>>
\(\frac{10\sqrt{5}}{5} = 2\sqrt{5}\)

#### Q3 [2 marks]
Write \(\frac{4}{\sqrt{3} - 1}\) in the form \(a + b\sqrt{3}\).
>>>
Multiply by \(\frac{\sqrt{3} + 1}{\sqrt{3} + 1}\): \(\frac{4(\sqrt{3}+1)}{3 - 1} = 2(\sqrt{3} + 1) = 2 + 2\sqrt{3}\).

### Common mistakes
- \(\sqrt{9 + 16} = 3 + 4\) ✘ (it is 5) — roots do not split over addition.
- Adding unlike surds: \(\sqrt{2} + \sqrt{3} \ne \sqrt{5}\).
- \((\sqrt{5})^2 = 25\) ✘ — it is 5.

### Teacher tip
Treat \(\sqrt{3}\) like an algebra letter (\(2\sqrt{3} + 5\sqrt{3}\) is like \(2x + 5x\)). He already knows how to collect like terms.

### Quiz
? \(\sqrt{48}\) simplified is
- \(2\sqrt{12}\)
+ \(4\sqrt{3}\)
- \(16\sqrt{3}\)
- \(3\sqrt{4}\)
= Largest square factor of 48 is 16.
? \(\frac{3}{\sqrt{6}}\) rationalised is
- \(\frac{\sqrt{6}}{3}\)
+ \(\frac{\sqrt{6}}{2}\)
- \(3\sqrt{6}\)
- \(\frac{1}{2}\)
= \(\frac{3\sqrt{6}}{6} = \frac{\sqrt{6}}{2}\).
? \(\sqrt{2} \times \sqrt{18} =\)
- \(\sqrt{20}\)
+ 6
- 36
- \(2\sqrt{9}\)
= \(\sqrt{36} = 6\).
# 2 Algebra and graphs

## m2.1 Introduction to algebra

### Teacher guide (বাংলা)
**সহজ কথায়:** Algebra-তে অক্ষর (x, n, a) মানে একটা অজানা সংখ্যা — একটা "বাক্স" যার ভেতরে সংখ্যা লুকানো। Substitution মানে বাক্সে সংখ্যা বসিয়ে হিসাব করা।

**বাস্তব উদাহরণ:** রিকশা ভাড়া = 20 টাকা + প্রতি km 15 টাকা → ভাড়া = 20 + 15k। 4 km গেলে: 20 + 15 × 4 = 80 টাকা।

**ক্লাসে যেভাবে বোঝাবেন:**
1. "3n" মানে 3 × n — গুণ চিহ্ন লুকানো থাকে।
2. Substitution-এ সংখ্যাটা সবসময় **bracket-এর ভেতরে** বসাতে শেখান: x = −3 হলে x² = (−3)² = 9।
3. "Think of a number" খেলা খেলুন — তারপর algebra দিয়ে দেখান কেন উত্তর সবসময় একই আসে। ছাত্র মজা পায়।

**দুর্বল ছাত্রের সাধারণ ভুল:** 2x² কে (2x)² ভাবা। বলুন "power শুধু তার ঠিক বাম পাশের জিনিসে লাগে।"

**চেক প্রশ্ন:** a = 4 হলে 3a − 5 = ? → 7।
### Easy start
**In one line:** a letter is a box with a hidden number inside.

**Think of it like a taxi fare:** fare = 20 + 15k, where k is the number of km. Change k, and the fare changes.

**Steps (substitution):**
1. Write the expression again.
2. Replace each letter with its number **in brackets**.
3. Work it out using BIDMAS.

**Tiny example:** \(5x - 2\) when \(x = 3\): \(5(3) - 2 = 13\).

**Remember:** \(3n\) means \(3 \times n\). With negatives, always use brackets: \((-2)^2 = 4\).


### Learn
- A **letter** stands for an unknown or general number. \(3n\) means \(3 \times n\); \(n^2\) means \(n \times n\); \(\frac{a}{b}\) means \(a \div b\).
- **Expression**: \(3x + 2\) (no equals sign). **Equation**: \(3x + 2 = 11\) (can be solved). **Formula**: \(A = lw\) (links quantities). **Identity**: true for all values.
- **Substitution**: replace each letter with its value **in brackets**, then follow the order of operations.

### Key facts
- Always use brackets when substituting negatives: if \(x = -3\), \(x^2 = (-3)^2 = 9\). [learn]
- \(2x^2\) means \(2 \times x^2\), **not** \((2x)^2\). [learn]

### Worked examples
#### Example 1
Find the value of \(3a^2 - 2ab\) when \(a = -2\) and \(b = 5\).
>>>
\(3(-2)^2 - 2(-2)(5) = 3(4) + 20 = 12 + 20 = 32\)

#### Example 2 — Formula
\(v = u + at\). Find v when \(u = 12\), \(a = -3\), \(t = 2.5\).
>>>
\(v = 12 + (-3)(2.5) = 12 - 7.5 = 4.5\)

### Practice
#### Q1 [2 marks]
\(P = \frac{x^2 - y}{2}\). Find P when \(x = -4\), \(y = 6\).
>>>
\(\frac{16 - 6}{2} = 5\)

#### Q2 [2 marks]
Write an expression for the total cost, in cents, of n pencils at 35 cents each and 3 pens at p cents each.
>>>
\(35n + 3p\)

### Common mistakes
- \(-3^2\) typed or written instead of \((-3)^2\).
- Writing \(5 + n\) as \(5n\).

### Teacher tip
Use "**think of a number**" puzzles (double it, add 6, halve it, subtract your number…) — the answer is always 3. Then show why with algebra. Instant buy-in.

### Quiz
? If \(x = -2\), \(4x^2 =\)
- −16
+ 16
- 64
- −8
= \(4 \times (-2)^2 = 4 \times 4 = 16\).
? Which is an equation?
- \(5x - 2\)
+ \(5x - 2 = 8\)
- \(A = \pi r^2\)
- \(x > 3\)
= An equation has an equals sign and can be solved for the unknown. (\(A = \pi r^2\) is a formula.)

## m2.2 Algebraic manipulation

### Teacher guide (বাংলা)
**সহজ কথায়:** **Expand** (বিস্তার) মানে bracket খুলে ফেলা; **factorise** (উৎপাদকে বিশ্লেষণ) মানে আবার bracket-এ ভরা। একটা অন্যটার উল্টো — যেমন জামার বোতাম খোলা আর লাগানো।

**বাস্তব উদাহরণ:** 3 বন্ধুর প্রত্যেককে একটা কলম (x টাকা) আর একটা খাতা (5 টাকা) দিলে খরচ 3(x + 5) = 3x + 15।

**ক্লাসে যেভাবে বোঝাবেন:**
1. **Grid/box method:** দুই bracket-এর পদগুলো টেবিলের উপরে আর বামে লিখে ঘরগুলো পূরণ করো, তারপর একই রকম পদ যোগ।
2. Factorise-এর ক্রম মুখস্থ করান: (১) common factor (২) difference of two squares a² − b² = (a − b)(a + b) (৩) x² + bx + c → "**গুণ করে c, যোগ করে b**" এমন দুই সংখ্যা।
3. Factorise করার পর **আবার expand করে মিলিয়ে দেখা** — নিজের উত্তর নিজে চেক করার অভ্যাস।

**দুর্বল ছাত্রের সাধারণ ভুল:** (x + 3)² = x² + 9 লেখা। Grid দিয়ে দেখান মাঝে 6x আসে।

**চেক প্রশ্ন:** x² + 7x + 12 factorise করো → (x + 3)(x + 4)।
### Easy start
**In one line:** expanding opens brackets; factorising puts them back.

**Think of it like packing a bag:** factorising packs things into brackets; expanding unpacks them.

**Steps to factorise \(x^2 + bx + c\):**
1. Find two numbers that **multiply to c**.
2. …and **add to b**.
3. Write \((x + \text{first})(x + \text{second})\).

**Tiny example:** \(x^2 + 5x + 6\): 2 × 3 = 6 and 2 + 3 = 5 → \((x + 2)(x + 3)\).

**Remember:** \((x + 3)^2\) is \(x^2 + 6x + 9\) — don't forget the middle term. Check by expanding your answer.


### Learn
**Expanding** removes brackets; **factorising** puts them back. They are opposites.

- Single bracket: \(3x(2x - 5) = 6x^2 - 15x\)
- Double brackets (FOIL or grid): \((x + 4)(x - 7) = x^2 - 7x + 4x - 28 = x^2 - 3x - 28\)
- Three brackets: expand two first, then multiply by the third.

**Factorising — check in this order:**
1. **Common factor**: \(6x^2 + 9x = 3x(2x + 3)\)
2. **Difference of two squares**: \(a^2 - b^2 = (a - b)(a + b)\); \(9x^2 - 25 = (3x - 5)(3x + 5)\)
3. **Quadratic** \(x^2 + bx + c\): find two numbers that **multiply to c** and **add to b**. \(x^2 + 2x - 15 = (x + 5)(x - 3)\)
4. **Quadratic** \(ax^2 + bx + c\): multiply a × c, split the middle term, group. \(2x^2 + 7x + 3\): \(ac = 6\), numbers 6 and 1: \(2x^2 + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3)\)
5. **Grouping**: \(ax + ay + bx + by = (a + b)(x + y)\)
6. **Cubic with common x**: \(x^3 - 4x^2 - 12x = x(x^2 - 4x - 12) = x(x - 6)(x + 2)\)

**Completing the square**: \(x^2 + bx + c = \left(x + \frac{b}{2}\right)^2 - \left(\frac{b}{2}\right)^2 + c\)
\[x^2 - 6x + 11 = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2\]

### Key facts
- "Factorise" means **factorise completely** (keep going until nothing more factorises). [learn]
- \((a + b)^2 = a^2 + 2ab + b^2\) — **not** \(a^2 + b^2\). [learn]
- Check a factorisation by expanding it back.

### Worked examples
#### Example 1 — Factorise completely
Factorise completely \(2x^2 - 18\).
>>>
Common factor first: \(2(x^2 - 9)\). Difference of two squares: \(2(x - 3)(x + 3)\).

#### Example 2 — Complete the square with a ≠ 1
Write \(2x^2 + 12x + 7\) in the form \(a(x + b)^2 + c\).
>>>
\(2(x^2 + 6x) + 7 = 2[(x + 3)^2 - 9] + 7 = 2(x + 3)^2 - 18 + 7 = 2(x + 3)^2 - 11\)
\(a = 2,\ b = 3,\ c = -11\)

### Practice
#### Q1 [2 marks]
Expand and simplify \((2x - 3)(x + 5) - 2x(x - 1)\).
>>>
\(2x^2 + 10x - 3x - 15 - 2x^2 + 2x = 9x - 15\)

#### Q2 [2 marks]
Factorise \(3x^2 - 10x - 8\).
>>>
\(ac = -24\); numbers −12 and 2. \(3x^2 - 12x + 2x - 8 = 3x(x - 4) + 2(x - 4) = (3x + 2)(x - 4)\)

#### Q3 [2 marks]
Factorise \(xy - 3y + 2x - 6\).
>>>
\(y(x - 3) + 2(x - 3) = (y + 2)(x - 3)\)

#### Q4 [3 marks]
Expand and simplify \((x + 1)(x - 2)(x + 3)\).
>>>
\((x + 1)(x - 2) = x^2 - x - 2\)
\((x^2 - x - 2)(x + 3) = x^3 + 3x^2 - x^2 - 3x - 2x - 6 = x^3 + 2x^2 - 5x - 6\)

#### Q5 [2 marks]
Write \(x^2 + 10x + 4\) in the form \((x + p)^2 + q\).
>>>
\((x + 5)^2 - 25 + 4 = (x + 5)^2 - 21\)

### Common mistakes
- \((x + 3)^2 = x^2 + 9\).
- Sign errors when expanding \(-2x(x - 1)\) (gives \(+2x\)).
- Stopping at \(2(x^2 - 9)\) when told to factorise completely.

### Teacher tip
Use the **grid (box) method** for expanding; then for factorising, draw the empty grid and ask him to fill it backwards. Same picture, both directions.

### Quiz
? \(x^2 - 49\) factorises to
- \((x - 7)^2\)
+ \((x - 7)(x + 7)\)
- \(x(x - 49)\)
- \((x - 49)(x + 1)\)
= Difference of two squares.
? \((x - 4)^2 =\)
- \(x^2 + 16\)
- \(x^2 - 16\)
+ \(x^2 - 8x + 16\)
- \(x^2 - 4x + 16\)
= \((x - 4)(x - 4)\).
? \(x^2 - 5x - 14 =\)
+ \((x - 7)(x + 2)\)
- \((x + 7)(x - 2)\)
- \((x - 14)(x + 1)\)
- \((x - 7)(x - 2)\)
= −7 × 2 = −14 and −7 + 2 = −5.

## m2.3 Algebraic fractions

### Teacher guide (বাংলা)
**সহজ কথায়:** Algebra-র ভগ্নাংশ ঠিক সাধারণ ভগ্নাংশের মতোই চলে — নিয়ম বদলায় না, শুধু সংখ্যার জায়গায় অক্ষর।

**বাস্তব উদাহরণ:** \(\frac{6}{8} = \frac{3}{4}\) কারণ উপর-নিচে 2 কেটে যায়। তেমনি \(\frac{x(x + 2)}{x}\) = x + 2, কারণ x কেটে যায়।

**ক্লাসে যেভাবে বোঝাবেন:**
1. পাশাপাশি দুটো লিখুন: সংখ্যার ভগ্নাংশ আর algebra-র ভগ্নাংশ। ছাত্র একই ধাপ কপি করবে।
2. **কাটাকাটির আগে factorise:** উপর-নিচ দুটোই factorise করো, তারপর পুরো bracket কাটো।
3. "শুধু গুণ আকারের জিনিস কাটা যায়, যোগ আকারের না।" \(\frac{x + 3}{3}\)-এ 3 কাটা যায় না।

**দুর্বল ছাত্রের সাধারণ ভুল:** বিয়োগে bracket ভুলে যাওয়া: −3(x − 2) = −3x **+ 6**।

**চেক প্রশ্ন:** \(\frac{x^2 - 9}{x + 3}\) = ? → x − 3।
### Easy start
**In one line:** algebraic fractions follow the same rules as normal fractions.

**Think of it like twins:** do the number version and the letter version side by side — the steps are identical.

**Steps to simplify:**
1. Factorise the top.
2. Factorise the bottom.
3. Cancel any **whole bracket** that appears on both.

**Tiny example:** \(\frac{x^2 + 2x}{x} = \frac{x(x + 2)}{x} = x + 2\).

**Remember:** you can only cancel things that are **multiplied**, never things that are added.


### Learn
Algebraic fractions follow **exactly the same rules as number fractions**.

- **Simplify**: factorise top and bottom fully, then cancel **whole brackets** (never single terms).
\[\frac{x^2 - 9}{x^2 + x - 6} = \frac{(x - 3)(x + 3)}{(x + 3)(x - 2)} = \frac{x - 3}{x - 2}\]
- **Add/subtract**: common denominator.
\[\frac{2}{x + 1} + \frac{3}{x - 2} = \frac{2(x - 2) + 3(x + 1)}{(x + 1)(x - 2)} = \frac{5x - 1}{(x + 1)(x - 2)}\]
- **Multiply/divide**: factorise, then cancel; for division flip the second fraction.

### Key facts
- You can cancel **factors**, not **terms**: \(\frac{x + 3}{3} \ne x\). [learn]
- Leave denominators in factorised form unless asked to expand.

### Worked examples
#### Example 1
Simplify \(\frac{4x^2 - 1}{6x^2 + x - 1}\).
>>>
Top: \((2x - 1)(2x + 1)\). Bottom: \(ac = -6\) → 3 and −2: \(6x^2 + 3x - 2x - 1 = 3x(2x + 1) - 1(2x + 1) = (3x - 1)(2x + 1)\).
Answer \(\frac{2x - 1}{3x - 1}\).

#### Example 2
Write as a single fraction: \(\frac{x}{3} - \frac{x - 2}{4}\).
>>>
\(\frac{4x - 3(x - 2)}{12} = \frac{4x - 3x + 6}{12} = \frac{x + 6}{12}\)

### Practice
#### Q1 [3 marks]
Simplify \(\frac{x^2 - 4x}{x^2 - 16}\).
>>>
\(\frac{x(x - 4)}{(x - 4)(x + 4)} = \frac{x}{x + 4}\)

#### Q2 [3 marks]
Write \(\frac{3}{x - 1} - \frac{2}{x + 2}\) as a single fraction in its simplest form.
>>>
\(\frac{3(x + 2) - 2(x - 1)}{(x - 1)(x + 2)} = \frac{x + 8}{(x - 1)(x + 2)}\)

#### Q3 [2 marks]
Simplify \(\frac{2x}{5} \div \frac{x^2}{15}\).
>>>
\(\frac{2x}{5} \times \frac{15}{x^2} = \frac{30x}{5x^2} = \frac{6}{x}\)

### Common mistakes
- Forgetting the bracket in \(-3(x - 2)\) → writing \(-3x - 6\).
- Cancelling the x in \(\frac{x + 6}{x}\).

### Teacher tip
Put a numeric fraction next to each algebraic one (e.g. \(\frac{2}{3} + \frac{3}{5}\) beside \(\frac{2}{x+1} + \frac{3}{x-2}\)). He copies the same steps.

### Quiz
? \(\frac{x^2 + 5x}{x} =\)
+ \(x + 5\)
- \(x^2 + 5\)
- \(5x\)
- \(x + 5x\)
= \(\frac{x(x + 5)}{x} = x + 5\).
? \(\frac{1}{x} + \frac{1}{y} =\)
- \(\frac{2}{x + y}\)
+ \(\frac{x + y}{xy}\)
- \(\frac{1}{xy}\)
- \(\frac{2}{xy}\)
= Common denominator xy.

## m2.4 Indices II

### Teacher guide (বাংলা)
**সহজ কথায়:** 1.7-এর power-এর নিয়মগুলো এখন অক্ষরের সাথে, আর সমীকরণ সমাধানে। মূল কৌশল: দুই পাশে **একই base** বানাও, তারপর power সমান করো।

**বাস্তব উদাহরণ:** \(2^x = 32\) — 32 কে 2-এর power-এ লিখি: 2⁵। তাহলে x = 5। "দুই পাশে একই ভাষায় কথা বলাও।"

**ক্লাসে যেভাবে বোঝাবেন:**
1. সংখ্যার base আর অক্ষর আলাদা করে হিসাব: \(3x^2 \times 4x^5\) = (3 × 4)(x²⁺⁵) = 12x⁷।
2. Bracket-এর বাইরের power ভেতরের **সবকিছুতে** লাগে: \((2x)^3 = 8x^3\)।
3. Prime power-এর তালিকা সামনে রাখুন: 4 = 2², 8 = 2³, 16 = 2⁴, 9 = 3², 27 = 3³, 25 = 5², 125 = 5³।

**দুর্বল ছাত্রের সাধারণ ভুল:** \((3a^2)^2 = 3a^4\) — 3-কেও square করতে হয় → 9a⁴।

**চেক প্রশ্ন:** \(3^x = 81\) হলে x? → 4।
### Easy start
**In one line:** use the index laws with letters, and solve by making the bases match.

**Think of it like translation:** write both sides "in the same language" (the same base), then compare the powers.

**Steps to solve \(4^x = 64\):**
1. Write both sides as powers of the same number: \(4 = 2^2\), \(64 = 2^6\).
2. So \(2^{2x} = 2^6\).
3. Powers are equal: \(2x = 6 \Rightarrow x = 3\).

**Tiny example:** \(x^3 \times x^4 = x^7\); \((x^2)^3 = x^6\).

**Remember:** a power outside a bracket hits **everything** inside: \((3x)^2 = 9x^2\).


### Learn
The same laws as 1.7, now with **letters** and to **solve equations**.

- \(5x^3 \times 2x^{-4} = 10x^{-1} = \frac{10}{x}\)
- \((3a^2b)^3 = 27a^6b^3\) (cube **every** factor, including the number)
- \(\left(\frac{16x^8}{y^4}\right)^{\frac{1}{4}} = \frac{2x^2}{y}\)
- **Solving**: write both sides with the same base, then equate the powers.
\[2^{x+1} = 32 \Rightarrow 2^{x+1} = 2^5 \Rightarrow x = 4\]

### Key facts
- Logarithms are **not** required — use same-base methods. [learn]
- Numbers in brackets are raised to the power too: \((2x)^3 = 8x^3\).

### Worked examples
#### Example 1
Simplify \(\left(\frac{27x^6}{y^{3}}\right)^{-\frac{2}{3}}\).
>>>
Flip: \(\left(\frac{y^3}{27x^6}\right)^{\frac{2}{3}}\). Cube root: \(\frac{y}{3x^2}\). Square: \(\frac{y^2}{9x^4}\).

#### Example 2
Solve \(9^{x} = 27\).
>>>
\(9 = 3^2\), \(27 = 3^3\): \(3^{2x} = 3^3 \Rightarrow 2x = 3 \Rightarrow x = \frac{3}{2}\).

### Practice
#### Q1 [2 marks]
Simplify \(\frac{12a^5b^2}{4a^2b^5}\).
>>>
\(3a^3b^{-3} = \frac{3a^3}{b^3}\)

#### Q2 [2 marks]
Solve \(4^{x - 1} = 8\).
>>>
\(2^{2(x-1)} = 2^3 \Rightarrow 2x - 2 = 3 \Rightarrow x = 2.5\)

#### Q3 [2 marks]
Find p if \(\frac{x^{p}}{x^{2}} = \sqrt{x}\).
>>>
\(x^{p - 2} = x^{\frac{1}{2}} \Rightarrow p = 2.5\)

### Common mistakes
- \((3a^2)^3 = 3a^6\) — the 3 must be cubed too (27).
- \(x^{-2} = -x^2\).

### Teacher tip
Get him to write every number as a prime power before solving (8 = 2³, 9 = 3², 125 = 5³). Once the bases match, the problem becomes a linear equation.

### Quiz
? \((2x^3)^4 =\)
- \(2x^{12}\)
- \(8x^7\)
+ \(16x^{12}\)
- \(16x^7\)
= \(2^4 = 16\), \(x^{3 \times 4} = x^{12}\).
? If \(5^{2x} = 125\), x =
- 3
+ 1.5
- 2
- 6
= \(125 = 5^3\), \(2x = 3\).

## m2.5 Equations

### Teacher guide (বাংলা)
**সহজ কথায়:** সমীকরণ মানে একটা **দাঁড়িপাল্লা** — দুই পাশ সমান। এক পাশে যা করবে, অন্য পাশেও ঠিক তাই করতে হবে, তাহলে ভারসাম্য থাকবে।

**বাস্তব উদাহরণ:** 3টা খাতা আর 20 টাকার একটা কলম মিলে 110 টাকা: 3x + 20 = 110 → 3x = 90 → x = 30 টাকা।

**ক্লাসে যেভাবে বোঝাবেন:**
1. **Linear:** "উল্টো কাজ করে x-কে একা করো" — +20 থাকলে −20, ×3 থাকলে ÷3।
2. **Simultaneous (সহসমীকরণ):** দুটো সমীকরণে একটা অক্ষরের সংখ্যা সমান করো, তারপর যোগ/বিয়োগে সেটা মুছে ফেলো। চিহ্ন একই হলে বিয়োগ, ভিন্ন হলে যোগ ("Same Sign Subtract")।
3. **Quadratic (দ্বিঘাত):** আগে সব এক পাশে এনে "= 0" করো। তারপর factorise → প্রতিটা bracket = 0। Factorise না হলে বা "2 d.p." চাইলে formula (formula sheet-এ দেওয়া থাকে)।

**দুর্বল ছাত্রের সাধারণ ভুল:** quadratic-এ "= 0" না করে factorise শুরু করা; দৈর্ঘ্যের প্রশ্নে ঋণাত্মক উত্তর রেখে দেওয়া।

**চেক প্রশ্ন:** 2x − 7 = 11 → x = 9। (x − 5)(x + 2) = 0 → x = 5 বা −2।
### Easy start
**In one line:** an equation is a balance — whatever you do to one side, do to the other.

**Think of it like a see-saw:** keep it level and you'll find the hidden number.

**Steps (linear):**
1. Get rid of anything **added or subtracted** to x (do the opposite).
2. Get rid of anything **multiplying** x (divide).
3. Check by putting your answer back in.

**Tiny example:** \(3x + 4 = 19\) → \(3x = 15\) → \(x = 5\). Check: 15 + 4 = 19 ✔

**Remember:** for a quadratic, make it "= 0" first, then factorise — each bracket = 0 gives an answer.


### Learn
**Linear**: do the same to both sides. Get rid of fractions by multiplying by the LCM of the denominators.
\[\frac{x + 2}{3} - \frac{x - 1}{4} = 2 \Rightarrow 4(x + 2) - 3(x - 1) = 24 \Rightarrow x + 11 = 24 \Rightarrow x = 13\]

**Simultaneous linear** — elimination (match coefficients, add or subtract) or substitution.

**Quadratic** \(ax^2 + bx + c = 0\) — rearrange to "= 0" first, then:
1. Factorise: \(x^2 - x - 12 = 0 \Rightarrow (x - 4)(x + 3) = 0 \Rightarrow x = 4\) or \(x = -3\)
2. Complete the square: \((x - 3)^2 = 5 \Rightarrow x = 3 \pm \sqrt{5}\)
3. Formula: \(x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}\) — use when it does not factorise or when the question asks for decimals/surds.

**Changing the subject**: undo operations in reverse order. If the subject appears **twice**, collect those terms on one side and **factorise**.

### Key facts
- Quadratic formula — printed on the formula sheet. [given]
- Answers to "give to 2 decimal places" questions usually signal the formula. [learn]
- Never divide by x when solving \(x^2 = 5x\) — you lose \(x = 0\). Factorise: \(x(x - 5) = 0\).

### Worked examples
#### Example 1 — Simultaneous
Solve \(3x + 2y = 16\) and \(5x - 4y = 1\).
>>>
Multiply the first by 2: \(6x + 4y = 32\). Add to the second: \(11x = 33 \Rightarrow x = 3\).
Substitute: \(9 + 2y = 16 \Rightarrow y = 3.5\).

#### Example 2 — Quadratic formula (Paper 4)
Solve \(2x^2 - 5x - 4 = 0\), giving answers to 2 decimal places.
>>>
\(a = 2, b = -5, c = -4\). \(x = \dfrac{5 \pm \sqrt{25 + 32}}{4} = \dfrac{5 \pm \sqrt{57}}{4}\)
\(x = 3.14\) or \(x = -0.64\) (2 d.p.)

#### Example 3 — Subject appears twice
Make x the subject of \(ax + 3 = bx - c\).
>>>
\(ax - bx = -c - 3 \Rightarrow x(a - b) = -c - 3 \Rightarrow x = \dfrac{-c - 3}{a - b}\) (or \(\dfrac{c + 3}{b - a}\))

### Practice
#### Q1 [3 marks]
Solve \(\frac{3}{x - 2} = \frac{5}{x + 4}\).
>>>
\(3(x + 4) = 5(x - 2) \Rightarrow 3x + 12 = 5x - 10 \Rightarrow 22 = 2x \Rightarrow x = 11\)

#### Q2 [3 marks]
Solve \(x^2 + 3x - 28 = 0\).
>>>
\((x + 7)(x - 4) = 0 \Rightarrow x = -7\) or \(x = 4\)

#### Q3 [3 marks]
Make r the subject of \(V = \frac{1}{3}\pi r^2 h\).
>>>
\(3V = \pi r^2 h \Rightarrow r^2 = \frac{3V}{\pi h} \Rightarrow r = \sqrt{\frac{3V}{\pi h}}\)

#### Q4 [4 marks]
The length of a rectangle is 3 cm more than its width. Its area is 40 cm². Form and solve an equation to find the width.
>>>
Width x: \(x(x + 3) = 40 \Rightarrow x^2 + 3x - 40 = 0 \Rightarrow (x + 8)(x - 5) = 0\).
\(x = 5\) (width cannot be −8). **Width 5 cm**.

#### Q5 [3 marks]
Solve \(x^2 - 4x - 1 = 0\) by completing the square. Leave your answers in surd form.
>>>
\((x - 2)^2 - 4 - 1 = 0 \Rightarrow (x - 2)^2 = 5 \Rightarrow x = 2 \pm \sqrt{5}\)

### Common mistakes
- Forgetting to rearrange to "= 0" before factorising.
- Using \(-b\) wrongly when b is negative (−(−5) = +5).
- Keeping a negative length as an answer in context.

### Teacher tip
For each quadratic, make him say **which method and why** before starting ("it factorises because…", "2 d.p. means formula"). Method choice is half the battle in Paper 2 vs Paper 4.

### Quiz
? Solve \(5 - 2x = 11\)
- 3
+ −3
- 8
- −8
= \(-2x = 6\), \(x = -3\).
? The solutions of \((x - 2)(x + 9) = 0\) are
- 2 and 9
+ 2 and −9
- −2 and 9
- −2 and −9
= Each bracket = 0.
? Make t the subject of \(v = u + at\)
+ \(t = \frac{v - u}{a}\)
- \(t = \frac{v + u}{a}\)
- \(t = v - u - a\)
- \(t = \frac{a}{v - u}\)
= Subtract u, then divide by a.

## m2.6 Inequalities

### Teacher guide (বাংলা)
**সহজ কথায়:** অসমতা (inequality) সমীকরণের মতোই সমাধান হয়, **একটা বাড়তি নিয়ম**: ঋণাত্মক সংখ্যা দিয়ে গুণ বা ভাগ করলে চিহ্ন উল্টে যায়।

**বাস্তব উদাহরণ:** "রাইডে উঠতে উচ্চতা কমপক্ষে 120 cm" → h ≥ 120। "বাসে সর্বোচ্চ 40 জন" → n ≤ 40।

**ক্লাসে যেভাবে বোঝাবেন:**
1. চিহ্ন কেন উল্টায়: 2 < 5, দুই পাশে −1 দিয়ে গুণ → −2 আর −5; এখন −2 > −5। নিজে দেখলে আর ভোলে না।
2. সংখ্যারেখা: < বা > হলে খালি বৃত্ত (সংখ্যাটা নেই), ≤ বা ≥ হলে ভরাট বৃত্ত (সংখ্যাটা আছে)।
3. গ্রাফে: ≤, ≥ হলে কঠিন রেখা, <, > হলে ড্যাশ রেখা। Cambridge-এ সাধারণত **অপ্রয়োজনীয় অংশ shade** করতে হয়।

**দুর্বল ছাত্রের সাধারণ ভুল:** −2x > 6 → x > −3 লেখা (চিহ্ন উল্টায়নি)। সঠিক: x < −3।

**চেক প্রশ্ন:** 3x − 1 ≤ 8 → x ≤ 3।
### Easy start
**In one line:** solve inequalities like equations — but **flip the sign** if you multiply or divide by a negative.

**Think of it like a rule at a fair:** "height ≥ 120 cm" — 120 is allowed, so it gets a **filled** dot.

**Steps:**
1. Solve like an equation.
2. If you divide or multiply by a negative number, flip < to > (and ≤ to ≥).
3. Show it on a number line: open circle for < >, filled circle for ≤ ≥.

**Tiny example:** \(-2x < 8\) → divide by −2 and flip → \(x > -4\).

**Remember:** filled dot = "included". On graphs Cambridge usually wants you to shade the part you **don't** want.


### Learn
Solve like equations, with one extra rule: **multiplying or dividing by a negative number reverses the inequality sign.**
\[-3x > 12 \Rightarrow x < -4\]

**Number lines**: open circle ○ for \(<\) or \(>\); closed circle ● for \(\le\) or \(\ge\).

<figure class="fig"><svg viewBox="0 0 520 90" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="13"><line x1="20" y1="45" x2="500" y2="45" stroke="#334155" stroke-width="2"/><g fill="#334155"><text x="60" y="75" text-anchor="middle">−3</text><text x="140" y="75" text-anchor="middle">−2</text><text x="220" y="75" text-anchor="middle">−1</text><text x="300" y="75" text-anchor="middle">0</text><text x="380" y="75" text-anchor="middle">1</text><text x="460" y="75" text-anchor="middle">2</text></g><line x1="140" y1="45" x2="380" y2="45" stroke="#2563eb" stroke-width="6"/><circle cx="140" cy="45" r="8" fill="#fff" stroke="#2563eb" stroke-width="3"/><circle cx="380" cy="45" r="8" fill="#2563eb"/><text x="260" y="22" text-anchor="middle" font-weight="700">−2 &lt; x ≤ 1</text></svg><figcaption>Open circle: not included. Closed circle: included.</figcaption></figure>

**Regions on a graph** (two variables):
- Draw the boundary line: **solid** for \(\le, \ge\); **dashed** for \(<, >\).
- Test a point (e.g. (0, 0)) to decide which side satisfies the inequality.
- Cambridge convention: **shade the unwanted region** (unless told otherwise).

### Key facts
- Reverse the sign when multiplying/dividing by a negative. [learn]
- Shade the region **not** required, unless the question says otherwise. [learn]
- Linear programming is **not** in this syllabus.

### Worked examples
#### Example 1
Solve \(2 - 3x \le 14\) and show the solution on a number line.
>>>
\(-3x \le 12 \Rightarrow x \ge -4\) (sign reversed). Closed circle at −4, arrow to the right.

#### Example 2 — Integer values
List the integers n that satisfy \(-5 < 2n + 1 \le 7\).
>>>
\(-6 < 2n \le 6 \Rightarrow -3 < n \le 3\). Integers: **−2, −1, 0, 1, 2, 3**.

#### Example 3 — Region
A triangular region is bounded by the lines \(y = 2\), \(x = 1\) and \(y = x\). It lies below \(y = 2\), to the right of \(x = 1\) and above \(y = x\). Write down the three inequalities that define it (boundaries included).
>>>
Region: \(y \le 2\), \(x \ge 1\), \(y \ge x\). (Use \(<\)/\(>\) if the boundary lines are dashed.)

### Practice
#### Q1 [2 marks]
Solve \(5x - 3 > 2x + 9\).
>>>
\(3x > 12 \Rightarrow x > 4\)

#### Q2 [3 marks]
Solve \(\frac{x}{3} + 2 \ge x - 4\).
>>>
\(x + 6 \ge 3x - 12 \Rightarrow 18 \ge 2x \Rightarrow x \le 9\)

#### Q3 [2 marks]
Find the largest integer x such that \(4(x - 3) < 13\).
>>>
\(4x - 12 < 13 \Rightarrow x < 6.25\). Largest integer **6**.

### Common mistakes
- Not reversing the sign when dividing by a negative.
- Shading the required region (Cambridge usually asks to shade the unwanted one).
- Solid/dashed line mix-up.

### Teacher tip
Show *why* the sign flips: 2 < 5, multiply both by −1 → −2 and −5. Which is bigger now? He will never forget after seeing it.

### Quiz
? Solve \(-2x < 8\)
- \(x < -4\)
+ \(x > -4\)
- \(x > 4\)
- \(x < 4\)
= Divide by −2 and reverse.
? On a number line, \(x \ge 3\) has
+ a closed circle at 3
- an open circle at 3
- no circle
- a closed circle at 4
= ≥ includes 3.

## m2.7 Sequences

### Teacher guide (বাংলা)
**সহজ কথায়:** ক্রম (sequence) হলো নিয়ম মেনে আসা সংখ্যার সারি। "nth term" হলো একটা সূত্র যা দিয়ে যেকোনো অবস্থানের সংখ্যা সরাসরি বের করা যায় — 100তম পদও এক লাফে।

**বাস্তব উদাহরণ:** সিঁড়িতে প্রতিটা ধাপ 3টা ইট বেশি: 5, 8, 11, 14… → 3n + 2। 50তম ধাপে = 152 ইট।

**ক্লাসে যেভাবে বোঝাবেন:**
1. **Linear:** পার্থক্য (difference) বের করো → সেটা n-এর সাথে বসে (3n)। তারপর "3-এর নামতা থেকে কত দূরে?" 3, 6, 9 বনাম 5, 8, 11 → +2।
2. **Quadratic:** দুইবার পার্থক্য নিলে সমান হয় → সেই সংখ্যার **অর্ধেক** n²-এর সাথে বসে।
3. দিয়াশলাইয়ের কাঠি বা ডট দিয়ে প্যাটার্ন বানিয়ে দেখান — ছবি থেকে সূত্র আসে।

**দুর্বল ছাত্রের সাধারণ ভুল:** nth term হিসেবে "+3" লেখা। বলুন "+3 হলো পরের পদে যাওয়ার নিয়ম, nth term না।"

**চেক প্রশ্ন:** 4, 7, 10, 13 → nth term? → 3n + 1।
### Easy start
**In one line:** the nth term is a formula that gives **any** term without listing them all.

**Think of it like a lift:** instead of walking up one floor at a time, the formula takes you straight to floor 100.

**Steps (linear sequence):**
1. Find the gap between terms (e.g. +3) → start with **3n**.
2. Write the 3 times table under the sequence: 3, 6, 9…
3. What do you add or subtract to get the real terms? That's the number at the end.

**Tiny example:** 5, 8, 11, 14 → gap 3 → 3, 6, 9, 12 → add 2 → \(3n + 2\).

**Remember:** for quadratic sequences, find the gap **of the gaps**, then halve it for the \(n^2\) number.


### Learn
- **Term-to-term rule**: how to get from one term to the next (e.g. "add 4", "multiply by 3").
- **Position-to-term (nth term)** \(T_n\): a formula in n.

**Linear** (constant first difference d): \(T_n = dn + (T_1 - d)\). 5, 8, 11, 14 → \(T_n = 3n + 2\).

**Quadratic** (constant **second** difference): coefficient of \(n^2\) = second difference ÷ 2. Then subtract \(an^2\) from each term and find the linear part.

**Cubic**: constant **third** difference; often linked to \(n^3\) (1, 8, 27, 64…). E.g. 2, 9, 28, 65 → \(n^3 + 1\).

**Exponential**: constant **ratio**: 3, 6, 12, 24 → \(T_n = 3 \times 2^{n-1}\).

### Key facts
- Linear: compare with the times table of the difference. [learn]
- Quadratic: \(a = \frac{\text{2nd difference}}{2}\). [learn]
- To test if a number is in a sequence, set \(T_n\) = the number and check n is a positive integer.

### Worked examples
#### Example 1 — Quadratic nth term
Find the nth term of 4, 11, 22, 37, 56, …
>>>
1st differences: 7, 11, 15, 19. 2nd differences: 4, 4, 4 → \(a = 2\), so \(2n^2\).
\(2n^2\): 2, 8, 18, 32, 50. Sequence − \(2n^2\): 2, 3, 4, 5, 6 → \(n + 1\).
\(T_n = 2n^2 + n + 1\). Check n = 3: 18 + 3 + 1 = 22 ✔

#### Example 2 — Is it in the sequence?
\(T_n = 4n - 3\). Is 99 a term?
>>>
\(4n - 3 = 99 \Rightarrow n = 25.5\), not an integer → **No**.

### Practice
#### Q1 [2 marks]
Find the nth term of 20, 17, 14, 11, …
>>>
d = −3: \(T_n = -3n + 23 = 23 - 3n\)

#### Q2 [3 marks]
Find the nth term of 0, 3, 8, 15, 24, …
>>>
2nd difference 2 → \(n^2\). Sequence − \(n^2\) = −1 each → \(T_n = n^2 - 1\)

#### Q3 [2 marks]
Find the nth term of 2, 10, 50, 250, …
>>>
Ratio 5: \(T_n = 2 \times 5^{n-1}\)

#### Q4 [2 marks]
Find the nth term of 0, 7, 26, 63, 124, …
>>>
Compare with \(n^3\): 1, 8, 27, 64, 125 → each term is 1 less: \(T_n = n^3 - 1\)

### Common mistakes
- Writing "+3" as the nth term instead of \(3n + 2\).
- Halving the **first** difference for quadratics.

### Teacher tip
Use matchstick or dot patterns: he builds pattern 1, 2, 3 then predicts pattern 50. Visual sequences make the nth term meaningful, not just a trick.

### Quiz
? nth term of 7, 12, 17, 22 is
- \(n + 5\)
+ \(5n + 2\)
- \(5n + 7\)
- \(7n + 5\)
= d = 5, first term 7 = 5 + 2.
? A quadratic sequence has second difference 6. The \(n^2\) coefficient is
- 6
+ 3
- 12
- 2
= Half the second difference.

## m2.8 Proportion

### Teacher guide (বাংলা)
**সহজ কথায়:** **Direct proportion (সরল সমানুপাত):** একটা বাড়লে অন্যটাও একই হারে বাড়ে → y = kx। **Inverse (ব্যস্ত সমানুপাত):** একটা বাড়লে অন্যটা কমে → y = k/x।

**বাস্তব উদাহরণ:** বেশি কেজি চাল কিনলে দাম বেশি → direct। একটা দেয়াল রং করতে বেশি শ্রমিক হলে সময় কম লাগে → inverse।

**ক্লাসে যেভাবে বোঝাবেন:**
1. সবসময় ৪ ধাপ: (১) সূত্র লেখো y = kx² বা y = k/x ইত্যাদি (২) দেওয়া জোড়া বসিয়ে k বের করো (৩) k দিয়ে সূত্র আবার লেখো (৪) প্রশ্নের উত্তর দাও।
2. প্রশ্নের কিওয়ার্ডে দাগ দেওয়ান: "square" → x², "square root" → √x, "inversely" → ভাগ।
3. প্রথম লাইনেই (সূত্র) নম্বর থাকে — তাই কখনো বাদ দিতে নেই।

**দুর্বল ছাত্রের সাধারণ ভুল:** "square of x" দেখেও y = kx লেখা।

**চেক প্রশ্ন:** y ∝ x, x = 2 হলে y = 10। x = 5 হলে y? → k = 5, y = 25।
### Easy start
**In one line:** direct = both go up together (y = kx); inverse = one goes up, the other goes down (y = k/x).

**Think of it like:** more kilos of rice → more cost (direct). More workers → less time (inverse).

**Steps:**
1. Write the formula (e.g. \(y = kx^2\)).
2. Put in the numbers you are given to find **k**.
3. Use the formula with k to answer the question.

**Tiny example:** \(y = kx\), y = 12 when x = 3 → k = 4 → when x = 5, y = 20.

**Remember:** underline the key word — "square", "cube", "root", "inversely" — before writing the formula.


### Learn
- **Direct proportion**: \(y \propto x \Rightarrow y = kx\). Also \(y \propto x^2\), \(y \propto \sqrt{x}\), \(y \propto x^3\), \(y \propto \sqrt[3]{x}\).
- **Inverse proportion**: \(y \propto \frac{1}{x} \Rightarrow y = \frac{k}{x}\); also \(\frac{1}{x^2}\), \(\frac{1}{\sqrt{x}}\), etc.

**Method (always 4 steps)**
1. Write the proportionality: \(y = kx^2\).
2. Substitute the given pair to find k.
3. Write the formula with k.
4. Use it to answer.

### Key facts
- The symbol \(\propto\) means "is proportional to" — he must know it. [learn]
- "Varies as" = "is proportional to"; "varies inversely" = "inversely proportional".

### Worked examples
#### Example 1
y is directly proportional to the square of x. When x = 3, y = 36. Find y when x = 5, and x when y = 64 (x > 0).
>>>
\(y = kx^2 \Rightarrow 36 = 9k \Rightarrow k = 4\). So \(y = 4x^2\).
x = 5: \(y = 100\). y = 64: \(x^2 = 16 \Rightarrow x = 4\).

#### Example 2 — Inverse
The time T to do a job is inversely proportional to the number of workers W. 6 workers take 10 days. How long for 4 workers?
>>>
\(T = \frac{k}{W} \Rightarrow 10 = \frac{k}{6} \Rightarrow k = 60\). \(T = \frac{60}{4} = 15\) days.

### Practice
#### Q1 [3 marks]
p is inversely proportional to the square root of q. p = 6 when q = 16. Find p when q = 9.
>>>
\(p = \frac{k}{\sqrt{q}} \Rightarrow 6 = \frac{k}{4} \Rightarrow k = 24\). \(p = \frac{24}{3} = 8\)

#### Q2 [2 marks]
y ∝ x³. When x is doubled, what happens to y?
>>>
\(k(2x)^3 = 8kx^3\) → y is **multiplied by 8**.

### Common mistakes
- Using \(y = kx\) when the question says "square of x".
- Forgetting to square-root at the end when finding x.

### Teacher tip
Make him underline the key phrase ("square", "inversely", "cube root") and write the formula **before** touching numbers. Two method marks come from that first line.

### Quiz
? y is inversely proportional to x. y = 4 when x = 5. k =
- 0.8
- 1.25
+ 20
- 9
= \(4 = \frac{k}{5}\).
? If \(y \propto x^2\) and x is tripled, y is
- tripled
- multiplied by 6
+ multiplied by 9
- multiplied by 27
= \(3^2 = 9\).
## m2.9 Graphs in practical situations

### Teacher guide (বাংলা)
**সহজ কথায়:** দুই রকম গ্রাফ আলাদা করে চিনতে হবে। **Distance–time:** ঢাল (gradient) = গতি। **Speed–time:** ঢাল = ত্বরণ (acceleration), আর **গ্রাফের নিচের ক্ষেত্রফল = দূরত্ব**।

**বাস্তব উদাহরণ:** স্কুলে হেঁটে যাওয়া, দোকানে থামা (সমান্তরাল রেখা = থেমে আছি), তারপর দ্রুত বাড়ি ফেরা (খাড়া রেখা = দ্রুত)।

**ক্লাসে যেভাবে বোঝাবেন:**
1. ঘরের মধ্যে নিজে হেঁটে দেখান: দ্রুত, থামা, ধীরে ফিরে আসা — ছাত্র গ্রাফ আঁকবে। তারপর ভূমিকা বদলান।
2. Speed–time গ্রাফের নিচের অংশ ত্রিভুজ, আয়তক্ষেত্র, trapezium-এ ভাগ করে ক্ষেত্রফল যোগ।
3. গড় গতি = মোট দূরত্ব ÷ মোট সময় (থেমে থাকার সময়ও গোনা হয়)।

**দুর্বল ছাত্রের সাধারণ ভুল:** distance–time গ্রাফের ক্ষেত্রফল বের করা, বা দুই গ্রাফ গুলিয়ে ফেলা। প্রথমে y-axis-এর নাম পড়তে বলুন।

**চেক প্রশ্ন:** 0 থেকে 20 m/s 10 সেকেন্ডে → ত্বরণ? → 2 m/s²।
### Easy start
**In one line:** read the y-axis first — it tells you which kind of graph it is.

**Think of it like a journey story:** flat line on a distance–time graph = you stopped for tea.

**Steps:**
1. **Distance–time:** gradient (rise ÷ run) = speed.
2. **Speed–time:** gradient = acceleration.
3. **Speed–time:** area under the graph = distance travelled.

**Tiny example:** speed rises from 0 to 10 m/s in 5 s → acceleration = 10 ÷ 5 = 2 m/s². Distance = ½ × 5 × 10 = 25 m.

**Remember:** steeper = faster. Average speed = **total** distance ÷ **total** time (include the stops).


### Learn
**Distance–time graph**
- Gradient = **speed**. Horizontal line = stopped. Steeper = faster.

**Speed–time graph**
- Gradient = **acceleration** (negative gradient = deceleration).
- **Area under the graph = distance travelled** (split into rectangles, triangles, trapezia).

<figure class="fig"><svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="12"><line x1="50" y1="180" x2="490" y2="180" stroke="#334155" stroke-width="2"/><line x1="50" y1="180" x2="50" y2="20" stroke="#334155" stroke-width="2"/><polygon points="50,180 150,60 350,60 450,180" fill="#bfdbfe"/><polyline points="50,180 150,60 350,60 450,180" fill="none" stroke="#1d4ed8" stroke-width="3"/><text x="85" y="110" fill="#1e3a8a" font-weight="700">accelerate</text><text x="220" y="50" fill="#1e3a8a" font-weight="700">constant speed</text><text x="400" y="110" fill="#1e3a8a" font-weight="700">decelerate</text><text x="250" y="130" text-anchor="middle" font-weight="700">area = distance</text><text x="270" y="205" text-anchor="middle">time (s)</text><text x="20" y="100" transform="rotate(-90 20 100)" text-anchor="middle">speed (m/s)</text></svg><figcaption>Gradient tells you acceleration; area tells you distance.</figcaption></figure>

**Conversion graphs**: read across then down (e.g. °C to °F, currency).

**Curved graphs**: estimate the gradient at a point by drawing a **tangent** and finding rise ÷ run.

### Key facts
- Distance–time: gradient = speed. [learn]
- Speed–time: gradient = acceleration, area = distance. [learn]
- Units: acceleration in m/s² when speed is m/s and time is s.
- Area of trapezium = ½(a + b)h — **not** on the formula sheet (only the triangle formula is). [learn]

### Worked examples
#### Example 1
A car accelerates uniformly from rest to 20 m/s in 8 s, travels at 20 m/s for 30 s, then decelerates uniformly to rest in 12 s. Find (a) the acceleration, (b) the total distance.
>>>
(a) \(\frac{20 - 0}{8} = 2.5\) m/s²
(b) Area of trapezium: parallel sides 30 and 50 (total time 8 + 30 + 12 = 50), height 20.
\(\frac{1}{2}(30 + 50) \times 20 = 800\) m

#### Example 2 — Average speed from a distance–time graph
Ali walks 1.2 km in 15 min, rests 10 min, then walks back home in 20 min. Find his average speed for the whole trip in km/h.
>>>
Total distance 2.4 km; total time 45 min = 0.75 h. Average speed = 2.4 ÷ 0.75 = **3.2 km/h** (the rest time counts).

### Practice
#### Q1 [2 marks]
A train's speed increases from 12 m/s to 30 m/s in 45 s. Find its acceleration.
>>>
\(\frac{30 - 12}{45} = 0.4\) m/s²

#### Q2 [3 marks]
A speed–time graph: 0 to 10 s speed rises from 0 to 15 m/s, then constant to 40 s. Find the distance in the first 40 s and the average speed.
>>>
Triangle: \(\frac{1}{2} \times 10 \times 15 = 75\); rectangle: \(30 \times 15 = 450\). Total **525 m**. Average speed \(= 525 \div 40 = 13.125\) m/s ≈ **13.1 m/s**.

### Common mistakes
- Finding the area of a distance–time graph (meaningless).
- Ignoring rest time in average speed.
- Mixing minutes and hours.

### Teacher tip
Act it out: walk across the room fast, stop, walk back slowly — he sketches the distance–time graph. Then swap roles.

### Quiz
? On a distance–time graph, a horizontal line means
- constant acceleration
+ stationary
- constant speed > 0
- deceleration
= Distance is not changing.
? The area under a speed–time graph gives
- acceleration
- speed
+ distance
- time
= Speed × time = distance.

## m2.10 Graphs of functions

### Teacher guide (বাংলা)
**সহজ কথায়:** একটা সূত্রের (যেমন y = x² − 2x − 3) টেবিল বানাও, বিন্দু বসাও, তারপর **মসৃণ বাঁকা রেখা** দিয়ে জোড়া দাও। দুই গ্রাফ যেখানে কাটে, সেখানকার x-মানগুলোই সমীকরণের সমাধান।

**বাস্তব উদাহরণ:** ক্রিকেট বলের পথ quadratic গ্রাফের মতো বাঁকা — সোজা লাইনে যায় না। তাই বিন্দুগুলো রুলার দিয়ে জোড়া যায় না।

**ক্লাসে যেভাবে বোঝাবেন:**
1. টেবিল পূরণে ক্যালকুলেটরে ঋণাত্মক সংখ্যা bracket-এ দিতে শেখান: (−2)² = 4।
2. প্রতিদিন একটা গ্রাফ খাতায় আঁকান (quadratic, cubic, reciprocal, exponential) — নিখুঁত আঁকা সহজ নম্বর।
3. গ্রাফ দিয়ে সমাধান: "যে গ্রাফ আছে = একটা সরলরেখা" — এভাবে সাজিয়ে সরলরেখাটা আঁকো, কাটাকাটি বিন্দুর x পড়ো।

**দুর্বল ছাত্রের সাধারণ ভুল:** বিন্দুগুলো রুলার দিয়ে জোড়া; reciprocal গ্রাফের দুই অংশ x = 0-এর উপর দিয়ে জুড়ে দেওয়া।

**চেক প্রশ্ন:** y = x² গ্রাফ থেকে x² = 9 সমাধান করতে কোন রেখা? → y = 9।
### Easy start
**In one line:** make a table, plot the points, join them with a smooth curve, and read the answers where graphs cross.

**Think of it like dot-to-dot — but curved:** a quadratic is a smooth U shape, not a zig-zag.

**Steps:**
1. Fill in the table (use brackets for negative x on the calculator).
2. Plot each point carefully with a small cross.
3. Join with one smooth curve (no ruler).

**Tiny example:** \(y = x^2\): x = −2, −1, 0, 1, 2 gives y = 4, 1, 0, 1, 4 → a U shape.

**Remember:** to solve an equation from a graph, find where the two lines **cross** and read the **x** values.


### Learn
He must draw and interpret graphs of \(y = ax^n\) with \(n \in \{-2, -1, -\tfrac{1}{2}, 0, \tfrac{1}{2}, 1, 2, 3\}\) (sums of up to three such terms), and exponential graphs \(y = ab^x + c\) (b a positive integer).

**Drawing from a table**
1. Complete the table (calculator — use brackets for negatives).
2. Plot points **accurately** (small crosses or dots).
3. Join with a **smooth curve** (not straight lines between points). Do not join across an asymptote.

**Solving equations graphically**: the solutions of \(f(x) = g(x)\) are the x-coordinates where the two graphs **cross**.
- E.g. to solve \(x^2 - 2x - 1 = x + 1\) using the graph of \(y = x^2 - 2x - 1\), draw \(y = x + 1\) and read the x-values at the intersections.

**Gradient of a curve**: draw a tangent at the point, pick two far-apart points on the tangent, gradient = \(\frac{\Delta y}{\Delta x}\).

### Key facts
- Smooth curve through all points; a reciprocal graph has two separate branches. [learn]
- To solve \(f(x) = k\), draw the horizontal line \(y = k\). [learn]
- Rearranging trick: to solve a new equation, write it as "(the curve you have) = (a straight line)".

### Worked examples
#### Example 1 — Completing a table
Complete the table for \(y = x^2 - 2x - 3\) for x = −2 to 4.
>>>
| x | −2 | −1 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|---|
| y | 5 | 0 | −3 | −4 | −3 | 0 | 5 |
Roots at x = −1 and x = 3; minimum at (1, −4); symmetrical about x = 1.

#### Example 2 — Using the graph to solve another equation
Using the graph of \(y = x^2 - 2x - 3\), what line should be drawn to solve \(x^2 - 3x - 5 = 0\)?
>>>
Rewrite: \(x^2 - 3x - 5 = 0 \Rightarrow x^2 - 2x - 3 = x + 2\).
Draw **\(y = x + 2\)**; the x-coordinates of the intersections are the solutions.

### Practice
#### Q1 [2 marks]
For \(y = \frac{12}{x}\), find y when x = −4, 1.5, 8.
>>>
−3, 8, 1.5

#### Q2 [2 marks]
For \(y = 2^x + 1\), complete for x = −1, 0, 1, 2, 3.
>>>
1.5, 2, 3, 5, 9

#### Q3 [2 marks]
The graph of \(y = x^3 - 3x\) is drawn. Which line should be drawn to solve \(x^3 - 5x + 1 = 0\)?
>>>
\(x^3 - 3x = 2x - 1\) → draw **\(y = 2x - 1\)**.

### Common mistakes
- \((-2)^2\) calculated as −4 in the table.
- Joining points with a ruler.
- Joining the two branches of a reciprocal graph across x = 0.

### Teacher tip
Give him one A4 graph paper per lesson for two weeks — draw one curve each class (quadratic, cubic, reciprocal, exponential). Accuracy in plotting is worth easy marks.

### Quiz
? To solve \(x^2 - 4 = 0\) from the graph of \(y = x^2\), draw
- \(y = -4\)
+ \(y = 4\)
- \(x = 4\)
- \(y = x - 4\)
= \(x^2 = 4\).
? For \(y = x^{-1}\), when x = 0.5, y =
- 0.5
- −2
+ 2
- −0.5
= \(\frac{1}{0.5} = 2\).

## m2.11 Sketching curves

### Teacher guide (বাংলা)
**সহজ কথায়:** Sketch মানে নিখুঁত গ্রাফ না, শুধু **আকৃতি আর গুরুত্বপূর্ণ বিন্দু** — x-axis কোথায় কাটে (roots), y-axis কোথায় কাটে, turning point, asymptote।

**বাস্তব উদাহরণ:** কারো মুখের স্কেচ — সব চুল আঁকি না, কিন্তু চোখ-নাক-মুখ ঠিক জায়গায় থাকতে হবে।

**ক্লাসে যেভাবে বোঝাবেন:**
1. পাঁচটা আকৃতি হাত দিয়ে দেখানোর খেলা: linear (/), quadratic (∪ বা ∩), cubic (S-এর মতো), reciprocal (দুই আলাদা অংশ), exponential (ধীরে শুরু, হঠাৎ খাড়া)।
2. Roots: y = 0 বসাও। y-intercept: x = 0 বসাও।
3. Turning point: complete the square → \((x - h)^2 + k\) হলে বিন্দু (h, k)। চিহ্ন উল্টায় — (x + 2)² হলে x = −2।

**দুর্বল ছাত্রের সাধারণ ভুল:** turning point-এর চিহ্ন ভুল, আর x² ঋণাত্মক হলে ∩ না এঁকে ∪ আঁকা।

**চেক প্রশ্ন:** y = (x − 1)(x − 5)-এর roots? → 1 আর 5।
### Easy start
**In one line:** a sketch shows the **shape** and the **important points**, not every point.

**Think of it like a map sketch:** you only mark the key places.

**Steps:**
1. Decide the shape (U, ∩, S-shape, two-part reciprocal, or exponential).
2. Find where it crosses the x-axis (put y = 0) and the y-axis (put x = 0).
3. Mark the turning point: \(y = (x - h)^2 + k\) turns at \((h, k)\).

**Tiny example:** \(y = (x - 2)(x - 6)\) → crosses x-axis at 2 and 6, y-axis at 12, lowest point at x = 4.

**Remember:** a positive \(x^2\) makes a U (smile); a negative \(x^2\) makes a ∩ (frown).


### Learn
A **sketch** shows the **shape and key features** — not an accurate plot. Label: intercepts with axes, turning points, asymptotes.

<figure class="fig"><svg viewBox="0 0 620 162" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="12"><g stroke="#94a3b8"><line x1="10" y1="80" x2="110" y2="80"/><line x1="60" y1="10" x2="60" y2="140"/><line x1="135" y1="80" x2="235" y2="80"/><line x1="185" y1="10" x2="185" y2="140"/><line x1="260" y1="80" x2="360" y2="80"/><line x1="310" y1="10" x2="310" y2="140"/><line x1="385" y1="80" x2="485" y2="80"/><line x1="435" y1="10" x2="435" y2="140"/><line x1="510" y1="80" x2="610" y2="80"/><line x1="560" y1="10" x2="560" y2="140"/></g><g fill="none" stroke="#2563eb" stroke-width="2.5"><line x1="15" y1="130" x2="105" y2="25"/><path d="M140,20 Q185,150 230,20"/><path d="M262,130 C290,-10 300,40 310,80 C320,120 330,170 358,25"/><path d="M440,15 Q446,72 482,76 M388,84 Q424,88 430,145"/><path d="M515,78 Q560,70 605,15"/></g><g text-anchor="middle" font-weight="700"><text x="60" y="150">linear</text><text x="185" y="150">quadratic</text><text x="310" y="150">cubic</text><text x="435" y="150">reciprocal</text><text x="560" y="150">exponential</text></g></svg><figcaption>Five shapes he must recognise and sketch.</figcaption></figure>

| Type | Example | Key features |
|---|---|---|
| Linear | \(y = 2x - 3\) | straight line, gradient 2, y-intercept −3 |
| Quadratic | \(y = (x - 1)(x - 5)\) | ∪ shape if \(a > 0\), ∩ if \(a < 0\); roots 1 and 5; line of symmetry x = 3 |
| Cubic | \(y = x(x - 2)(x + 3)\) | up to three roots; positive \(x^3\) rises to the right |
| Reciprocal | \(y = \frac{1}{x}\) | two branches; asymptotes x = 0 and y = 0 |
| Exponential | \(y = 2^x\) | passes (0, 1); asymptote y = 0 |

**Turning point from completing the square**: \(y = (x + p)^2 + q\) has minimum point \((-p, q)\).

### Key facts
- Roots = where y = 0; y-intercept = where x = 0. [learn]
- \(y = a(x - h)^2 + k\) → turning point \((h, k)\); line of symmetry \(x = h\). [learn]
- A repeated root (e.g. \((x - 2)^2\)) means the curve **touches** the x-axis there.

### Worked examples
#### Example 1
Sketch \(y = x^2 - 6x + 5\), showing the roots, y-intercept and turning point.
>>>
Roots: \((x - 1)(x - 5) = 0 \Rightarrow x = 1, 5\). y-intercept: 5.
Complete the square: \((x - 3)^2 - 4\) → minimum **(3, −4)**. ∪ shape through (0, 5), (1, 0), (5, 0).

#### Example 2
Sketch \(y = -(x + 2)(x - 1)(x - 3)\).
>>>
Roots −2, 1, 3. y-intercept: \(-(2)(-1)(-3) = -6\). Negative \(x^3\) coefficient → starts top-left, ends bottom-right.

### Practice
#### Q1 [3 marks]
Find the turning point of \(y = x^2 + 4x + 9\) and state whether it is a maximum or minimum.
>>>
\((x + 2)^2 + 5\) → **(−2, 5)**, minimum (positive \(x^2\)).

#### Q2 [2 marks]
Write down the equations of the asymptotes of \(y = \frac{3}{x}\).
>>>
\(x = 0\) and \(y = 0\).

#### Q3 [2 marks]
Write down the coordinates where \(y = 3^x\) crosses the y-axis, and the asymptote.
>>>
(0, 1); asymptote \(y = 0\).

### Common mistakes
- Turning point sign error: \((x + 2)^2 + 5\) gives x = −2, not +2.
- Drawing the cubic the wrong way round when the \(x^3\) coefficient is negative.

### Teacher tip
Flashcard game: show an equation, he shows the shape with his arms (∪, ∩, /, the two-branch reciprocal…). Then the reverse: you show the shape, he writes a possible equation.

### Quiz
? The minimum point of \(y = (x - 4)^2 - 7\) is
- (−4, −7)
+ (4, −7)
- (4, 7)
- (−7, 4)
= \((h, k) = (4, -7)\).
? \(y = 5^x\) crosses the y-axis at
- (0, 5)
+ (0, 1)
- (1, 0)
- (0, 0)
= \(5^0 = 1\).

## m2.13 Functions

### Teacher guide (বাংলা)
**সহজ কথায়:** Function হলো একটা **মেশিন** — ইনপুট দাও, নিয়ম মেনে আউটপুট দেয়। f(x) = 3x − 5 মানে "3 দিয়ে গুণ করো, তারপর 5 বিয়োগ"।

**বাস্তব উদাহরণ:** জুস মেশিনে কমলা দিলে জুস বের হয়। Inverse মেশিন হলে জুস দিলে কমলা ফেরত (কল্পনায়!) — মানে সব কাজ উল্টো ক্রমে।

**ক্লাসে যেভাবে বোঝাবেন:**
1. বাক্স আর তীর দিয়ে মেশিন আঁকুন: x → [×3] → [−5] → আউটপুট।
2. **Inverse:** উল্টো দিক থেকে উল্টো কাজ: [+5] → [÷3]। অথবা y = f(x) লিখে x আর y অদলবদল করে y-কে একা করো।
3. **Composite gf(x):** "**ভেতরেরটা আগে**" — f আগে, তারপর g। দুই মেশিন পাশাপাশি।

**দুর্বল ছাত্রের সাধারণ ভুল:** gf(x)-এ g আগে করা; \(f^{-1}(x)\)-কে \(\frac{1}{f(x)}\) ভাবা।

**চেক প্রশ্ন:** f(x) = 2x + 1 হলে f(4)? → 9। \(f^{-1}(x)\)? → (x − 1)/2।
### Easy start
**In one line:** a function is a machine: input → rule → output.

**Think of it like a juice machine:** put in x, it follows its steps, and out comes f(x).

**Steps:**
1. **f(4)**: put 4 wherever you see x.
2. **Inverse \(f^{-1}\)**: undo the steps in reverse order (or swap x and y, then rearrange).
3. **Composite gf(x)**: do **f first**, then put the answer into g.

**Tiny example:** \(f(x) = 2x + 1\): \(f(3) = 7\). Inverse: subtract 1, then halve → \(f^{-1}(x) = \frac{x - 1}{2}\).

**Remember:** \(f^{-1}\) means "undo", **not** "1 over".


### Learn
A **function** is a rule that maps each input to exactly one output. \(f(x) = 3x - 5\) means "multiply by 3, subtract 5".

- **Domain** = allowed inputs; **range** = resulting outputs.
- \(f(4) = 3(4) - 5 = 7\).
- **Inverse function** \(f^{-1}(x)\) undoes f. Method: write \(y = f(x)\), swap x and y, make y the subject.
- **Composite function** \(gf(x) = g(f(x))\): do **f first**, then g (work from the inside).

### Key facts
- \(gf(x)\) means f first, then g. [learn]
- \(f^{-1}(x)\) is **not** \(\frac{1}{f(x)}\). [learn]
- Domain and range of **composite** functions are not required.

### Worked examples
#### Example 1 — Inverse
\(f(x) = \frac{2x + 1}{3}\). Find \(f^{-1}(x)\).
>>>
\(y = \frac{2x + 1}{3}\). Swap: \(x = \frac{2y + 1}{3} \Rightarrow 3x = 2y + 1 \Rightarrow y = \frac{3x - 1}{2}\).
\(f^{-1}(x) = \frac{3x - 1}{2}\)

#### Example 2 — Composite
\(f(x) = \frac{3}{x + 2}\), \(g(x) = (3x + 5)^2\). Find \(fg(x)\) as a single fraction.
>>>
\(fg(x) = f(g(x)) = \frac{3}{(3x + 5)^2 + 2}\)
Expand: \((3x + 5)^2 + 2 = 9x^2 + 30x + 27\).
\(fg(x) = \frac{3}{9x^2 + 30x + 27} = \frac{3}{3(3x^2 + 10x + 9)} = \frac{1}{3x^2 + 10x + 9}\)

### Practice
#### Q1 [1 mark]
\(h(x) = 2x^2 + 3\). Find \(h(-3)\).
>>>
\(2(9) + 3 = 21\)

#### Q2 [2 marks]
\(f(x) = 3x - 5\), \(g(x) = x^2\). Find (a) \(gf(2)\) (b) \(fg(x)\).
>>>
(a) \(f(2) = 1\), \(g(1) = 1\). (b) \(f(x^2) = 3x^2 - 5\).

#### Q3 [2 marks]
\(f(x) = 7 - 2x\). Solve \(f(x) = f^{-1}(x)\).
>>>
\(f^{-1}(x) = \frac{7 - x}{2}\). \(7 - 2x = \frac{7 - x}{2} \Rightarrow 14 - 4x = 7 - x \Rightarrow x = \frac{7}{3}\)

### Common mistakes
- Doing g first for \(gf(x)\).
- Writing \(f^{-1}(x) = \frac{1}{3x - 5}\).

### Teacher tip
Draw function "machines" (boxes with arrows). Inverse = run the machines backwards with opposite operations. Composite = two machines in a row.

### Quiz
? \(f(x) = x + 4\), \(g(x) = 2x\). \(gf(1) =\)
- 6
+ 10
- 12
- 9
= \(f(1) = 5\), \(g(5) = 10\).
? If \(f(x) = 5x\), \(f^{-1}(x) =\)
- \(\frac{1}{5x}\)
+ \(\frac{x}{5}\)
- \(-5x\)
- \(x - 5\)
= Undo × 5 by ÷ 5.

# 3 Coordinate geometry

## m3.1 Coordinates

### Teacher guide (বাংলা)
**সহজ কথায়:** একটা বিন্দুর ঠিকানা (x, y) — আগে আড়াআড়ি (x), তারপর খাড়া (y)।

**বাস্তব উদাহরণ:** সিনেমা হলের সিট "Row D, Seat 7"-এর মতো — দুটো তথ্য দিলে জায়গাটা একদম নির্দিষ্ট।

**ক্লাসে যেভাবে বোঝাবেন:**
1. মন্ত্র: "**আগে করিডোর ধরে হাঁটো, তারপর সিঁড়ি দিয়ে ওঠো**" — x আগে, y পরে।
2. চারটা চতুর্ভাগ (quadrant) দেখান — বামে গেলে x ঋণাত্মক, নিচে গেলে y ঋণাত্মক।
3. গ্রাফ পেপারে battleship খেলা: আপনি একটা বিন্দু লুকান, ছাত্র coordinate বলে খুঁজবে।

**দুর্বল ছাত্রের সাধারণ ভুল:** (y, x) উল্টে লেখা; scale না দেখে প্রতি ঘর = 1 ধরে নেওয়া।

**চেক প্রশ্ন:** (0, −4) কোথায়? → y-axis-এর উপর, মূলবিন্দুর 4 ঘর নিচে।
### Easy start
**In one line:** a point's address is (across, up).

**Think of it like a cinema seat:** row and seat number — two numbers give the exact place.

**Steps:**
1. Start at (0, 0).
2. Move **across** by x (right is +, left is −).
3. Move **up** by y (up is +, down is −).

**Tiny example:** (3, −2) → 3 right, 2 down.

**Remember:** "Along the corridor, then up the stairs" — x first, then y.


### Learn
- A point is written **(x, y)** — x across first ("along the corridor, then up the stairs").
- Four quadrants; negative coordinates go left/down.
- Used in every graph topic, transformations and vectors.

### Key facts
- (x, y): horizontal first, vertical second. [learn]
- Points on the x-axis have y = 0; on the y-axis x = 0.

### Worked examples
#### Example 1
A(−2, 3), B(4, 3), C(4, −1). Find D so that ABCD is a rectangle.
>>>
AB is horizontal, BC vertical. D is below A and level with C: **D(−2, −1)**.

### Practice
#### Q1 [1 mark]
Write down the coordinates of the point where the line x = 5 meets the x-axis.
>>>
(5, 0)

#### Q2 [2 marks]
P(1, 2), Q(7, 2), R(4, 8). What type of triangle is PQR? Give a reason.
>>>
R is directly above the midpoint (4, 2) of PQ, so PR = QR → **isosceles**.

### Common mistakes
- Writing (y, x).
- Misreading scales where 1 square ≠ 1 unit.

### Teacher tip
Play "battleships" on a coordinate grid for 5 minutes — fast fluency with negative coordinates.

### Quiz
? The point (−3, 0) lies on
+ the x-axis
- the y-axis
- the line y = x
- the line x = 0
= y = 0 means on the x-axis.

## m3.2 Drawing linear graphs

### Teacher guide (বাংলা)
**সহজ কথায়:** y = 2x − 1-এর মতো সমীকরণ সবসময় **সরলরেখা**। তিনটা বিন্দু বের করো, বসাও, রুলার দিয়ে জোড়া দাও।

**বাস্তব উদাহরণ:** মোবাইল প্যাকেজ: 100 টাকা ফিক্সড + প্রতি GB 50 টাকা → খরচের গ্রাফ সোজা লাইন।

**ক্লাসে যেভাবে বোঝাবেন:**
1. ছোট টেবিল: x = −2, 0, 3 (প্রশ্নের সীমার দুই প্রান্ত আর 0)।
2. দুটো বিন্দু লাইন আঁকার জন্য, তৃতীয়টা **চেক** করার জন্য — তিনটা এক লাইনে না পড়লে কোথাও ভুল।
3. x = 3 হলো **খাড়া** রেখা, y = 3 হলো **আড়াআড়ি** রেখা — তিনটা বিন্দু লিখে দেখান।

**দুর্বল ছাত্রের সাধারণ ভুল:** লাইন বিন্দুগুলোর মাঝেই থামিয়ে দেওয়া — প্রশ্নের পুরো সীমা পর্যন্ত টানতে হবে।

**চেক প্রশ্ন:** y = 3x + 1, x = 2 হলে y? → 7।
### Easy start
**In one line:** pick 3 x-values, work out y, plot, join with a ruler.

**Think of it like a price list:** each x has its own y.

**Steps:**
1. Choose three x values (e.g. −1, 0, 2).
2. Put each into the equation to get y.
3. Plot the points and draw one straight line through them, across the whole range.

**Tiny example:** \(y = 2x + 1\): x = −1 → −1; x = 0 → 1; x = 2 → 5.

**Remember:** x = number is a **vertical** line; y = number is a **horizontal** line.


### Learn
To draw a straight line from its equation:
1. Choose 3 x-values (e.g. the ends of the given range and 0).
2. Work out y for each (a table).
3. Plot and join with a **ruler**, across the whole required range.

Quick method for \(ax + by = c\): find the two intercepts (put x = 0, then y = 0).

### Key facts
- Three points: two to draw, one to check. [learn]
- Draw the line across the **full** range given in the question.

### Worked examples
#### Example 1
Draw \(y = 2x - 1\) for \(-2 \le x \le 3\).
>>>
x = −2: y = −5; x = 0: y = −1; x = 3: y = 5. Plot (−2, −5), (0, −1), (3, 5) and join.

#### Example 2
Find the intercepts of \(3x + 4y = 12\).
>>>
x = 0: y = 3 → (0, 3). y = 0: x = 4 → (4, 0).

### Practice
#### Q1 [2 marks]
Complete the table for \(y = 4 - x\): x = −1, 0, 2, 5.
>>>
y = 5, 4, 2, −1

#### Q2 [1 mark]
Describe the line \(y = -2\).
>>>
A horizontal line passing through (0, −2).

### Common mistakes
- Stopping the line at the plotted points instead of the full range.
- Confusing \(x = 3\) (vertical) with \(y = 3\) (horizontal).

### Teacher tip
"x = a number" is **vertical** because every point on it has the same x. Get him to list three points on x = 3 — he sees it immediately.

### Quiz
? The line x = −4 is
+ vertical
- horizontal
- through the origin
- gradient −4
= All points have x = −4.

## m3.3 Gradient of linear graphs

### Teacher guide (বাংলা)
**সহজ কথায়:** Gradient (ঢাল) মানে রেখা কতটা খাড়া: **উপরে ওঠা ÷ পাশে যাওয়া** (rise ÷ run)।

**বাস্তব উদাহরণ:** পাহাড়ি রাস্তা — প্রতি 10 মিটার সামনে গেলে 1 মিটার উঠলে ঢাল 1/10। খাড়া সিঁড়ির ঢাল বেশি।

**ক্লাসে যেভাবে বোঝাবেন:**
1. রেখার উপর দুটো দূরের বিন্দু নিয়ে নিচে একটা সমকোণী ত্রিভুজ আঁকুন — খাড়া বাহু ÷ শোয়ানো বাহু।
2. চিহ্ন: বাম থেকে ডানে উপরে উঠলে +, নামলে −। "পাহাড়ে ওঠা ধনাত্মক, নামা ঋণাত্মক।"
3. সূত্র: \(\frac{y_2 - y_1}{x_2 - x_1}\) — উপরে **y**, নিচে **x**, একই ক্রমে বিয়োগ।

**দুর্বল ছাত্রের সাধারণ ভুল:** x ÷ y উল্টে করা, আর অক্ষের scale না দেখা।

**চেক প্রশ্ন:** (1, 2) আর (3, 8) দিয়ে যাওয়া রেখার ঢাল? → 6/2 = 3।
### Easy start
**In one line:** gradient = how steep = rise ÷ run.

**Think of it like a hill:** going up from left to right is positive; going down is negative.

**Steps:**
1. Pick two points on the line.
2. Rise = change in y (up or down).
3. Run = change in x (across). Gradient = rise ÷ run.

**Tiny example:** from (0, 1) to (2, 7): rise 6, run 2 → gradient 3.

**Remember:** y on **top**, x on the **bottom**: \(\frac{y_2 - y_1}{x_2 - x_1}\).


### Learn
**Gradient** = steepness = \(\dfrac{\text{change in } y}{\text{change in } x} = \dfrac{y_2 - y_1}{x_2 - x_1}\)

- Positive gradient: uphill (left to right). Negative: downhill. Zero: horizontal. Vertical: undefined.
- From a graph: pick two points far apart on the line, draw a right-angled triangle, rise ÷ run (watch the scales!).

### Key facts
- Gradient formula \(m = \frac{y_2 - y_1}{x_2 - x_1}\) — not given. [learn]
- Read the axis **scales** — squares are not always 1 unit.

### Worked examples
#### Example 1
Find the gradient of the line through (−1, 7) and (3, −5).
>>>
\(m = \frac{-5 - 7}{3 - (-1)} = \frac{-12}{4} = -3\)

### Practice
#### Q1 [2 marks]
Find the gradient of the line joining (2, 3) and (8, 6).
>>>
\(\frac{3}{6} = \frac{1}{2}\)

#### Q2 [2 marks]
The line through (1, k) and (4, 11) has gradient 2. Find k.
>>>
\(\frac{11 - k}{3} = 2 \Rightarrow k = 5\)

### Common mistakes
- Doing \(\frac{\Delta x}{\Delta y}\).
- Mixing the order: \(\frac{y_2 - y_1}{x_1 - x_2}\) gives the wrong sign.

### Teacher tip
Real-life: road signs show gradients like 1 : 10. Ask him to calculate the gradient of a ramp/staircase at home.

### Quiz
? Gradient of the line through (0, 0) and (2, −8) is
- 4
+ −4
- −0.25
- 0.25
= \(\frac{-8}{2} = -4\).

## m3.4 Length and midpoint

### Teacher guide (বাংলা)
**সহজ কথায়:** **Midpoint (মধ্যবিন্দু)** = দুই x-এর গড় আর দুই y-এর গড়। **Length (দৈর্ঘ্য)** = পিথাগোরাস — আড়াআড়ি পার্থক্য আর খাড়া পার্থক্য দিয়ে সমকোণী ত্রিভুজ।

**বাস্তব উদাহরণ:** দুই বন্ধুর বাসার ঠিক মাঝখানে দেখা করতে চাইলে — দুই ঠিকানার "গড়" জায়গা।

**ক্লাসে যেভাবে বোঝাবেন:**
1. মধ্যবিন্দু: "যোগ করো, 2 দিয়ে ভাগ করো" — x-এর জন্য একবার, y-এর জন্য একবার।
2. দৈর্ঘ্য: আগে দুই বিন্দু এঁকে নিচে সমকোণী ত্রিভুজ আঁকান; তারপর a² + b² = c²।
3. Formula মুখস্থের চেয়ে ছবি আঁকাটা বেশি জরুরি — সূত্র দেওয়া থাকে না।

**দুর্বল ছাত্রের সাধারণ ভুল:** midpoint-এ বিয়োগ করা; দৈর্ঘ্যে শেষে √ দিতে ভুলে যাওয়া।

**চেক প্রশ্ন:** (2, 4) আর (6, 10)-এর মধ্যবিন্দু? → (4, 7)।
### Easy start
**In one line:** midpoint = average of the coordinates; length = Pythagoras.

**Think of it like meeting a friend halfway:** the middle point is the average of your two places.

**Steps:**
1. Midpoint: \(\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)\).
2. Length: find the across-difference and the up-difference.
3. Square both, add, square-root.

**Tiny example:** (0, 0) and (6, 8): midpoint (3, 4); length \(\sqrt{36 + 64} = 10\).

**Remember:** sketch the right-angled triangle first — then the formula makes sense.


### Learn
For points \(A(x_1, y_1)\) and \(B(x_2, y_2)\):
- **Midpoint** = \(\left(\dfrac{x_1 + x_2}{2}, \dfrac{y_1 + y_2}{2}\right)\) — the average of the coordinates.
- **Length** \(AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}\) — this is just Pythagoras.

### Key facts
- Neither formula is on the formula sheet — think "average" and "Pythagoras". [learn]
- Leave length in surd form in Paper 2 if not exact, e.g. \(\sqrt{45} = 3\sqrt{5}\).

### Worked examples
#### Example 1
A(−3, 4), B(5, −2). Find the midpoint and the length of AB.
>>>
Midpoint \(\left(\frac{-3 + 5}{2}, \frac{4 - 2}{2}\right) = (1, 1)\)
Length \(= \sqrt{8^2 + (-6)^2} = \sqrt{100} = 10\)

#### Example 2 — Missing end point
M(2, 5) is the midpoint of PQ, with P(−1, 8). Find Q.
>>>
From P to M: x +3, y −3. Same again: Q = **(5, 2)**.

### Practice
#### Q1 [3 marks]
Find the length of the line joining (1, 2) and (7, 5), in the form \(a\sqrt{5}\).
>>>
\(\sqrt{36 + 9} = \sqrt{45} = 3\sqrt{5}\)

#### Q2 [2 marks]
Find the midpoint of (−4, −7) and (6, 1).
>>>
(1, −3)

### Common mistakes
- Subtracting in the midpoint formula.
- Forgetting the square root for length.

### Teacher tip
Always sketch the two points and the right-angled triangle before using the formula — the formula becomes common sense.

### Quiz
? The length between (0, 0) and (5, 12) is
- 17
+ 13
- 7
- 60
= \(\sqrt{25 + 144} = 13\).

## m3.5 Equations of linear graphs

### Teacher guide (বাংলা)
**সহজ কথায়:** y = mx + c — এখানে **m = ঢাল**, **c = y-অক্ষ যেখানে কাটে**। এই দুটো জানলেই রেখা জানা।

**বাস্তব উদাহরণ:** ট্যাক্সি ভাড়া = 50 টাকা (শুরুতেই) + প্রতি km 20 টাকা → y = 20x + 50। এখানে c = 50 (শুরুর ভাড়া), m = 20 (প্রতি km)।

**ক্লাসে যেভাবে বোঝাবেন:**
1. রেখার সমীকরণ বের করতে দুই ধাপ: (১) ঢাল m বের করো (২) একটা বিন্দু বসিয়ে c বের করো।
2. অন্য রূপে থাকলে (2x + 3y = 12) আগে **y-কে একা করো**, তারপর m আর c পড়ো।
3. একটা বিন্দু রেখার উপর কিনা দেখতে: x বসাও, y মিলছে কিনা দেখো।

**দুর্বল ছাত্রের সাধারণ ভুল:** 2x + 3y = 12 দেখে ঢাল 2 বলা। আগে y = … বানাতে হবে।

**চেক প্রশ্ন:** y = 5 − 2x-এর ঢাল আর c? → −2 আর 5।
### Easy start
**In one line:** in \(y = mx + c\), m is the steepness and c is where the line crosses the y-axis.

**Think of it like a taxi fare:** c is the starting charge, m is the charge per km.

**Steps to find the equation:**
1. Find the gradient m (rise ÷ run).
2. Put one point's x and y into \(y = mx + c\).
3. Solve for c, then write \(y = mx + c\).

**Tiny example:** gradient 2 through (1, 5): \(5 = 2(1) + c\) → c = 3 → \(y = 2x + 3\).

**Remember:** rearrange to "y = …" first before reading m and c.


### Learn
\[y = mx + c\]
- **m** = gradient, **c** = y-intercept.
- To find the equation of a line: find m, then substitute a point to find c.
- Rearrange other forms: \(2x + 3y = 12 \Rightarrow y = -\frac{2}{3}x + 4\) (gradient \(-\frac{2}{3}\), intercept 4).
- Lines \(x = k\) are vertical; \(y = k\) horizontal.

<figure class="fig"><svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="12"><line x1="20" y1="160" x2="280" y2="160" stroke="#94a3b8"/><line x1="80" y1="190" x2="80" y2="10" stroke="#94a3b8"/><line x1="30" y1="185" x2="250" y2="20" stroke="#2563eb" stroke-width="3"/><circle cx="80" cy="147" r="5" fill="#dc2626"/><text x="88" y="142" fill="#dc2626" font-weight="700">c (y-intercept)</text><path d="M150,95 L200,95 L200,57" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 3"/><text x="160" y="110" fill="#16a34a">run</text><text x="205" y="80" fill="#16a34a">rise</text><text x="210" y="45" font-weight="700">m = rise ÷ run</text></svg><figcaption>y = mx + c</figcaption></figure>

### Key facts
- Answers should be **fully simplified**, usually in the form \(y = mx + c\) or \(ax + by = c\) as asked. [learn]
- Read m and c only when the equation is in the form \(y = mx + c\).

### Worked examples
#### Example 1
Find the equation of the line through (2, 5) and (6, −3).
>>>
\(m = \frac{-3 - 5}{6 - 2} = -2\). \(5 = -2(2) + c \Rightarrow c = 9\). **\(y = -2x + 9\)**

#### Example 2
Find the gradient and y-intercept of \(5x - 2y = 8\).
>>>
\(-2y = -5x + 8 \Rightarrow y = \frac{5}{2}x - 4\). Gradient \(\frac{5}{2}\), intercept −4.

### Practice
#### Q1 [3 marks]
Find the equation of the line with gradient 3 passing through (−2, 1).
>>>
\(1 = 3(-2) + c \Rightarrow c = 7\). \(y = 3x + 7\)

#### Q2 [2 marks]
Does the point (4, 10) lie on \(y = 2x + 3\)? Show your working.
>>>
\(2(4) + 3 = 11 \ne 10\) → **No**.

### Common mistakes
- Reading the gradient of \(2x + 3y = 12\) as 2.
- Arithmetic slips when finding c with negative numbers.

### Teacher tip
Use a dynamic graph (desmos.com) for 5 minutes: change m and c with sliders while he predicts what happens. Then switch off and test.

### Quiz
? The y-intercept of \(y = 4 - 3x\) is
+ 4
- −3
- 3
- −4
= c = 4.
? The gradient of \(4x + 2y = 7\) is
- 4
- 2
+ −2
- 3.5
= \(y = -2x + 3.5\).

## m3.6 Parallel lines

### Teacher guide (বাংলা)
**সহজ কথায়:** সমান্তরাল রেখা (parallel) কখনো মেলে না, কারণ তাদের **ঢাল একই**। শুধু c আলাদা।

**বাস্তব উদাহরণ:** রেললাইনের দুই পাত — একই দিকে, একই খাড়াভাবে চলে, কখনো মেলে না।

**ক্লাসে যেভাবে বোঝাবেন:**
1. y = 2x + 1, y = 2x − 3, y = 2x + 5 একই গ্রাফে আঁকান — সবগুলো সমান্তরাল।
2. প্রশ্ন: "এই রেখার সমান্তরাল, (3, 1) দিয়ে যায়" → ঢাল কপি করো, তারপর বিন্দু বসিয়ে নতুন c।

**দুর্বল ছাত্রের সাধারণ ভুল:** একই c থাকলে সমান্তরাল ভাবা।

**চেক প্রশ্ন:** y = 4x − 7-এর সমান্তরাল রেখার ঢাল? → 4।
### Easy start
**In one line:** parallel lines have the **same gradient**.

**Think of it like railway tracks:** same direction, never meeting.

**Steps:**
1. Find the gradient of the given line.
2. Use the same gradient for the new line.
3. Put in the given point to find the new c.

**Tiny example:** parallel to \(y = 3x + 2\) through (1, 7): \(7 = 3 + c\) → \(y = 3x + 4\).

**Remember:** same m, different c.


### Learn
**Parallel lines have equal gradients.** \(y = 3x - 1\) and \(y = 3x + 8\) are parallel.

To find a parallel line through a point: keep the gradient, find the new c.

### Key facts
- Parallel ⟺ same gradient. [learn]

### Worked examples
#### Example 1
Find the equation of the line parallel to \(2x + y = 5\) that passes through (3, 1).
>>>
\(y = -2x + 5\) → gradient −2. \(1 = -2(3) + c \Rightarrow c = 7\). **\(y = -2x + 7\)**

### Practice
#### Q1 [2 marks]
Which two lines are parallel? A: \(y = 4x + 1\); B: \(2y = 8x - 3\); C: \(y = 1 - 4x\).
>>>
B: \(y = 4x - 1.5\). **A and B** (both gradient 4).

#### Q2 [3 marks]
Find the equation of the line through (−1, 6) parallel to the line through (0, 2) and (4, 4).
>>>
Gradient \(\frac{2}{4} = \frac{1}{2}\). \(6 = \frac{1}{2}(-1) + c \Rightarrow c = 6.5\). \(y = \frac{1}{2}x + 6.5\) (or \(2y = x + 13\)).

### Common mistakes
- Thinking lines with the same c are parallel.

### Teacher tip
Ask him "what changes and what stays the same?" for a family of parallel lines. Gradient stays, intercept changes.

### Quiz
? A line parallel to \(y = -5x + 2\) is
- \(y = 5x + 2\)
+ \(y = -5x - 9\)
- \(y = \frac{1}{5}x\)
- \(y = 2x - 5\)
= Same gradient −5.

## m3.7 Perpendicular lines

### Teacher guide (বাংলা)
**সহজ কথায়:** লম্ব রেখা (perpendicular) একে অপরকে 90°-এ কাটে। ঢালের নিয়ম: **উল্টাও আর চিহ্ন বদলাও** (2 → −½)।

**বাস্তব উদাহরণ:** খাতার লাইন আর মার্জিনের লাইন, বা "+" চিহ্নের দুই দাগ।

**ক্লাসে যেভাবে বোঝাবেন:**
1. গ্রাফ পেপারে 2/3 ঢালের রেখা আঁকুন, তারপর কাগজ 90° ঘুরিয়ে দেখান নতুন ঢাল −3/2।
2. মন্ত্র: "**Flip and change the sign**"। দুই ঢাল গুণ করলে −1 হয় — চেক করার উপায়।
3. Perpendicular bisector: **মধ্যবিন্দু** দিয়ে যায় + **লম্ব ঢাল**।

**দুর্বল ছাত্রের সাধারণ ভুল:** শুধু চিহ্ন বদলায় (3 → −3) বা শুধু উল্টায় (3 → ⅓)।

**চেক প্রশ্ন:** ঢাল 4-এর লম্ব ঢাল? → −¼।
### Easy start
**In one line:** perpendicular lines meet at 90°; their gradients are "flipped and sign-changed".

**Think of it like a plus sign (+):** one line goes across, the other up — a perfect corner.

**Steps:**
1. Take the gradient, e.g. 2 (which is \(\frac{2}{1}\)).
2. Flip it: \(\frac{1}{2}\). Change the sign: \(-\frac{1}{2}\).
3. Use it with the given point to find c.

**Tiny example:** perpendicular to \(y = 2x\) through (0, 3) → \(y = -\frac{1}{2}x + 3\).

**Remember:** the two gradients multiply to give −1.


### Learn
Two lines are **perpendicular** (meet at 90°) when the product of their gradients is −1:
\[m_1 \times m_2 = -1 \quad\Leftrightarrow\quad m_2 = -\frac{1}{m_1}\]
"**Flip and change the sign**": gradient \(\frac{2}{3}\) → perpendicular gradient \(-\frac{3}{2}\).

**Perpendicular bisector of AB**: passes through the **midpoint** of AB with the **perpendicular** gradient.

### Key facts
- Perpendicular gradient = negative reciprocal. [learn]
- Perpendicular bisector = midpoint + perpendicular gradient. [learn]

### Worked examples
#### Example 1 — Perpendicular bisector
A(1, 2), B(7, 6). Find the equation of the perpendicular bisector of AB.
>>>
Midpoint (4, 4). Gradient AB \(= \frac{4}{6} = \frac{2}{3}\) → perpendicular gradient \(-\frac{3}{2}\).
\(4 = -\frac{3}{2}(4) + c \Rightarrow c = 10\). **\(y = -\frac{3}{2}x + 10\)** (or \(3x + 2y = 20\)).

### Practice
#### Q1 [3 marks]
Find the equation of the line perpendicular to \(y = 4x - 3\) through (8, 1).
>>>
Gradient \(-\frac{1}{4}\). \(1 = -2 + c \Rightarrow c = 3\). \(y = -\frac{1}{4}x + 3\)

#### Q2 [2 marks]
Show that \(y = 2x + 1\) and \(x + 2y = 6\) are perpendicular.
>>>
Second: \(y = -\frac{1}{2}x + 3\). \(2 \times (-\frac{1}{2}) = -1\) ✔ perpendicular.

### Common mistakes
- Only changing the sign (3 → −3) or only flipping (3 → ⅓).
- Using an end point instead of the midpoint for a perpendicular bisector.

### Teacher tip
On squared paper, draw a line with gradient 2/3 and rotate the paper 90° — he sees the new line is −3/2. Then the rule makes sense.

### Quiz
? The gradient perpendicular to \(-\frac{4}{5}\) is
- \(\frac{4}{5}\)
- \(-\frac{5}{4}\)
+ \(\frac{5}{4}\)
- −4
= Flip and change sign.
? A perpendicular bisector passes through
- one end point
+ the midpoint
- the origin
- the y-intercept
= It bisects (cuts in half) the segment at 90°.
# 4 Geometry

## m4.1 Geometrical terms

### Teacher guide (বাংলা)
**সহজ কথায়:** জ্যামিতির শব্দগুলো (vocabulary) ঠিকমতো জানতে হবে, কারণ কারণ লিখতে গেলে ভুল শব্দে নম্বর কাটে। কোণের নাম: acute (সূক্ষ্ম < 90°), right (সমকোণ), obtuse (স্থূল 90°–180°), reflex (প্রবৃদ্ধ > 180°)।

**বাস্তব উদাহরণ:** ঘড়ির কাঁটা 3টায় সমকোণ, 1টায় সূক্ষ্মকোণ, 5টায় স্থূলকোণ।

**ক্লাসে যেভাবে বোঝাবেন:**
1. বৃত্তের অংশ: chord (জ্যা), tangent (স্পর্শক), arc (চাপ), sector (বৃত্তকলা — পিৎজার টুকরো), segment (বৃত্তাংশ — জ্যা আর চাপের মাঝের অংশ)।
2. চতুর্ভুজের বৈশিষ্ট্য মিলানোর কার্ড-খেলা: "কর্ণ সমান", "একজোড়া বাহু সমান্তরাল" ইত্যাদি কার্ড আকৃতির সাথে মেলাও।
3. Similar (সদৃশ) = আকৃতি এক, মাপ ভিন্ন; congruent (সর্বসম) = হুবহু এক।

**দুর্বল ছাত্রের সাধারণ ভুল:** sector আর segment গুলিয়ে ফেলা।

**চেক প্রশ্ন:** 200° কোণের নাম? → reflex।
### Easy start
**In one line:** geometry has its own words — using the right word earns marks.

**Think of it like football positions:** each word has one exact job.

**Key words to learn first:**
1. Angles: acute (< 90°), right (90°), obtuse (between 90° and 180°), reflex (> 180°).
2. Circle: radius, diameter, chord, tangent, arc, sector (pizza slice), segment (cut off by a chord).
3. Similar = same shape, different size. Congruent = exactly the same shape and size.

**Tiny example:** a clock at 3 o'clock shows a right angle.

**Remember:** a **sector** looks like a pizza slice; a **segment** looks like a slice cut off by a straight line.


### Learn
He must use the **correct vocabulary** in answers — reasons lose marks if the words are wrong.

- **Point, line, plane**; **parallel** (never meet), **perpendicular** (meet at 90°).
- **Angles**: acute (< 90°), right (= 90°), obtuse (90°–180°), reflex (180°–360°).
- **Triangles**: equilateral, isosceles, scalene, right-angled.
- **Quadrilaterals**: square, rectangle, rhombus, parallelogram, trapezium, kite — know their properties (sides, angles, diagonals, symmetry).
- **Polygons**: pentagon (5), hexagon (6), heptagon (7), octagon (8), nonagon (9), decagon (10). **Regular** = all sides and angles equal.
- **Solids**: cube, cuboid, prism, cylinder, pyramid, cone, sphere, hemisphere, frustum; **nets**.
- **Circle**: centre, radius, diameter, circumference, chord, tangent, arc, sector, segment.
- **Similar** = same shape, sides in the same ratio (scale factor). **Congruent** = identical shape and size. (Proving congruence is not required.)

| Quadrilateral | Diagonals |
|---|---|
| Square | equal, bisect at 90° |
| Rectangle | equal, bisect each other |
| Rhombus | bisect at 90° (not equal) |
| Parallelogram | bisect each other |
| Kite | one bisects the other at 90° |

### Key facts
- Segment = region between a chord and an arc; sector = region between two radii and an arc. [learn]
- A trapezium has exactly one pair of parallel sides.

### Worked examples
#### Example 1
Name the quadrilateral: diagonals are perpendicular, not equal, and bisect each other.
>>>
**Rhombus**.

### Practice
#### Q1 [2 marks]
Write down the mathematical name of (a) an angle of 215° (b) a solid with a circular base and a curved surface rising to a point.
>>>
(a) reflex (b) cone

#### Q2 [1 mark]
What is the name of the part of a circle between a chord and the arc it cuts off?
>>>
A segment.

### Common mistakes
- Mixing up sector and segment; chord and tangent.
- Calling every four-sided shape a "parallelogram".

### Teacher tip
Make a property-sorting card game: cards with properties ("diagonals equal", "one pair of parallel sides"…) to match to shapes.

### Quiz
? A line touching a circle at exactly one point is a
- chord
+ tangent
- radius
- secant
= A tangent touches once.
? A polygon with 9 sides is a
- heptagon
- decagon
+ nonagon
- octagon
= nona = 9.

## m4.2 Geometrical constructions

### Teacher guide (বাংলা)
**সহজ কথায়:** কম্পাস আর রুলার দিয়ে নিখুঁত আঁকা। IGCSE 0580-এ মূলত: তিন বাহু দেওয়া ত্রিভুজ আঁকা, কোণ ও রেখা মাপা, আর net (খোলা নকশা)।

**বাস্তব উদাহরণ:** একটা ত্রিভুজাকার জমির তিন দিকের মাপ জানা থাকলে ঠিক আকৃতিটা কাগজে আঁকা যায়।

**ক্লাসে যেভাবে বোঝাবেন:**
1. সবচেয়ে লম্বা বাহু রুলার দিয়ে আঁকো।
2. কম্পাসে দ্বিতীয় মাপ নিয়ে এক প্রান্ত থেকে বৃত্তচাপ (arc), তৃতীয় মাপ নিয়ে অন্য প্রান্ত থেকে আরেকটা arc — যেখানে কাটে, সেটাই তৃতীয় কোণা।
3. **Arc মুছবে না** — এগুলোই প্রমাণ, এতে নম্বর।

**দুর্বল ছাত্রের সাধারণ ভুল:** arc মুছে ফেলা; protractor-এর ভেতর-বাইরের স্কেল গুলিয়ে ফেলা।

**চেক প্রশ্ন:** 3 cm, 4 cm, 8 cm দিয়ে ত্রিভুজ হবে? → না, 3 + 4 < 8।
### Easy start
**In one line:** constructions are accurate drawings with a ruler and compasses — and you must leave your arcs.

**Think of it like a treasure map:** two circles (arcs) cross at exactly one hidden spot.

**Steps (triangle from three sides):**
1. Draw the longest side with a ruler.
2. Set compasses to the second length; draw an arc from one end.
3. Set compasses to the third length; draw an arc from the other end. Join the crossing point to both ends.

**Tiny example:** sides 6, 5, 4 cm → base 6 cm, arcs of 5 cm and 4 cm.

**Remember:** never rub out the arcs — they show the examiner your method.


### Learn
- **Measure** lines to the nearest mm and angles to the nearest degree (protractor — check which scale!).
- **Construct a triangle given three sides** (ruler and compasses only):
  1. Draw the longest side with a ruler.
  2. Set compasses to the second length, arc from one end.
  3. Set compasses to the third length, arc from the other end.
  4. Join the crossing point to both ends. **Leave the arcs showing** — they are the evidence.
- **Nets**: a 2D pattern that folds into a 3D solid. A cube has 11 different nets.

### Key facts
- Construction arcs **must be visible** — rubbing them out loses marks. [learn]
- Perpendicular bisector and angle bisector constructions are **not** required in 0580.

### Worked examples
#### Example 1
Construct triangle ABC with AB = 8 cm, BC = 6 cm, AC = 5 cm.
>>>
Draw AB = 8 cm. Compasses 5 cm from A, draw an arc; compasses 6 cm from B, draw an arc. Where they cross is C. Join AC and BC. Leave both arcs.

### Practice
#### Q1 [1 mark]
How many faces, edges and vertices does a triangular prism have?
>>>
5 faces, 9 edges, 6 vertices.

#### Q2 [2 marks]
Can a triangle be constructed with sides 3 cm, 4 cm and 8 cm? Explain.
>>>
No — 3 + 4 = 7 < 8, so the arcs from the ends of the 8 cm side will not meet.

### Common mistakes
- Using the protractor's wrong scale (inner vs outer).
- Not leaving construction arcs.

### Teacher tip
A good pair of compasses that does not slip is essential — check his equipment before the exam season.

### Quiz
? In a construction, the arcs should be
- rubbed out
+ left showing
- drawn in pen
- shaded
= They show the method.

## m4.3 Scale drawings

### Teacher guide (বাংলা)
**সহজ কথায়:** Scale drawing = আসল জিনিসের ছোট (বা বড়) নিখুঁত ছবি। **Bearing (দিক নির্ণয়)** = উত্তর দিক থেকে **ঘড়ির কাঁটার দিকে** মাপা কোণ, সবসময় **তিন অঙ্কে** (045°, 270°)।

**বাস্তব উদাহরণ:** গুগল ম্যাপের scale — 1 cm = 1 km। জাহাজ বা বিমান bearing দিয়ে দিক বলে।

**ক্লাসে যেভাবে বোঝাবেন:**
1. Bearing-এর তিন নিয়ম: (১) উত্তর থেকে শুরু (২) ঘড়ির কাঁটার দিকে (৩) তিন অঙ্ক।
2. "B-এর bearing **A থেকে**" → A-তে দাঁড়িয়ে উত্তরের দাগ আঁকো। "From" শব্দের পরের বিন্দুতে উত্তর রেখা।
3. Back bearing: 180° যোগ বা বিয়োগ (উত্তর 360°-এর কম রাখতে)।

**দুর্বল ছাত্রের সাধারণ ভুল:** 45° লেখা (045° হবে), আর ঘড়ির কাঁটার উল্টো দিকে মাপা।

**চেক প্রশ্ন:** ঠিক দক্ষিণের bearing? → 180°।
### Easy start
**In one line:** bearings are angles measured **clockwise from North**, written with 3 figures.

**Think of it like a clock face with North at 12:** East is 090°, South 180°, West 270°.

**Steps:**
1. Find the point you are measuring **from** and draw a North line there.
2. Measure clockwise from North to the line joining the two points.
3. Write it with 3 figures (e.g. 065°).

**Tiny example:** due East = 090°. The way back (West) = 090° + 180° = 270°.

**Remember:** "From" tells you where to draw North.


### Learn
- **Scale**: 1 : 200 means 1 cm on the drawing = 200 cm = 2 m in real life.
- **Bearings**: measured from **north**, **clockwise**, written with **three figures**: 045°, 120°, 300°.
- **Back bearing** (the bearing of A from B, given B from A): add or subtract 180°.

<figure class="fig"><svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="12"><line x1="90" y1="190" x2="90" y2="30" stroke="#334155" stroke-width="2"/><polygon points="90,22 84,36 96,36" fill="#334155"/><text x="96" y="30" font-weight="700">N</text><line x1="90" y1="190" x2="220" y2="100" stroke="#2563eb" stroke-width="3"/><path d="M90,140 A50,50 0 0 1 131,161" fill="none" stroke="#dc2626" stroke-width="2"/><text x="112" y="132" fill="#dc2626" font-weight="700">055°</text><circle cx="90" cy="190" r="4"/><text x="70" y="205">A</text><circle cx="220" cy="100" r="4"/><text x="225" y="95">B</text></svg><figcaption>Bearing of B from A = 055°: start at North, turn clockwise.</figcaption></figure>

### Key facts
- Bearings: from north, clockwise, three figures. [learn]
- "Bearing of B **from A**" → stand at A, draw north at A. [learn]
- Back bearing = bearing ± 180°.

### Worked examples
#### Example 1
The bearing of B from A is 055°. Find the bearing of A from B.
>>>
055° + 180° = **235°**

#### Example 2
A map scale is 1 : 50 000. A road is 7.4 cm on the map. Find the real length in km.
>>>
\(7.4 \times 50\,000 = 370\,000\) cm = 3700 m = **3.7 km**

### Practice
#### Q1 [1 mark]
The bearing of P from Q is 310°. Find the bearing of Q from P.
>>>
310° − 180° = **130°**

#### Q2 [2 marks]
A ship sails 8 km due east then 6 km due north. On a scale drawing with 1 cm : 2 km, how long is the line from start to finish?
>>>
Real distance \(\sqrt{64 + 36} = 10\) km → **5 cm** on the drawing.

### Common mistakes
- Measuring anticlockwise or from east.
- Writing 55° instead of 055°.

### Teacher tip
Use Google Maps of Dhaka: pick two landmarks, he estimates the bearing with a protractor on a printed map. Real places make bearings memorable.

### Quiz
? Due west as a bearing is
- 090°
- 180°
+ 270°
- 360°
= Clockwise from north: east 090, south 180, west 270.
? The bearing of X from Y is 200°. The bearing of Y from X is
+ 020°
- 380°
- 160°
- 110°
= 200 − 180 = 020°.

## m4.4 Similarity

### Teacher guide (বাংলা)
**সহজ কথায়:** Similar (সদৃশ) আকৃতি = একই আকৃতি, ভিন্ন মাপ। দৈর্ঘ্যের গুণক k হলে **ক্ষেত্রফল k²** গুণ আর **আয়তন k³** গুণ।

**বাস্তব উদাহরণ:** ছবি 2 গুণ বড় প্রিন্ট করলে কাগজ লাগে 4 গুণ (2²)। ছোট আর বড় কোকের বোতল — উচ্চতা 2 গুণ হলে আয়তন 8 গুণ।

**ক্লাসে যেভাবে বোঝাবেন:**
1. ছোট কিউব দিয়ে দেখান: পাশ 1 → 2 করলে মুখ 1 → 4 বর্গ, আয়তন 1 → 8 কিউব। ছাত্র নিজে গুনবে।
2. k বের করো = বড় দৈর্ঘ্য ÷ ছোট দৈর্ঘ্য (মিলিয়ে নেওয়া বাহু — সমান কোণের বিপরীত বাহু)।
3. উল্টো দিকে: ক্ষেত্রফলের অনুপাত থেকে k পেতে √, আয়তন থেকে ∛।

**দুর্বল ছাত্রের সাধারণ ভুল:** ক্ষেত্রফলে k² না দিয়ে k দিয়ে গুণ।

**চেক প্রশ্ন:** k = 3 হলে আয়তনের গুণক? → 27।
### Easy start
**In one line:** similar shapes are zoomed copies: lengths × k, areas × k², volumes × k³.

**Think of it like printing a photo bigger:** twice as wide and twice as tall needs 4 times the paper.

**Steps:**
1. Match the corresponding sides.
2. Scale factor k = big side ÷ small side.
3. Lengths × k, areas × k², volumes × k³.

**Tiny example:** k = 2. A 5 cm² shape becomes 5 × 4 = 20 cm².

**Remember:** going **backwards** from area → square-root; from volume → cube-root.


### Learn
Similar shapes: same angles, sides in the same ratio. If the **length scale factor is k**:
- **Area** scale factor = \(k^2\)
- **Volume** scale factor = \(k^3\)

To show two triangles are similar: show **all three angles are equal** (two pairs is enough, the third follows), giving reasons; or show all sides are in the same ratio.

**Finding a length**: match corresponding sides (opposite equal angles), find k = big ÷ small.

### Key facts
- Lengths × k, areas × k², volumes × k³. [learn]
- Going from area or volume back to length: square-root or cube-root. [learn]
- Mass of similar solids of the same material scales like volume (k³).

### Worked examples
#### Example 1 — Areas
Two similar triangles have corresponding sides 4 cm and 10 cm. The smaller has area 12 cm². Find the larger area.
>>>
\(k = \frac{10}{4} = 2.5\); area factor \(k^2 = 6.25\). Larger area \(= 12 \times 6.25 = 75\) cm².

#### Example 2 — Volume to length (Paper 4)
Two similar bottles have volumes 512 cm³ and 1728 cm³. The smaller is 16 cm tall. Find the height of the larger.
>>>
Volume factor \(\frac{1728}{512} = 3.375\). Length factor \(k = \sqrt[3]{3.375} = 1.5\). Height \(= 16 \times 1.5 = 24\) cm.

### Practice
#### Q1 [2 marks]
Triangle ABC is similar to triangle PQR. AB = 6, BC = 9, PQ = 10. Find QR.
>>>
\(k = \frac{10}{6} = \frac{5}{3}\). \(QR = 9 \times \frac{5}{3} = 15\)

#### Q2 [3 marks]
Two similar cones have surface areas 45 cm² and 80 cm². The volume of the smaller is 54 cm³. Find the volume of the larger.
>>>
\(k^2 = \frac{80}{45} = \frac{16}{9} \Rightarrow k = \frac{4}{3}\). \(k^3 = \frac{64}{27}\). Volume \(= 54 \times \frac{64}{27} = 128\) cm³.

#### Q3 [3 marks]
In triangle ABC, DE is parallel to BC with D on AB and E on AC. AD = 4, DB = 6, DE = 5. Find BC, and explain why the triangles are similar.
>>>
Angle A is common; angle ADE = angle ABC (corresponding angles, DE ∥ BC). So ADE and ABC are similar.
\(k = \frac{AB}{AD} = \frac{10}{4} = 2.5\). \(BC = 5 \times 2.5 = 12.5\)

### Common mistakes
- Using k instead of k² for areas.
- In Q3, using AD : DB (4 : 6) as the ratio instead of AD : AB (4 : 10).

### Teacher tip
Two sizes of the same box (e.g. small and large cereal packs) or cubes made of unit cubes: double the side → count the faces and cubes. He discovers ×4 and ×8 himself.

### Quiz
? Length scale factor 3 gives volume scale factor
- 3
- 9
+ 27
- 6
= \(3^3 = 27\).
? Areas 9 cm² and 25 cm² (similar shapes) give length ratio
- 9 : 25
+ 3 : 5
- 81 : 625
- 1 : 3
= Square-root the area ratio.

## m4.5 Symmetry

### Teacher guide (বাংলা)
**সহজ কথায়:** **Line symmetry (রেখা প্রতিসাম্য):** ভাঁজ করলে দুই অংশ মিলে যায়। **Rotational symmetry:** এক পাক ঘুরাতে গিয়ে কতবার একই রকম দেখায় — সেটাই order।

**বাস্তব উদাহরণ:** প্রজাপতির রেখা প্রতিসাম্য; ফ্যানের তিন পাখার ঘূর্ণন প্রতিসাম্য order 3।

**ক্লাসে যেভাবে বোঝাবেন:**
1. কাগজ কেটে আকৃতি বানিয়ে ভাঁজ করে দেখান — parallelogram ভাঁজ করলে মেলে না, তাই line symmetry নেই।
2. ট্রেসিং পেপার ঘুরিয়ে order গুনুন (পরীক্ষায় ট্রেসিং পেপার চাওয়া যায়)।
3. 3D: plane of symmetry = এমন সমতল কাটা যাতে দুই অর্ধেক আয়নার প্রতিবিম্ব।

**দুর্বল ছাত্রের সাধারণ ভুল:** "order 0" লেখা — ন্যূনতম order 1।

**চেক প্রশ্ন:** বর্গের কয়টা রেখা প্রতিসাম্য? → 4।
### Easy start
**In one line:** line symmetry = fold and match; rotational symmetry = turn and match.

**Think of it like a butterfly (line) and a fan (rotation).**

**Steps:**
1. Lines: imagine folding — do both halves match exactly?
2. Rotation: turn the shape a full circle; count how many times it looks the same.
3. That count is the order (minimum 1).

**Tiny example:** a rectangle has 2 lines of symmetry and rotational order 2.

**Remember:** a regular shape with n sides has n lines and order n.


### Learn
**2D**
- **Line symmetry**: a mirror line splits the shape into two matching halves.
- **Rotational symmetry order**: how many times the shape looks the same in one full turn. (Order 1 = no rotational symmetry.)

| Shape | Lines | Rotational order |
|---|---|---|
| Equilateral triangle | 3 | 3 |
| Square | 4 | 4 |
| Rectangle | 2 | 2 |
| Rhombus | 2 | 2 |
| Parallelogram | 0 | 2 |
| Kite | 1 | 1 |
| Regular n-gon | n | n |

**3D**
- **Plane of symmetry**: a flat slice dividing a solid into two mirror halves (a cuboid has 3).
- **Axis of symmetry**: a line the solid can rotate around and look the same (a cone/cylinder: infinitely many planes through the axis).

### Key facts
- A regular polygon with n sides has n lines and rotational order n. [learn]
- A parallelogram has **no** lines of symmetry. [learn]

### Worked examples
#### Example 1
How many planes of symmetry does a cuboid (with all edges different lengths) have?
>>>
**3** — one parallel to each pair of faces.

### Practice
#### Q1 [2 marks]
Write down the number of lines of symmetry and the order of rotational symmetry of a regular hexagon.
>>>
6 lines, order 6.

#### Q2 [1 mark]
How many planes of symmetry does a cube have?
>>>
9 (3 parallel to faces + 6 through opposite edges).

### Common mistakes
- Saying a parallelogram has 2 lines of symmetry (fold it — it doesn't work).
- Saying "order 0" — the smallest order is 1.

### Teacher tip
Tracing paper is allowed in the exam (ask the invigilator). Practise using it for rotational symmetry.

### Quiz
? Rotational order of a rectangle
- 1
+ 2
- 4
- 0
= It matches itself twice in a full turn.

## m4.6 Angles

### Teacher guide (বাংলা)
**সহজ কথায়:** কয়েকটা মূল নিয়ম দিয়ে সব কোণের প্রশ্ন হয়: সরলরেখায় 180°, এক বিন্দুর চারপাশে 360°, ত্রিভুজে 180°, চতুর্ভুজে 360°, বিপ্রতীপ কোণ সমান। সমান্তরাল রেখায়: corresponding (অনুরূপ) সমান, alternate (একান্তর) সমান, co-interior যোগফল 180°।

**বাস্তব উদাহরণ:** রাস্তার জেব্রা ক্রসিং বা রেললাইনের উপর দিয়ে যাওয়া রাস্তা — সমান্তরাল রেখা আর ছেদক রেখা।

**ক্লাসে যেভাবে বোঝাবেন:**
1. আকৃতি দিয়ে চিনানো: F-আকৃতি = corresponding, Z-আকৃতি = alternate, C-আকৃতি = co-interior। কিন্তু **উত্তরে F/Z লেখা যাবে না** — পুরো নাম লিখতে হবে।
2. প্রতিটা ধাপ তিন অংশে: "কোণ = মান (কারণ)"। যেমন: angle PQD = 68° (alternate angles, AB ∥ CD)।
3. বহুভুজ: বহিঃস্থ কোণগুলোর যোগফল সবসময় 360°; সুষম বহুভুজের একটা বহিঃকোণ = 360 ÷ n।

**দুর্বল ছাত্রের সাধারণ ভুল:** কারণ না লেখা, বা alternate আর corresponding গুলিয়ে ফেলা।

**চেক প্রশ্ন:** সুষম ষড়ভুজের অন্তঃকোণ? → বহিঃকোণ 60°, তাই 120°।
### Easy start
**In one line:** a few angle facts solve almost every angle question — always write the reason.

**Think of it like shapes in the letters:** F = corresponding (equal), Z = alternate (equal), C = co-interior (add to 180°).

**Key facts:**
1. Straight line = 180°; around a point = 360°.
2. Triangle = 180°; quadrilateral = 360°.
3. Exterior angles of any polygon add to 360°.

**Tiny example:** two angles of a triangle are 50° and 60° → third = 180 − 110 = 70°.

**Remember:** write the full reason ("alternate angles"), never just "Z".


### Learn
**Basic facts** (state these exact reasons in answers)
- Angles on a straight line sum to 180°.
- Angles at a point sum to 360°.
- Vertically opposite angles are equal.
- Angles in a triangle sum to 180°; in a quadrilateral, 360°.
- Base angles of an isosceles triangle are equal.

**Parallel lines**

<figure class="fig"><svg viewBox="0 0 520 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="12"><g stroke="#334155" stroke-width="2"><line x1="20" y1="50" x2="160" y2="50"/><line x1="20" y1="120" x2="160" y2="120"/><line x1="60" y1="10" x2="120" y2="160"/><line x1="190" y1="50" x2="330" y2="50"/><line x1="190" y1="120" x2="330" y2="120"/><line x1="230" y1="10" x2="290" y2="160"/><line x1="360" y1="50" x2="500" y2="50"/><line x1="360" y1="120" x2="500" y2="120"/><line x1="400" y1="10" x2="460" y2="160"/></g><g fill="#2563eb" fill-opacity=".35"><path d="M76,50 L96,50 A20,20 0 0 0 83,32 Z"/><path d="M104,120 L124,120 A20,20 0 0 0 111,102 Z"/><path d="M246,50 L226,50 A20,20 0 0 1 253,68 Z"/><path d="M274,120 L294,120 A20,20 0 0 0 267,102 Z"/></g><g fill="#dc2626" fill-opacity=".35"><path d="M416,50 L436,50 A20,20 0 0 1 423,68 Z"/><path d="M444,120 L464,120 A20,20 0 0 0 437,102 Z"/></g><g font-weight="700" text-anchor="middle"><text x="90" y="160">corresponding: equal (F)</text><text x="260" y="160">alternate: equal (Z)</text><text x="430" y="160">co-interior: sum 180° (C)</text></g></svg><figcaption>The three parallel-line angle facts.</figcaption></figure>

**Polygons** (n sides)
- Sum of **exterior** angles = 360°. Each exterior angle of a regular polygon = \(\frac{360°}{n}\).
- Sum of **interior** angles = \((n - 2) \times 180°\).
- Interior + exterior = 180° at each vertex.

**Three-letter notation**: angle ABC is the angle **at B**.

### Key facts
- Use the correct words: "corresponding", "alternate", "co-interior" — not "F-angles" or "Z-angles" in written reasons. [learn]
- Exterior angles of any polygon sum to 360°. [learn]
- Interior angle sum \((n - 2) \times 180°\). [learn]

### Worked examples
#### Example 1 — Regular polygon
Each interior angle of a regular polygon is 156°. How many sides does it have?
>>>
Exterior angle \(= 180 - 156 = 24°\). \(n = \frac{360}{24} = 15\) sides.

#### Example 2 — With reasons
In the diagram, AB is parallel to CD, and a line crosses them at P (on AB) and Q (on CD). Angle APQ = 68°. Find angle PQD, giving a reason.
>>>
Angle APQ and angle PQD are **alternate angles** (AB ∥ CD), so angle PQD = **68°**.

### Practice
#### Q1 [2 marks]
Find the sum of the interior angles of a hexagon, and each interior angle if it is regular.
>>>
\((6 - 2) \times 180 = 720°\). Each \(= 120°\).

#### Q2 [2 marks]
The angles of a quadrilateral are x, 2x, 3x and 90°. Find x.
>>>
\(6x + 90 = 360 \Rightarrow x = 45°\)

#### Q3 [3 marks]
Triangle ABC is isosceles with AB = AC and angle BAC = 40°. The line BC is extended to D. Find angle ACD, giving reasons.
>>>
Base angles equal: angle ABC = angle ACB = \(\frac{180 - 40}{2} = 70°\) (isosceles triangle, angles in a triangle sum to 180°).
Angle ACD = 180 − 70 = **110°** (angles on a straight line).

### Common mistakes
- Confusing alternate and corresponding.
- Using 360/n for the **interior** angle.
- Writing "Z angles" as a reason.

### Teacher tip
Insist on the **"angle + value + reason"** layout for every step: "angle PQD = 68° (alternate angles, AB ∥ CD)". Make it a habit now; it carries straight into circle theorems.

### Quiz
? Each exterior angle of a regular octagon is
- 135°
+ 45°
- 60°
- 40°
= 360 ÷ 8 = 45°.
? Co-interior angles between parallel lines
- are equal
+ add up to 180°
- add up to 360°
- add up to 90°
= They are supplementary.
? Interior angle sum of a pentagon
- 360°
+ 540°
- 720°
- 900°
= (5 − 2) × 180.

## m4.7 Circle theorems I

### Teacher guide (বাংলা)
**সহজ কথায়:** বৃত্তের ভেতরে কোণের ছয়টা "জাদুকরী নিয়ম"। প্রতিটার নাম মুখস্থ করে কারণ হিসেবে লিখতে হবে।

**বাস্তব উদাহরণ:** একটা গোল টেবিলের ব্যাস (diameter) বরাবর দুই প্রান্ত থেকে টেবিলের ধারের যেকোনো চেয়ারে সুতা টানলে চেয়ারে সবসময় 90° হয় — এটাই "semicircle-এ কোণ 90°"।

**ক্লাসে যেভাবে বোঝাবেন:**
1. প্রতিদিন একটা থিওরেম: ছবি আঁকো, প্রোট্র্যাক্টর দিয়ে মেপে দেখাও যে সত্যি — তারপর নাম।
2. ছয়টা: (১) semicircle-এ 90° (২) tangent আর radius-এর মধ্যে 90° (৩) কেন্দ্রের কোণ = পরিধির কোণের **দ্বিগুণ** (৪) একই segment-এর কোণ সমান (৫) cyclic quadrilateral-এর বিপরীত কোণের যোগফল 180° (৬) alternate segment theorem।
3. সবসময় খোঁজো: দুটো radius আছে? → সমদ্বিবাহু ত্রিভুজ, দুই কোণ সমান।

**দুর্বল ছাত্রের সাধারণ ভুল:** কেন্দ্রের কোণ অর্ধেক না করে দ্বিগুণ করা (উল্টো)। মনে রাখান: "**কেন্দ্র বড় ভাই — দ্বিগুণ**"।

**চেক প্রশ্ন:** পরিধির কোণ 35° হলে কেন্দ্রের কোণ? → 70°।
### Easy start
**In one line:** six rules about angles in circles — learn the picture and the name of each.

**Think of it like six "cheat codes" for circle questions.**

**The six rules:**
1. Angle in a semicircle = 90°. Tangent meets radius at 90°.
2. Angle at the centre = 2 × angle at the edge. Angles in the same segment are equal.
3. Opposite angles in a cyclic quadrilateral add to 180°. Alternate segment theorem: tangent–chord angle = angle in the other segment.

**Tiny example:** angle at the centre 100° → angle at the circumference 50°.

**Remember:** two radii make an **isosceles** triangle — look for them first!


### Learn
He must **use** and **name** these six theorems.

<figure class="fig"><svg viewBox="0 0 600 345" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="12"><g fill="none" stroke="#334155" stroke-width="1.8"><circle cx="100" cy="90" r="60"/><circle cx="300" cy="90" r="60"/><circle cx="500" cy="90" r="60"/><circle cx="100" cy="250" r="60"/><circle cx="300" cy="250" r="60"/><circle cx="500" cy="250" r="60"/></g><g stroke="#2563eb" stroke-width="2" fill="none"><line x1="40" y1="90" x2="160" y2="90"/><polyline points="40,90 80,33 160,90"/><line x1="300" y1="90" x2="300" y2="30"/><line x1="240" y1="30" x2="360" y2="30"/><polyline points="452,126 500,90 548,126"/><polyline points="452,126 500,30 548,126"/><polyline points="55,290 70,198 145,290"/><polyline points="55,290 130,198 145,290"/><polygon points="255,210 345,210 345,290 255,290" transform="rotate(10 300 250)"/><line x1="440" y1="310" x2="560" y2="310"/><polyline points="500,310 552,280 440,250 500,310"/></g><g font-weight="700" text-anchor="middle" fill="#1e3a8a"><text x="100" y="172">1. Angle in a semicircle = 90°</text><text x="300" y="172">2. Tangent ⟂ radius</text><text x="500" y="168">3. Angle at centre =</text><text x="500" y="183">2 × angle at circumference</text><text x="100" y="332">4. Same segment: angles equal</text><text x="300" y="332">5. Cyclic quad: opposite sum 180°</text><text x="500" y="332">6. Alternate segment theorem</text></g><circle cx="100" cy="90" r="3" fill="#dc2626"/><circle cx="300" cy="90" r="3" fill="#dc2626"/><circle cx="500" cy="90" r="3" fill="#dc2626"/></svg><figcaption>The six circle theorems in 4.7 (not to scale).</figcaption></figure>

1. **Angle in a semicircle** is a right angle (90°).
2. **Angle between a tangent and a radius** at the point of contact is 90°.
3. **Angle at the centre** is twice the angle at the circumference (standing on the same arc).
4. **Angles in the same segment** are equal.
5. **Opposite angles of a cyclic quadrilateral** add up to 180°.
6. **Alternate segment theorem**: the angle between a tangent and a chord equals the angle in the alternate segment.

### Key facts
- Every theorem must be named in a reason — "circle theorem" alone scores nothing. [learn]
- Radii are equal → look for **isosceles triangles** with the centre.
- Exterior angle of a cyclic quadrilateral = interior opposite angle (follows from theorem 5).

### Worked examples
#### Example 1
O is the centre. A, B, C on the circle. Angle AOC = 130°. Find angle ABC (B on the major arc).
>>>
Angle ABC = ½ × 130° = **65°** (angle at the centre is twice the angle at the circumference).

#### Example 2
PT is a tangent at T; O is the centre; OP meets the circle. Angle TPO = 28°. Find angle TOP.
>>>
Angle OTP = 90° (tangent ⟂ radius). Angle TOP = 180 − 90 − 28 = **62°** (angles in a triangle).

#### Example 3
ABCD is a cyclic quadrilateral, angle ABC = 104°, angle BCD = 71°. Find angles ADC and DAB.
>>>
Angle ADC = 180 − 104 = **76°**; angle DAB = 180 − 71 = **109°** (opposite angles of a cyclic quadrilateral).

### Practice
#### Q1 [2 marks]
AB is a diameter, C on the circle, angle CAB = 35°. Find angle ABC.
>>>
Angle ACB = 90° (angle in a semicircle). Angle ABC = 180 − 90 − 35 = **55°**.

#### Q2 [2 marks]
A, B, C, D on a circle; angle ACB = 47°. Find angle ADB (C and D on the same side of AB).
>>>
**47°** (angles in the same segment).

#### Q3 [3 marks]
TA is a tangent at A. Chord AB makes angle TAB = 58°. C is on the major arc. Find angle ACB. Then, if angle CAB = 64°, find angle ABC.
>>>
Angle ACB = **58°** (alternate segment theorem). Angle ABC = 180 − 58 − 64 = **58°** (angles in a triangle).

### Common mistakes
- Halving instead of doubling (or vice versa) for angle at the centre.
- Using the cyclic quadrilateral rule on a quadrilateral whose 4 vertices are not all on the circle (e.g. one vertex at the centre).

### Teacher tip
Print the 6 diagrams on cards; on the back write the name. In starters, show a diagram → he names the theorem in under 5 seconds. Fluent naming = full reasoning marks.

### Quiz
? Angle at the centre is 140°. Angle at the circumference on the same arc is
- 140°
- 280°
+ 70°
- 40°
= Half the angle at the centre.
? Opposite angles of a cyclic quadrilateral
- are equal
+ sum to 180°
- sum to 360°
- sum to 90°
= Theorem 5.
? The angle between a tangent and a radius at the point of contact is
- 45°
+ 90°
- 180°
- it depends
= Tangent ⟂ radius.

## m4.8 Circle theorems II

### Teacher guide (বাংলা)
**সহজ কথায়:** তিনটা প্রতিসাম্যের নিয়ম: (১) সমান জ্যা কেন্দ্র থেকে সমান দূরে (২) কেন্দ্র থেকে জ্যার উপর লম্ব জ্যাকে **সমান দুই ভাগ** করে (৩) বাইরের একটা বিন্দু থেকে আঁকা দুই স্পর্শক **সমান লম্বা**।

**বাস্তব উদাহরণ:** কাগজের বৃত্ত ভাঁজ করে একটা জ্যার দুই প্রান্ত মিলালে ভাঁজটা কেন্দ্র দিয়ে যায় — নিয়ম (২) হাতে-কলমে।

**ক্লাসে যেভাবে বোঝাবেন:**
1. কাগজ ভাঁজের পরীক্ষাটা নিজে করান।
2. এই প্রশ্নগুলো প্রায় সবসময় পিথাগোরাসের সাথে আসে: radius = কর্ণ, জ্যার **অর্ধেক** = এক বাহু।
3. দুই স্পর্শক সমান → ত্রিভুজ সমদ্বিবাহু → নিচের দুই কোণ সমান।

**দুর্বল ছাত্রের সাধারণ ভুল:** পিথাগোরাসে পুরো জ্যা বসানো (অর্ধেক লাগবে)।

**চেক প্রশ্ন:** radius 5, কেন্দ্র থেকে জ্যার দূরত্ব 3 → জ্যার দৈর্ঘ্য? → অর্ধেক 4, পুরো 8।
### Easy start
**In one line:** circles are symmetrical, so chords get cut in half and tangents from one point are equal.

**Think of it like folding a paper circle:** the fold through the centre cuts a chord exactly in half.

**Steps (chord questions):**
1. Draw the line from the centre perpendicular to the chord — it cuts the chord in half.
2. You now have a right-angled triangle: radius = hypotenuse.
3. Use Pythagoras with **half** the chord.

**Tiny example:** radius 10, distance to chord 6 → half chord = \(\sqrt{100 - 36} = 8\) → chord 16.

**Remember:** two tangents from the same outside point are equal → isosceles triangle.


### Learn
Three symmetry properties:
1. **Equal chords are equidistant from the centre** (and chords equidistant from the centre are equal).
2. **The perpendicular bisector of a chord passes through the centre.** (So a line from the centre perpendicular to a chord bisects it.)
3. **Tangents from an external point are equal in length.**

These usually combine with **Pythagoras** (6.1).

### Key facts
- Centre-to-chord perpendicular → cuts the chord in half → right-angled triangle with the radius as hypotenuse. [learn]
- Two tangents from P to a circle: PA = PB, so triangle PAB is isosceles. [learn]

### Worked examples
#### Example 1
A chord of length 16 cm is 6 cm from the centre. Find the radius.
>>>
Half chord = 8 cm. \(r = \sqrt{8^2 + 6^2} = \sqrt{100} = 10\) cm.

#### Example 2
From P, tangents PA and PB touch the circle at A and B. Angle APB = 50°. Find angle PAB.
>>>
PA = PB (tangents from an external point), so triangle PAB is isosceles.
Angle PAB = \(\frac{180 - 50}{2} = 65°\).

### Practice
#### Q1 [3 marks]
A circle has radius 13 cm. A chord is 5 cm from the centre. Find the length of the chord.
>>>
Half chord \(= \sqrt{13^2 - 5^2} = 12\). Chord = **24 cm**.

#### Q2 [3 marks]
O is the centre. Tangents from P touch at A and B. Angle AOB = 124°. Find angle APB.
>>>
Angles OAP = OBP = 90° (tangent ⟂ radius). Quadrilateral OAPB: angle APB = 360 − 90 − 90 − 124 = **56°**.

### Common mistakes
- Using the full chord in Pythagoras instead of half.
- Forgetting the 90° angles where tangents meet radii.

### Teacher tip
Fold a paper circle so a chord's ends meet — the fold goes through the centre. Physical proof of property 2 in 30 seconds.

### Quiz
? Two tangents are drawn from point P to a circle. They are
+ equal in length
- perpendicular
- parallel
- always 90° apart
= Tangents from an external point are equal.
? A perpendicular from the centre to a chord
- doubles the chord
+ bisects the chord
- is a tangent
- equals the radius
= Property 2.
# 5 Mensuration

## m5.1 Units of measure

### Teacher guide (বাংলা)
**সহজ কথায়:** দৈর্ঘ্যের একক বদলালে ক্ষেত্রফলে সেই সংখ্যার **বর্গ** আর আয়তনে **ঘন** দিয়ে গুণ করতে হয়। 1 m = 100 cm, কিন্তু 1 m² = 10 000 cm², 1 m³ = 1 000 000 cm³।

**বাস্তব উদাহরণ:** 1 লিটারের পানির বোতল = 1000 cm³। একটা 1 m³ পানির ট্যাংকে 1000 লিটার।

**ক্লাসে যেভাবে বোঝাবেন:**
1. 1 m × 1 m বর্গ আঁকুন, প্রতি পাশে 100 ভাগ — ভেতরে 100 × 100 = 10 000টা ছোট বর্গ। ছাত্রের ভুল ধারণা (100) সাথে সাথে ভাঙে।
2. মন্ত্র: "দৈর্ঘ্যে একবার, ক্ষেত্রফলে দুইবার, আয়তনে তিনবার।"
3. বড় একক → ছোট একক: গুণ; ছোট → বড়: ভাগ।

**দুর্বল ছাত্রের সাধারণ ভুল:** 1 m² = 100 cm² ভাবা।

**চেক প্রশ্ন:** 2 m² কত cm²? → 20 000।
### Easy start
**In one line:** for area, square the conversion; for volume, cube it.

**Think of it like tiles:** a 1 m square holds 100 × 100 = 10 000 one-centimetre tiles.

**Steps:**
1. Know the length conversion (1 m = 100 cm, 1 cm = 10 mm).
2. Area: use it **squared** (100² = 10 000).
3. Volume: use it **cubed** (100³ = 1 000 000).

**Tiny example:** 3 m² = 3 × 10 000 = 30 000 cm².

**Remember:** 1000 cm³ = 1 litre; 1 m³ = 1000 litres.


### Learn
Metric conversions:

| Length | Mass | Capacity |
|---|---|---|
| 10 mm = 1 cm | 1000 mg = 1 g | 1000 ml = 1 litre |
| 100 cm = 1 m | 1000 g = 1 kg | 1 cm³ = 1 ml |
| 1000 m = 1 km | 1000 kg = 1 tonne | 1000 cm³ = 1 litre |

**Area and volume units scale by the square and cube of the length conversion:**
- 1 m = 100 cm → 1 m² = 100² = **10 000 cm²** → 1 m³ = 100³ = **1 000 000 cm³**
- 1 cm = 10 mm → 1 cm² = 100 mm², 1 cm³ = 1000 mm³
- 1 m³ = 1000 litres

### Key facts
- Square the factor for area; cube it for volume. [learn]
- 1 litre = 1000 cm³; 1 m³ = 1000 litres. [learn]

### Worked examples
#### Example 1
Convert 3.6 m² to cm².
>>>
\(3.6 \times 10\,000 = 36\,000\) cm²

#### Example 2
A tank holds 2.4 m³. How many litres is this?
>>>
\(2.4 \times 1000 = 2400\) litres

### Practice
#### Q1 [1 mark]
Convert 45 000 cm³ to m³.
>>>
\(45\,000 \div 1\,000\,000 = 0.045\) m³

#### Q2 [1 mark]
Convert 750 mm² to cm².
>>>
\(750 \div 100 = 7.5\) cm²

### Common mistakes
- 1 m² = 100 cm² ✘ (it's 10 000).
- Converting area by ×100 instead of ×10 000.

### Teacher tip
Draw a 1 m × 1 m square divided into 100 × 100 squares of 1 cm. Seeing 10 000 little squares settles the misconception permanently.

### Quiz
? 1 m³ in cm³ is
- 100
- 10 000
+ 1 000 000
- 1000
= \(100^3\).
? 2500 ml =
- 25 litres
+ 2.5 litres
- 0.25 litres
- 250 litres
= ÷ 1000.

## m5.2 Area and perimeter

### Teacher guide (বাংলা)
**সহজ কথায়:** Perimeter (পরিসীমা) = চারপাশের মোট দৈর্ঘ্য (বেড়া)। Area (ক্ষেত্রফল) = ভেতরের জায়গা (মেঝের টাইলস)।

**বাস্তব উদাহরণ:** জমির চারপাশে বাঁশের বেড়া কত লাগবে = perimeter। জমিতে কত ধান লাগানো যাবে = area।

**ক্লাসে যেভাবে বোঝাবেন:**
1. সূত্র: আয়তক্ষেত্র l × w; ত্রিভুজ ½ × b × h; সামান্তরিক b × h; trapezium ½(a + b)h। **শুধু ত্রিভুজের সূত্র formula sheet-এ দেওয়া** — বাকি মুখস্থ।
2. কাগজের সামান্তরিক কেটে এক প্রান্তের ত্রিভুজ অন্য প্রান্তে বসান — আয়তক্ষেত্র হয়ে যায়, তাই b × h।
3. h সবসময় **খাড়া (লম্ব) উচ্চতা**, হেলানো বাহু নয়।

**দুর্বল ছাত্রের সাধারণ ভুল:** হেলানো বাহুকে উচ্চতা ধরা; ত্রিভুজে ½ ভুলে যাওয়া।

**চেক প্রশ্ন:** ভূমি 8, উচ্চতা 5-এর ত্রিভুজ? → 20।
### Easy start
**In one line:** perimeter is the fence around; area is the floor inside.

**Think of it like a garden:** the fence length is the perimeter, the grass is the area.

**Formulas:**
1. Rectangle: length × width. Parallelogram: base × height.
2. Triangle: ½ × base × height.
3. Trapezium: ½ × (top + bottom) × height.

**Tiny example:** trapezium with sides 4 and 6, height 5 → ½ × 10 × 5 = 25.

**Remember:** height is always the **straight-up** (perpendicular) height, not the sloping side.


### Learn
| Shape | Area |
|---|---|
| Rectangle | \(l \times w\) |
| Triangle | \(\frac{1}{2} \times b \times h\) |
| Parallelogram | \(b \times h\) |
| Trapezium | \(\frac{1}{2}(a + b)h\) |

- **Perimeter** = total distance around the edge (add all sides).
- **h** is always the **perpendicular** height (at 90° to the base), not the slant side.

### Key facts
- Only the **triangle** area formula is on the formula sheet. [given]
- Rectangle, parallelogram and trapezium formulas must be memorised. [learn]

### Worked examples
#### Example 1
A trapezium has parallel sides 7 cm and 13 cm and height 6 cm. Find its area.
>>>
\(\frac{1}{2}(7 + 13) \times 6 = 60\) cm²

#### Example 2 — Working backwards
A parallelogram has area 72 cm² and base 9 cm. Find its perpendicular height.
>>>
\(72 = 9h \Rightarrow h = 8\) cm

### Practice
#### Q1 [2 marks]
A rectangle has perimeter 34 cm and length 12 cm. Find its area.
>>>
Width \(= (34 - 24) \div 2 = 5\). Area \(= 60\) cm².

#### Q2 [2 marks]
A triangle has area 40 cm² and base 16 cm. Find its height.
>>>
\(40 = \frac{1}{2}(16)h \Rightarrow h = 5\) cm

### Common mistakes
- Using the slanted side as the height.
- Forgetting the ½ for triangles and trapezia.

### Teacher tip
Cut a parallelogram from paper, cut off the triangle at one end and slide it to the other — it becomes a rectangle. Proof without words.

### Quiz
? Area of a triangle with base 10 and height 7
- 70
+ 35
- 17
- 34
= ½ × 10 × 7.
? A trapezium with parallel sides 4 and 6, height 5 has area
- 120
- 50
+ 25
- 15
= ½ × 10 × 5.

## m5.3 Circles, arcs and sectors

### Teacher guide (বাংলা)
**সহজ কথায়:** পরিধি (circumference) = 2πr, ক্ষেত্রফল = πr² (দুটো formula sheet-এ আছে)। Arc আর sector হলো বৃত্তের একটা **অংশ** — অংশটা হলো \(\frac{\theta}{360}\)।

**বাস্তব উদাহরণ:** একটা পিৎজা 8 টুকরো → প্রতিটা টুকরো 45°, মানে পুরো পিৎজার \(\frac{45}{360} = \frac{1}{8}\)।

**ক্লাসে যেভাবে বোঝাবেন:**
1. প্রথমে জিজ্ঞেস করুন: "এটা পুরো বৃত্তের কত ভাগ?" → \(\frac{\theta}{360}\)।
2. Arc length = সেই ভাগ × পুরো পরিধি; sector area = সেই ভাগ × পুরো ক্ষেত্রফল।
3. Sector-এর perimeter = arc + **দুটো radius** (এটাই সবাই ভুলে যায়)।

**দুর্বল ছাত্রের সাধারণ ভুল:** πr²-এ ব্যাস (diameter) বসানো।

**চেক প্রশ্ন:** radius 6, 90° sector-এর ক্ষেত্রফল (π সহ)? → 9π।
### Easy start
**In one line:** arcs and sectors are just a **fraction** of the whole circle.

**Think of it like a pizza slice:** a 90° slice is a quarter of the pizza.

**Steps:**
1. Fraction of the circle = angle ÷ 360.
2. Arc length = fraction × \(2\pi r\).
3. Sector area = fraction × \(\pi r^2\).

**Tiny example:** radius 4, angle 90° → fraction ¼ → area = ¼ × 16π = 4π.

**Remember:** sector perimeter = arc + 2 radii. Use the **radius**, not the diameter.


### Learn
- Circumference \(C = 2\pi r = \pi d\); Area \(A = \pi r^2\).
- **Arc length** and **sector area** are fractions of the whole circle, the fraction being \(\frac{\theta}{360}\):
\[\text{arc} = \frac{\theta}{360} \times 2\pi r \qquad \text{sector} = \frac{\theta}{360} \times \pi r^2\]

<figure class="fig"><svg viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="12"><circle cx="130" cy="100" r="80" fill="none" stroke="#94a3b8" stroke-width="2"/><path d="M130,100 L210,100 A80,80 0 0 0 170,30.7 Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/><path d="M210,100 A80,80 0 0 0 170,30.7" fill="none" stroke="#dc2626" stroke-width="4"/><text x="150" y="92" font-weight="700">θ</text><text x="160" y="118">r</text><text x="205" y="55" fill="#dc2626" font-weight="700">arc</text><text x="160" y="75" fill="#1e3a8a" font-weight="700">sector</text></svg><figcaption>Fraction of the circle = θ/360.</figcaption></figure>

- "Leave your answer in terms of π" → do not multiply out π.
- **Perimeter of a sector** = arc + 2 radii.

### Key facts
- Circle area and circumference formulas are on the formula sheet. [given]
- Arc and sector use the fraction \(\frac{\theta}{360}\) of those formulas. [learn]
- Use the calculator π key or 3.142 in Paper 4. [learn]

### Worked examples
#### Example 1 — Paper 4
A sector has radius 9 cm and angle 80°. Find (a) its area (b) its perimeter.
>>>
(a) \(\frac{80}{360} \times \pi \times 81 = 56.5\) cm² (3 s.f.)
(b) Arc \(= \frac{80}{360} \times 2\pi \times 9 = 12.566…\); perimeter \(= 12.566… + 18 = 30.6\) cm (3 s.f.)

#### Example 2 — Finding the angle
A sector of radius 6 cm has area \(15\pi\) cm². Find the angle.
>>>
\(\frac{\theta}{360} \times 36\pi = 15\pi \Rightarrow \theta = \frac{15 \times 360}{36} = 150°\)

### Practice
#### Q1 [2 marks]
Find the area of a circle with diameter 10 cm, in terms of π.
>>>
r = 5: \(25\pi\) cm²

#### Q2 [3 marks]
A wheel has radius 35 cm. How many complete turns does it make travelling 1 km?
>>>
Circumference \(= 70\pi = 219.91…\) cm. 1 km = 100 000 cm. \(100\,000 \div 219.91… = 454.7…\) → **454 complete turns**.

#### Q3 [3 marks]
An arc of length \(4\pi\) cm subtends an angle of 60° at the centre. Find the radius.
>>>
\(\frac{60}{360} \times 2\pi r = 4\pi \Rightarrow \frac{\pi r}{3} = 4\pi \Rightarrow r = 12\) cm

### Common mistakes
- Using the diameter in \(\pi r^2\).
- Forgetting the two radii in a sector's perimeter.

### Teacher tip
Cut a paper pizza into 8 slices: each slice is \(\frac{45}{360} = \frac{1}{8}\) of the circle. The fraction idea then works for any angle.

### Quiz
? A semicircle of radius 4 has area
- \(16\pi\)
+ \(8\pi\)
- \(4\pi\)
- \(2\pi\)
= ½ × π × 16.
? A 90° sector of radius 2 has arc length
+ \(\pi\)
- \(2\pi\)
- \(4\pi\)
- \(\frac{\pi}{2}\)
= ¼ × 2π × 2.

## m5.4 Surface area and volume

### Teacher guide (বাংলা)
**সহজ কথায়:** Volume (আয়তন) = ভেতরে কতটা জায়গা (কতটা পানি ধরে)। Surface area (পৃষ্ঠতলের ক্ষেত্রফল) = বাইরের সব মুখ মিলিয়ে কতটা (কতটা রং লাগবে)।

**বাস্তব উদাহরণ:** একটা কোকের ক্যান — আয়তন = কতটা কোক ধরে; পৃষ্ঠতল = লেবেল আর ঢাকনা বানাতে কতটা টিন লাগে।

**ক্লাসে যেভাবে বোঝাবেন:**
1. **Prism-এর নিয়ম:** যেকোনো সমান-প্রস্থচ্ছেদ বস্তু = প্রস্থচ্ছেদের ক্ষেত্রফল × দৈর্ঘ্য (পাউরুটির স্লাইসের মতো)।
2. Cone আর pyramid-এ **⅓** — একটা cone-এ চাল ভরে সমান মাপের cylinder-এ ঢালুন, তিনবার লাগবে।
3. Cylinder, cone, sphere-এর সূত্র formula sheet-এ আছে; কিন্তু কোনটায় কোন মাপ বসবে (r, h, slant height l) সেটা চেনানো জরুরি।

**দুর্বল ছাত্রের সাধারণ ভুল:** cone-এর πrl-এ খাড়া উচ্চতা h বসানো (l লাগবে); আয়তনের একক cm² লেখা।

**চেক প্রশ্ন:** 2 × 3 × 4 cuboid-এর আয়তন? → 24।
### Easy start
**In one line:** volume is how much fits inside; surface area is how much covers the outside.

**Think of it like a can of juice:** volume = the juice; surface area = the metal.

**Steps:**
1. Prism (same shape all the way through): area of the end × length.
2. Pyramid or cone: \(\frac{1}{3}\) × base area × height.
3. Check the formula sheet for cylinder, cone and sphere — then put in r and h carefully.

**Tiny example:** cylinder, r = 2, h = 5 → \(\pi \times 4 \times 5 = 20\pi\).

**Remember:** volume units are **cubed** (cm³); area units are **squared** (cm²).


### Learn
| Solid | Volume | Surface area |
|---|---|---|
| Cuboid | \(lwh\) | \(2(lw + lh + wh)\) |
| Prism | area of cross-section × length | sum of faces |
| Cylinder | \(\pi r^2 h\) | curved \(2\pi rh\) (+ \(2\pi r^2\) for ends) |
| Pyramid | \(\frac{1}{3} \times\) base area × height | sum of faces |
| Cone | \(\frac{1}{3}\pi r^2 h\) | curved \(\pi r l\) (l = slant height) |
| Sphere | \(\frac{4}{3}\pi r^3\) | \(4\pi r^2\) |

- A **prism** is any solid with a uniform cross-section.
- **Hemisphere**: half a sphere — curved surface \(2\pi r^2\), plus the flat circle \(\pi r^2\) if it is a solid.
- Slant height l of a cone: \(l^2 = r^2 + h^2\) (Pythagoras).

### Key facts
- The curved surface area of cylinder and cone, the surface area of a sphere, and the volumes of prism, pyramid, cylinder, cone and sphere are on the formula sheet. [given]
- Cuboid volume and surface area — know them. [learn]
- "Total surface area" includes flat ends; "curved surface area" does not.

### Worked examples
#### Example 1 — Cylinder
A cylinder has radius 4 cm and height 10 cm. Find its volume and total surface area.
>>>
V \(= \pi \times 16 \times 10 = 160\pi = 503\) cm³ (3 s.f.)
TSA \(= 2\pi(4)(10) + 2\pi(16) = 80\pi + 32\pi = 112\pi = 352\) cm² (3 s.f.)

#### Example 2 — Cone
A cone has radius 6 cm and perpendicular height 8 cm. Find its curved surface area.
>>>
\(l = \sqrt{36 + 64} = 10\) cm. CSA \(= \pi \times 6 \times 10 = 60\pi = 188\) cm² (3 s.f.)

#### Example 3 — Working backwards
A sphere has volume 288π cm³. Find its radius.
>>>
\(\frac{4}{3}\pi r^3 = 288\pi \Rightarrow r^3 = 216 \Rightarrow r = 6\) cm

### Practice
#### Q1 [2 marks]
A triangular prism has cross-section a right-angled triangle with legs 3 cm and 4 cm, and length 10 cm. Find its volume.
>>>
Cross-section area \(= 6\). Volume \(= 60\) cm³.

#### Q2 [3 marks]
Find the total surface area of a solid hemisphere of radius 5 cm, in terms of π.
>>>
Curved \(= 2\pi(25) = 50\pi\); flat \(= 25\pi\). Total **\(75\pi\)** cm².

#### Q3 [3 marks]
Water is poured from a full cylinder (radius 5 cm, height 12 cm) into a cuboid tank 20 cm by 15 cm. Find the depth of water in the tank.
>>>
Volume \(= \pi(25)(12) = 300\pi = 942.47…\) cm³. Depth \(= 942.47… \div 300 = 3.14\) cm (3 s.f.)

### Common mistakes
- Using perpendicular height h instead of slant height l in \(\pi r l\).
- Forgetting the ⅓ for cones and pyramids.
- Writing volume units as cm².

### Teacher tip
Fill a cone with rice and pour it into a cylinder with the same base and height — it takes three cones. The ⅓ is never forgotten after that.

### Quiz
? Volume of a cube of side 3 cm
- 9 cm³
+ 27 cm³
- 54 cm³
- 18 cm³
= \(3^3\).
? A cone and cylinder have the same base and height. The cone's volume is
- half
+ one third
- twice
- the same
= \(\frac{1}{3}\pi r^2h\) vs \(\pi r^2 h\).

## m5.5 Compound shapes and parts of shapes

### Teacher guide (বাংলা)
**সহজ কথায়:** জটিল আকৃতি = কয়েকটা সহজ আকৃতি জোড়া (যোগ) বা কেটে বাদ (বিয়োগ)।

**বাস্তব উদাহরণ:** L-আকৃতির ঘর = দুটো আয়তক্ষেত্র। দই-এর কাপ (নিচে সরু, উপরে চওড়া) = frustum = বড় cone − ছোট cone।

**ক্লাসে যেভাবে বোঝাবেন:**
1. প্রথম প্রশ্ন সবসময়: "কোন কোন সহজ টুকরো? যোগ না বিয়োগ?" — লিখে নাও, তারপর হিসাব।
2. Shaded area = বাইরের আকৃতি − ভেতরের আকৃতি।
3. Frustum: ছোট cone-এর মাপ similar triangle (4.4) দিয়ে বের করো।

**দুর্বল ছাত্রের সাধারণ ভুল:** compound আকৃতির perimeter-এ ভেতরের দাগও যোগ করা।

**চেক প্রশ্ন:** 10 × 10 বর্গ থেকে 4 × 4 বর্গ কেটে নিলে? → 84।
### Easy start
**In one line:** split hard shapes into easy shapes, then add or subtract.

**Think of it like LEGO:** build the shape from simple blocks.

**Steps:**
1. Split the shape into simple pieces (rectangles, triangles, circles…).
2. Find each piece's area or volume.
3. Add pieces that are joined; subtract pieces that are cut out.

**Tiny example:** a square of side 10 with a circle of radius 5 cut out → \(100 - 25\pi\).

**Remember:** perimeter only counts the **outside** edges.


### Learn
Break complicated shapes into **simple pieces** — add or subtract.
- **Compound 2D**: L-shapes (split into rectangles), shapes with semicircles, shaded regions (big shape − small shape).
- **Compound 3D**: cylinder + hemisphere (a capsule), cone + cylinder.
- **Frustum** (a cone with its top cut off) = big cone − small cone. Use **similar triangles** (4.4) to find the missing height.

### Key facts
- Shaded area = outer area − inner area. [learn]
- For a frustum, find the small cone's dimensions by similarity, then subtract. [learn]
- Perimeter of a compound shape only includes the **outside** edges.

### Worked examples
#### Example 1 — Shaded region
A square of side 10 cm has a circle of radius 5 cm inside it touching all four sides. Find the shaded area outside the circle.
>>>
\(100 - 25\pi = 100 - 78.54… = 21.5\) cm² (3 s.f.)

#### Example 2 — Frustum
A cone of height 12 cm and base radius 6 cm has the top 4 cm cut off (parallel to the base). Find the volume of the frustum.
>>>
Small cone: height 4, radius \(6 \times \frac{4}{12} = 2\).
Big: \(\frac{1}{3}\pi(36)(12) = 144\pi\). Small: \(\frac{1}{3}\pi(4)(4) = \frac{16}{3}\pi\).
Frustum \(= 144\pi - \frac{16}{3}\pi = \frac{416}{3}\pi = 436\) cm³ (3 s.f.)

### Practice
#### Q1 [3 marks]
A running track shape is a rectangle 80 m by 40 m with a semicircle on each 40 m end. Find the perimeter of the track.
>>>
Two semicircles = one circle of diameter 40: \(40\pi = 125.66…\). Perimeter \(= 2 \times 80 + 125.66… = 286\) m (3 s.f.)

#### Q2 [3 marks]
A capsule is a cylinder of length 6 cm and radius 1.5 cm with a hemisphere on each end. Find its volume.
>>>
Cylinder: \(\pi(2.25)(6) = 13.5\pi\). Two hemispheres = sphere: \(\frac{4}{3}\pi(3.375) = 4.5\pi\).
Total \(= 18\pi = 56.5\) cm³ (3 s.f.)

### Common mistakes
- Including internal edges in a perimeter.
- Assuming the small cone of a frustum has the same radius.

### Teacher tip
Always draw and label the separate pieces before calculating. Ask "which pieces, and do I add or subtract?" — once he answers that, the arithmetic is routine.

### Quiz
? A frustum's volume is
- big cone + small cone
+ big cone − small cone
- half the big cone
- cylinder − cone
= Remove the small top cone.
? A square of side 4 with a quarter circle of radius 4 removed from a corner has remaining area
- \(16 - 16\pi\)
+ \(16 - 4\pi\)
- \(4\pi\)
- \(16 - 2\pi\)
= Quarter circle = \(\frac{1}{4}\pi(16) = 4\pi\).
# 6 Trigonometry

## m6.1 Pythagoras' theorem

### Teacher guide (বাংলা)
**সহজ কথায়:** শুধু **সমকোণী ত্রিভুজে**: সবচেয়ে লম্বা বাহু (hypotenuse, অতিভুজ, সমকোণের বিপরীতে)-র বর্গ = বাকি দুই বাহুর বর্গের যোগফল। a² + b² = c²।

**বাস্তব উদাহরণ:** মই দেয়ালে হেলান দিয়ে রাখলে — মই = অতিভুজ, দেয়াল আর মাটি = বাকি দুই বাহু।

**ক্লাসে যেভাবে বোঝাবেন:**
1. 3-4-5 ত্রিভুজের প্রতিটা বাহুর উপর বর্গ এঁকে ঘর গুনুন: 9 + 16 = 25। ছাত্র নিজে প্রমাণ দেখবে।
2. প্রশ্ন করার অভ্যাস: "লম্বা বাহু খুঁজছি না ছোট?" লম্বা → **যোগ**, ছোট → **বিয়োগ**।
3. শেষে √ দিতে ভুলবে না। সূত্র formula sheet-এ নেই — মুখস্থ।

**দুর্বল ছাত্রের সাধারণ ভুল:** ছোট বাহু খুঁজতে গিয়েও যোগ করা।

**চেক প্রশ্ন:** বাহু 5 আর 12 হলে অতিভুজ? → 13।
### Easy start
**In one line:** in a right-angled triangle, (short side)² + (short side)² = (long side)².

**Think of it like a ladder against a wall:** the ladder is the long side (hypotenuse).

**Steps:**
1. Find the hypotenuse (opposite the right angle).
2. Looking for the long side? Square, **add**, square-root.
3. Looking for a short side? Square, **subtract**, square-root.

**Tiny example:** sides 6 and 8 → \(\sqrt{36 + 64} = 10\).

**Remember:** the hypotenuse is always the **longest** — if your answer is shorter than a given side, you added instead of subtracted (or vice versa).


### Learn
In a **right-angled** triangle, with hypotenuse c (the longest side, opposite the right angle):
\[a^2 + b^2 = c^2\]
- Finding the **hypotenuse**: square, **add**, square-root.
- Finding a **shorter side**: square, **subtract**, square-root.
- Converse: if \(a^2 + b^2 = c^2\), the triangle is right-angled.

Pythagorean triples worth knowing: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25) and their multiples.

### Key facts
- Pythagoras' theorem is **not** on the formula sheet. [learn]
- Only works in right-angled triangles. [learn]

### Worked examples
#### Example 1
A ladder 6.5 m long leans against a wall with its foot 2.5 m from the wall. How high up the wall does it reach?
>>>
\(h = \sqrt{6.5^2 - 2.5^2} = \sqrt{42.25 - 6.25} = \sqrt{36} = 6\) m

#### Example 2 — Is it right-angled?
A triangle has sides 9 cm, 12 cm and 16 cm. Is it right-angled?
>>>
\(9^2 + 12^2 = 81 + 144 = 225\); \(16^2 = 256\). \(225 \ne 256\) → **not** right-angled.

### Practice
#### Q1 [2 marks]
Find the length of the diagonal of a rectangle 7 cm by 24 cm.
>>>
\(\sqrt{49 + 576} = \sqrt{625} = 25\) cm

#### Q2 [3 marks]
An isosceles triangle has equal sides 10 cm and base 12 cm. Find its area.
>>>
Height \(= \sqrt{10^2 - 6^2} = 8\). Area \(= \frac{1}{2} \times 12 \times 8 = 48\) cm².

### Common mistakes
- Adding when finding a shorter side.
- Forgetting to square-root at the end.

### Teacher tip
Before calculating, ask "will the answer be longer or shorter than the sides I know?" — this stops the add/subtract mix-up.

### Quiz
? A right-angled triangle has shorter sides 6 and 8. The hypotenuse is
- 14
+ 10
- 48
- 100
= \(\sqrt{36 + 64}\).
? Hypotenuse 13, one side 5. The other side is
+ 12
- 8
- 18
- 144
= \(\sqrt{169 - 25}\).

## m6.2 Right-angled triangles

### Teacher guide (বাংলা)
**সহজ কথায়:** সমকোণী ত্রিভুজে কোণ আর বাহুর সম্পর্ক: **SOH CAH TOA**। sin = বিপরীত/অতিভুজ, cos = সন্নিহিত/অতিভুজ, tan = বিপরীত/সন্নিহিত।

**বাস্তব উদাহরণ:** একটা গাছের ছায়া 10 m আর সূর্যের কোণ 40° জানলে গাছের উচ্চতা = 10 × tan 40°। গাছে না উঠেই মাপা যায়!

**ক্লাসে যেভাবে বোঝাবেন:**
1. **লেবেল আগে:** দেওয়া কোণ থেকে দেখো — সামনের বাহু O (opposite), পাশের বাহু A (adjacent), সবচেয়ে লম্বা H।
2. কোন দুইটা বাহু জড়িত (একটা জানা, একটা চাই)? টিক দাও → যে শব্দে (SOH/CAH/TOA) দুটো টিক মেলে সেটা নাও।
3. কোণ বের করতে: shift + sin/cos/tan (inverse)। ক্যালকুলেটরে **D (degree)** mode চেক করো। উত্তর 1 দশমিক ঘরে।

**দুর্বল ছাত্রের সাধারণ ভুল:** অন্য কোণ থেকে লেবেল দেওয়া; ক্যালকুলেটর radian mode-এ।

**চেক প্রশ্ন:** O = 3, H = 6 → কোণ? → sin⁻¹(0.5) = 30°।
### Easy start
**In one line:** SOH CAH TOA links an angle to two sides of a right-angled triangle.

**Think of it like measuring a tree without climbing it:** shadow length + angle → height.

**Steps:**
1. Label the sides from the angle: **O**pposite, **A**djacent, **H**ypotenuse.
2. Tick the two sides in the question → choose SOH, CAH or TOA.
3. Write the equation and solve (use \(\sin^{-1}\), \(\cos^{-1}\), \(\tan^{-1}\) to find an angle).

**Tiny example:** angle 30°, H = 10, want O → \(O = 10 \sin 30° = 5\).

**Remember:** **S**ome **O**ld **H**orses **C**an **A**lways **H**ear **T**heir **O**wner's **A**pproach. Calculator in **degrees**.


### Learn
<figure class="fig"><svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="13"><polygon points="40,170 300,170 300,40" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/><rect x="286" y="156" width="14" height="14" fill="none" stroke="#1d4ed8"/><path d="M85,170 A45,45 0 0 0 80,150" fill="none" stroke="#dc2626" stroke-width="2"/><text x="90" y="162" fill="#dc2626" font-weight="700">θ</text><text x="150" y="95" font-weight="700" transform="rotate(-27 150 95)">Hypotenuse (H)</text><text x="310" y="110" font-weight="700">Opposite (O)</text><text x="170" y="190" font-weight="700">Adjacent (A)</text><text x="330" y="60" fill="#1e3a8a" font-weight="800">SOH CAH TOA</text></svg><figcaption>Label from the angle θ: opposite faces it, adjacent is next to it, hypotenuse is opposite the right angle.</figcaption></figure>

\[\sin\theta = \frac{O}{H} \qquad \cos\theta = \frac{A}{H} \qquad \tan\theta = \frac{O}{A}\]

**Method**
1. Label H, O, A from the angle.
2. Tick the two sides involved (one known, one wanted, or two known for an angle).
3. Choose the ratio (SOH/CAH/TOA), write the equation, solve.
4. For an angle use the inverse: \(\theta = \tan^{-1}\left(\frac{O}{A}\right)\).

**Angle of elevation**: up from the horizontal. **Angle of depression**: down from the horizontal. They are equal (alternate angles).

The **shortest distance** from a point to a line is the **perpendicular** distance.

### Key facts
- The trig ratios are **not** on the formula sheet. [learn]
- Angles to **1 decimal place** in degrees; calculator in degree mode. [learn]
- If the unknown side is on the bottom of the fraction, it ends up dividing: \(x = \frac{8}{\cos 35°}\).

### Worked examples
#### Example 1 — Find a side
In triangle ABC, angle B = 90°, angle A = 35°, AC = 12 cm. Find BC.
>>>
From A: AC = H, BC = O. Use SOH: \(\sin 35° = \frac{BC}{12} \Rightarrow BC = 12 \sin 35° = 6.88\) cm (3 s.f.)

#### Example 2 — Find an angle
A ramp rises 1.4 m over a horizontal distance of 9 m. Find the angle of the ramp.
>>>
\(\tan\theta = \frac{1.4}{9} \Rightarrow \theta = \tan^{-1}(0.1556) = 8.8°\) (1 d.p.)

#### Example 3 — Angle of depression
From the top of a 40 m cliff, the angle of depression of a boat is 23°. How far is the boat from the foot of the cliff?
>>>
Angle of elevation from the boat = 23°. \(\tan 23° = \frac{40}{d} \Rightarrow d = \frac{40}{\tan 23°} = 94.2\) m (3 s.f.)

### Practice
#### Q1 [2 marks]
Find x: right-angled triangle, angle 52°, adjacent 8 cm, x = hypotenuse.
>>>
\(\cos 52° = \frac{8}{x} \Rightarrow x = \frac{8}{\cos 52°} = 13.0\) cm (3 s.f.)

#### Q2 [2 marks]
A kite string 50 m long makes an angle of 62° with the ground. How high is the kite?
>>>
\(50 \sin 62° = 44.1\) m (3 s.f.)

#### Q3 [3 marks]
A ship sails 15 km on a bearing of 070°. How far east and how far north has it travelled?
>>>
East \(= 15 \sin 70° = 14.1\) km; North \(= 15 \cos 70° = 5.13\) km (3 s.f.)

### Common mistakes
- Calculator in radians (RAD) mode.
- Labelling sides from the wrong angle.
- Rounding the angle early, then using it again.

### Teacher tip
Make him write the three-line layout every time: **label → formula → substitute**. Most marks lost in trig are from skipping the labelling step.

### Quiz
? In a right-angled triangle, the side opposite the right angle is the
- adjacent
- opposite
+ hypotenuse
- base
= The hypotenuse is always opposite the 90°.
? To find an angle from O and A, use
- \(\sin^{-1}\)
- \(\cos^{-1}\)
+ \(\tan^{-1}\)
- Pythagoras
= TOA.

## m6.5 Non-right-angled triangles

### Teacher guide (বাংলা)
**সহজ কথায়:** সমকোণ না থাকলে SOH CAH TOA চলে না — তখন **sine rule** বা **cosine rule** (দুটোই formula sheet-এ আছে)। আসল দক্ষতা হলো **কোনটা ব্যবহার করবো** তা বোঝা।

**বাস্তব উদাহরণ:** তিনটা গ্রামের মধ্যে রাস্তার দূরত্ব আর কোণ — ত্রিভুজ, কিন্তু সমকোণী না।

**ক্লাসে যেভাবে বোঝাবেন:**
1. নিয়ম: **একটা জোড়া (বাহু আর তার ঠিক বিপরীত কোণ) জানা থাকলে → sine rule।** জোড়া না থাকলে → cosine rule।
2. লেবেল: ছোট হাতের a বিপরীতে বড় হাতের A — "বাহু তার বিপরীত কোণের নাম পায়।"
3. ক্ষেত্রফল = ½ab sin C — দুই বাহু আর **মাঝের** কোণ লাগবে।
4. শুধু নাম বলার অনুশীলন: সংখ্যা ছাড়া ১০টা ত্রিভুজের ছবি দিন, ছাত্র শুধু বলবে "sine" না "cosine"।

**দুর্বল ছাত্রের সাধারণ ভুল:** cosine rule ক্যালকুলেটরে ক্রম ভুলে টাইপ করা: (b² + c²) − 2bc cos A — গুণ আগে।

**চেক প্রশ্ন:** তিন বাহু জানা, কোণ চাই → কোন rule? → cosine rule।
### Easy start
**In one line:** no right angle? Use the sine rule or the cosine rule (both on the formula sheet).

**Think of it like choosing a key for a lock:** the information you have decides which rule opens it.

**Steps to choose:**
1. Do you know a side **and** the angle opposite it (a "pair")? → **sine rule**.
2. Two sides and the angle between them, or all three sides? → **cosine rule**.
3. Area with two sides and the angle between them → \(\frac{1}{2}ab\sin C\).

**Tiny example:** sides 5 and 8 with 60° between them → area = ½ × 5 × 8 × sin 60° ≈ 17.3.

**Remember:** a side and its opposite angle share the same letter (a with A).


### Learn
Label: side a opposite angle A, b opposite B, c opposite C.

**Sine rule** — use when you have a **pair** (a side and its opposite angle):
\[\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} \qquad\text{(for angles: } \frac{\sin A}{a} = \frac{\sin B}{b}\text{)}\]

**Cosine rule** — use with **two sides and the included angle** (find the third side) or **three sides** (find an angle):
\[a^2 = b^2 + c^2 - 2bc\cos A \qquad \cos A = \frac{b^2 + c^2 - a^2}{2bc}\]

**Area** \(= \frac{1}{2}ab\sin C\) (two sides and the angle between them).

**Ambiguous case**: when finding an angle with the sine rule, if the angle could be obtuse, the second possible answer is \(180° - \theta\). Check whether it fits the triangle (angles must sum to less than 180°).

### Key facts
- Sine rule, cosine rule and area = ½ab sin C are on the formula sheet. [given]
- Choosing the rule is the skill: "pair → sine; no pair → cosine". [learn]
- A negative cosine means an obtuse angle — the calculator handles it.

### Worked examples
#### Example 1 — Cosine rule for a side
In triangle PQR, PQ = 8 cm, PR = 11 cm, angle QPR = 47°. Find QR.
>>>
\(QR^2 = 8^2 + 11^2 - 2(8)(11)\cos 47° = 185 - 176\cos 47° = 64.97…\)
\(QR = 8.06\) cm (3 s.f.)

#### Example 2 — Cosine rule for an angle
A triangle has sides 7, 9 and 13 cm. Find the largest angle.
>>>
Largest angle is opposite 13: \(\cos\theta = \frac{7^2 + 9^2 - 13^2}{2(7)(9)} = \frac{-39}{126}\)
\(\theta = 108.0°\) (1 d.p.) — obtuse because the cosine is negative.

#### Example 3 — Sine rule
In triangle ABC, A = 40°, B = 75°, a = 9 cm. Find b, then the area.
>>>
\(b = \frac{9 \sin 75°}{\sin 40°} = 13.52…\) → **13.5 cm**
C = 180 − 40 − 75 = 65°. Area \(= \frac{1}{2}(9)(13.52…)\sin 65° = 55.2\) cm² (3 s.f.)

### Practice
#### Q1 [3 marks]
Two sides of a triangle are 6 cm and 10 cm with an included angle of 120°. Find its area and the third side.
>>>
Area \(= \frac{1}{2}(6)(10)\sin 120° = 26.0\) cm² (3 s.f.)
Third side² \(= 36 + 100 - 120\cos 120° = 136 + 60 = 196\) → **14 cm**

#### Q2 [3 marks]
In triangle ABC, AB = 12 cm, BC = 8 cm, angle BAC = 35°. Find the two possible sizes of angle ACB.
>>>
\(\frac{\sin C}{12} = \frac{\sin 35°}{8} \Rightarrow \sin C = 0.8604…\)
\(C = 59.4°\) or \(C = 180 - 59.4 = 120.6°\). Both work since 35 + 120.6 < 180.

### Common mistakes
- Using the sine rule without a matching side–angle pair.
- Typing \(185 - 176\cos 47\) as \((185 - 176)\cos 47\).
- Forgetting the square root after the cosine rule.

### Teacher tip
Give him 10 triangle diagrams with no numbers to calculate — he only writes "sine rule", "cosine rule" or "SOHCAHTOA" for each. Choosing correctly is the real skill.

### Quiz
? Two sides and the included angle are known. To find the third side use
- sine rule
+ cosine rule
- Pythagoras
- tan
= No opposite pair is known.
? \(\sin\theta = 0.5\), θ obtuse. θ =
- 30°
- 60°
+ 150°
- 120°
= 180 − 30.

## m6.6 Pythagoras' theorem and trigonometry in 3D

### Teacher guide (বাংলা)
**সহজ কথায়:** 3D আকৃতির ভেতর থেকে একটা **সমকোণী ত্রিভুজ খুঁজে বের করে আলাদা করে 2D-তে আঁকো**, তারপর পিথাগোরাস বা SOH CAH TOA।

**বাস্তব উদাহরণ:** জুতার বাক্সের এক কোণ থেকে বিপরীত উপরের কোণে সবচেয়ে লম্বা কাঠি কত লম্বা হতে পারে? — space diagonal।

**ক্লাসে যেভাবে বোঝাবেন:**
1. আসল জুতার বাক্স আর একটা কাঠি বা স্ট্র ব্যবহার করুন।
2. দুই ধাপে: প্রথমে মেঝের কর্ণ (2D পিথাগোরাস), তারপর সেটা আর উচ্চতা দিয়ে দ্বিতীয় পিথাগোরাস।
3. রেখা আর সমতলের কোণ: রেখার উপরের মাথা থেকে মেঝেতে খাড়া দাগ নামাও — রেখা আর তার "ছায়া"-র মাঝের কোণটাই উত্তর।

**দুর্বল ছাত্রের সাধারণ ভুল:** ছায়ার বদলে একটা প্রান্তরেখা (edge) দিয়ে কোণ মাপা; pyramid-এ পুরো কর্ণ নেওয়া (অর্ধেক লাগে)।

**চেক প্রশ্ন:** 3 × 4 × 12 বাক্সের space diagonal? → √(9 + 16 + 144) = 13।
### Easy start
**In one line:** find a flat right-angled triangle inside the 3D shape, draw it on its own, then solve it.

**Think of it like a shoebox:** the longest stick that fits goes from one bottom corner to the opposite top corner.

**Steps:**
1. Find the right-angled triangle you need inside the shape.
2. Redraw it flat (2D) and label it.
3. Use Pythagoras or SOH CAH TOA. (Often you need two triangles, one after the other.)

**Tiny example:** box 3 × 4 × 12: floor diagonal = 5, then \(\sqrt{5^2 + 12^2} = 13\).

**Remember:** the angle between a line and a flat surface uses the line's **shadow** on that surface.


### Learn
Find a **right-angled triangle inside the 3D shape**, draw it separately (2D), then use Pythagoras/trig.

- **Space diagonal of a cuboid** \(l \times w \times h\): \(d = \sqrt{l^2 + w^2 + h^2}\).
- **Angle between a line and a plane**: drop a perpendicular from the top of the line to the plane; the angle is between the line and its **projection** on the plane.

### Key facts
- Always redraw the 2D triangle you are using, labelling the right angle. [learn]
- Keep unrounded intermediate values (calculator memory). [learn]

### Worked examples
#### Example 1
A cuboid ABCDEFGH has AB = 8 cm, BC = 6 cm, CG = 5 cm (vertical). Find (a) AC (b) AG (c) the angle between AG and the base ABCD.
>>>
(a) \(AC = \sqrt{8^2 + 6^2} = 10\) cm
(b) \(AG = \sqrt{10^2 + 5^2} = \sqrt{125} = 11.2\) cm (3 s.f.)
(c) Projection of AG on the base is AC. \(\tan\theta = \frac{5}{10} \Rightarrow \theta = 26.6°\) (1 d.p.)

#### Example 2 — Pyramid
A square-based pyramid has base 10 cm × 10 cm and its apex is 12 cm vertically above the centre of the base. Find the length of a sloping edge.
>>>
Half-diagonal of base \(= \frac{\sqrt{200}}{2} = 7.071…\)
Edge \(= \sqrt{12^2 + 7.071…^2} = \sqrt{144 + 50} = \sqrt{194} = 13.9\) cm (3 s.f.)

### Practice
#### Q1 [3 marks]
A box measures 30 cm × 20 cm × 15 cm. Will a 40 cm rod fit inside diagonally?
>>>
\(\sqrt{900 + 400 + 225} = \sqrt{1525} = 39.05…\) cm. **No** — 40 cm > 39.05 cm.

#### Q2 [3 marks]
A vertical flagpole 9 m tall stands at a corner of a rectangular field 30 m by 40 m. Find the angle of elevation of the top of the pole from the opposite corner.
>>>
Diagonal \(= 50\) m. \(\tan\theta = \frac{9}{50} \Rightarrow \theta = 10.2°\)

### Common mistakes
- Taking the angle between the line and an edge instead of its projection.
- Using the full base diagonal instead of half for a pyramid.

### Teacher tip
Use a shoe box and a straw/knitting needle for the space diagonal, and a pencil standing on a book to show "projection". 3D needs real objects.

### Quiz
? The space diagonal of a 2 × 3 × 6 cuboid is
- 11
+ 7
- 36
- 49
= \(\sqrt{4 + 9 + 36} = 7\).

# 7 Transformations and vectors

## m7.1 Transformations

### Teacher guide (বাংলা)
**সহজ কথায়:** চার রকম রূপান্তর: reflection (প্রতিফলন — আয়না), rotation (ঘূর্ণন), translation (স্থানান্তর — সরানো), enlargement (বড়/ছোট করা)। বর্ণনা করার সময় **সব তথ্য** দিতে হবে।

**বাস্তব উদাহরণ:** আয়নায় নিজের ছবি = reflection; ঘড়ির কাঁটা = rotation; লিফট ওঠা = translation; মোবাইলে ছবি zoom = enlargement।

**ক্লাসে যেভাবে বোঝাবেন:**
1. নম্বর পাওয়ার চেকলিস্ট মুখস্থ করান:
   - Reflection → আয়না রেখার সমীকরণ (যেমন y = x)
   - Rotation → **কেন্দ্র, কোণ, দিক** (তিনটা!)
   - Translation → column vector
   - Enlargement → **কেন্দ্র আর scale factor**
2. ট্রেসিং পেপার দিয়ে rotation করান (পরীক্ষায় চাওয়া যায়)।
3. ঋণাত্মক scale factor → ছবি কেন্দ্রের **অন্য পাশে** আর উল্টো।

**দুর্বল ছাত্রের সাধারণ ভুল:** rotation-এ দিক বা কেন্দ্র না লেখা।

**চেক প্রশ্ন:** x-axis-এ (2, 5)-এর প্রতিফলন? → (2, −5)।
### Easy start
**In one line:** four moves — reflect, rotate, translate, enlarge — and each needs certain details to describe it.

**Think of it like:** a mirror (reflect), a clock hand (rotate), a lift (translate), zooming a photo (enlarge).

**What to write:**
1. Reflection: the mirror line (e.g. y = x).
2. Rotation: centre, angle **and** direction (clockwise/anticlockwise).
3. Translation: a column vector. Enlargement: centre and scale factor.

**Tiny example:** (3, 1) moved by \(\begin{pmatrix}2\\4\end{pmatrix}\) → (5, 5).

**Remember:** a rotation needs **three** facts — centre, angle, direction.


### Learn
To **describe** a single transformation fully, give **every** piece of information:

| Transformation | Must state |
|---|---|
| Reflection | the **mirror line** (its equation, e.g. y = −x) |
| Rotation | **centre**, **angle** (90°, 180°, 270°), **direction** (clockwise/anticlockwise) |
| Enlargement | **centre**, **scale factor** |
| Translation | **column vector**, e.g. \(\begin{pmatrix}3\\-2\end{pmatrix}\) |

- Scale factor k > 1 enlarges; 0 < k < 1 reduces; **negative** k puts the image on the **other side** of the centre, upside-down.
- Find the centre of enlargement by drawing lines through corresponding points — they meet at the centre.
- Find a rotation centre by trial with tracing paper.
- **Combined transformations**: do the first, then apply the second to the image.

### Key facts
- Only describe with **one** transformation when asked for "a single transformation". [learn]
- Reflection, rotation and translation keep size and shape (congruent images); enlargement gives similar images. [learn]
- Use a ruler for straight edges when drawing images.

### Worked examples
#### Example 1 — Describe
Triangle A has vertices (1, 1), (3, 1), (1, 2). Triangle B has vertices (−1, 1), (−1, 3), (−2, 1). Describe the single transformation mapping A to B.
>>>
Rotation, **90° anticlockwise, centre (0, 0)** — check: (x, y) → (−y, x): (1, 1) → (−1, 1); (3, 1) → (−1, 3); (1, 2) → (−2, 1) ✔

#### Example 2 — Negative enlargement
Enlarge the point P(4, 2) by scale factor −½, centre (0, 0).
>>>
Multiply the vector from the centre by −½: (4, 2) → **(−2, −1)**.

### Practice
#### Q1 [2 marks]
Describe the single transformation mapping (2, 5) to (5, 2) and (1, 3) to (3, 1), for a shape that is not distorted.
>>>
Reflection in the line **y = x**.

#### Q2 [3 marks]
Triangle T has vertices (2, 2), (4, 2), (2, 6). It is enlarged by scale factor 1.5, centre (0, 0). Find the new vertices.
>>>
(3, 3), (6, 3), (3, 9)

#### Q3 [2 marks]
Translate the point (−3, 4) by the vector \(\begin{pmatrix}5\\-7\end{pmatrix}\).
>>>
(2, −3)

### Common mistakes
- Missing the direction or centre of a rotation.
- Calling y = x "diagonal".
- Describing a combination when one transformation is asked for.

### Teacher tip
Tracing paper is allowed in the exam — make him practise using it for rotations every time. Then teach the rule check (x, y) → (−y, x) as confirmation.

### Quiz
? To describe a rotation fully you need
- angle only
- centre and angle
+ centre, angle and direction
- vector
= All three.
? Reflection in the x-axis maps (3, −4) to
- (−3, −4)
+ (3, 4)
- (−3, 4)
- (4, 3)
= y changes sign.

## m7.2 Vectors in two dimensions

### Teacher guide (বাংলা)
**সহজ কথায়:** Vector মানে একটা "যাত্রা" — কত দূর আর কোন দিকে। Column vector \(\begin{pmatrix}3\\-2\end{pmatrix}\) = 3 ঘর ডানে, 2 ঘর নিচে।

**বাস্তব উদাহরণ:** "বাসা থেকে 3 গলি ডানে, 2 গলি সামনে" — এটাই vector।

**ক্লাসে যেভাবে বোঝাবেন:**
1. গ্রাফ পেপারে তীর আঁকান। উপরের সংখ্যা আড়াআড়ি, নিচের সংখ্যা খাড়া।
2. যোগ = এক যাত্রার পরে আরেক যাত্রা → উপর-উপর যোগ, নিচ-নিচ যোগ।
3. \(\overrightarrow{AB}\) = **শেষ − শুরু** (B − A)। \(\overrightarrow{BA}\) হলে চিহ্ন উল্টো।

**দুর্বল ছাত্রের সাধারণ ভুল:** vector-কে coordinate-এর মতো (3, −2) লেখা; শুরু − শেষ করা।

**চেক প্রশ্ন:** A(1, 2), B(4, 7) → \(\overrightarrow{AB}\)? → (3, 5) কলাম আকারে।
### Easy start
**In one line:** a vector is a journey: how far across and how far up.

**Think of it like directions:** "3 streets right, 2 streets down" = \(\begin{pmatrix}3\\-2\end{pmatrix}\).

**Steps:**
1. Top number = across (right +, left −); bottom = up (up +, down −).
2. Add vectors: add the tops, add the bottoms.
3. \(\overrightarrow{AB}\) = B − A (end minus start).

**Tiny example:** \(\begin{pmatrix}1\\4\end{pmatrix} + \begin{pmatrix}2\\-1\end{pmatrix} = \begin{pmatrix}3\\3\end{pmatrix}\)

**Remember:** \(2\mathbf{a}\) is the same direction as **a**, twice as long.


### Learn
A **vector** has size and direction. Notations: column vector \(\begin{pmatrix}x\\y\end{pmatrix}\), \(\overrightarrow{AB}\), or a bold/underlined letter **a**.
- \(\begin{pmatrix}3\\-2\end{pmatrix}\): 3 right, 2 down.
- **Add**: add components. \(\begin{pmatrix}2\\5\end{pmatrix} + \begin{pmatrix}-4\\1\end{pmatrix} = \begin{pmatrix}-2\\6\end{pmatrix}\)
- **Scalar multiple**: \(3\begin{pmatrix}2\\-1\end{pmatrix} = \begin{pmatrix}6\\-3\end{pmatrix}\) — same direction, 3 times as long.
- \(\overrightarrow{BA} = -\overrightarrow{AB}\).
- \(\overrightarrow{AB} = \mathbf{b} - \mathbf{a}\) (position vectors) = "end minus start".

### Key facts
- Top number = horizontal, bottom = vertical. [learn]
- \(\overrightarrow{AB}\) = coordinates of B − coordinates of A. [learn]

### Worked examples
#### Example 1
\(\mathbf{a} = \begin{pmatrix}3\\-1\end{pmatrix}\), \(\mathbf{b} = \begin{pmatrix}-2\\4\end{pmatrix}\). Find \(2\mathbf{a} - 3\mathbf{b}\).
>>>
\(\begin{pmatrix}6\\-2\end{pmatrix} - \begin{pmatrix}-6\\12\end{pmatrix} = \begin{pmatrix}12\\-14\end{pmatrix}\)

#### Example 2
A(2, −1), B(7, 3). Find \(\overrightarrow{AB}\).
>>>
\(\begin{pmatrix}7 - 2\\3 - (-1)\end{pmatrix} = \begin{pmatrix}5\\4\end{pmatrix}\)

### Practice
#### Q1 [2 marks]
Find p and q if \(\begin{pmatrix}p\\4\end{pmatrix} + 2\begin{pmatrix}3\\q\end{pmatrix} = \begin{pmatrix}1\\-6\end{pmatrix}\).
>>>
\(p + 6 = 1 \Rightarrow p = -5\); \(4 + 2q = -6 \Rightarrow q = -5\)

#### Q2 [1 mark]
\(\overrightarrow{PQ} = \begin{pmatrix}-3\\8\end{pmatrix}\). Write down \(\overrightarrow{QP}\).
>>>
\(\begin{pmatrix}3\\-8\end{pmatrix}\)

### Common mistakes
- Writing a vector as coordinates (3, −1).
- Doing start − end for \(\overrightarrow{AB}\).

### Teacher tip
Vectors are "journeys". Draw them on squared paper as arrows; adding = following one journey after the other.

### Quiz
? \(\begin{pmatrix}4\\-2\end{pmatrix} - \begin{pmatrix}1\\3\end{pmatrix} =\)
+ \(\begin{pmatrix}3\\-5\end{pmatrix}\)
- \(\begin{pmatrix}5\\1\end{pmatrix}\)
- \(\begin{pmatrix}3\\1\end{pmatrix}\)
- \(\begin{pmatrix}-3\\5\end{pmatrix}\)
= 4 − 1 = 3; −2 − 3 = −5.

## m7.3 Magnitude of a vector

### Teacher guide (বাংলা)
**সহজ কথায়:** Magnitude (মান) মানে vector-এর **দৈর্ঘ্য** — এটা আসলে পিথাগোরাস: \(\sqrt{x^2 + y^2}\)।

**বাস্তব উদাহরণ:** 3 km পূর্বে, 4 km উত্তরে গেলে সোজা দূরত্ব 5 km।

**ক্লাসে যেভাবে বোঝাবেন:**
1. vector-এর তীর এঁকে নিচে সমকোণী ত্রিভুজ বানান — ছাত্র নিজেই পিথাগোরাস চিনবে।
2. ঋণাত্মক সংখ্যাও বর্গ করলে ধনাত্মক: (−5)² = 25।
3. 3.4-এর দৈর্ঘ্যের প্রশ্নের সাথে যোগ করে দেখান — একই হিসাব।

**দুর্বল ছাত্রের সাধারণ ভুল:** শুধু সংখ্যা দুটো যোগ করা (3 + 4 = 7)।

**চেক প্রশ্ন:** \(\begin{pmatrix}6\\8\end{pmatrix}\)-এর magnitude? → 10।
### Easy start
**In one line:** the magnitude is the length of the vector — use Pythagoras.

**Think of it like walking 3 km east then 4 km north:** you end up 5 km from the start in a straight line.

**Steps:**
1. Square the top number.
2. Square the bottom number.
3. Add and square-root.

**Tiny example:** \(\left|\begin{pmatrix}-5\\12\end{pmatrix}\right| = \sqrt{25 + 144} = 13\)

**Remember:** a magnitude is never negative.


### Learn
The **magnitude** (length) of \(\begin{pmatrix}x\\y\end{pmatrix}\) is
\[\left|\begin{pmatrix}x\\y\end{pmatrix}\right| = \sqrt{x^2 + y^2}\]
Notation: \(|\mathbf{a}|\) or \(|\overrightarrow{AB}|\). It is Pythagoras again.

### Key facts
- Magnitude is always positive. [learn]
- Square negative components carefully: \((-5)^2 = 25\).

### Worked examples
#### Example 1
Find \(|\mathbf{v}|\) when \(\mathbf{v} = \begin{pmatrix}-5\\12\end{pmatrix}\).
>>>
\(\sqrt{25 + 144} = 13\)

### Practice
#### Q1 [2 marks]
\(\mathbf{a} = \begin{pmatrix}2\\1\end{pmatrix}\), \(\mathbf{b} = \begin{pmatrix}1\\-5\end{pmatrix}\). Find \(|\mathbf{a} + \mathbf{b}|\).
>>>
\(\mathbf{a} + \mathbf{b} = \begin{pmatrix}3\\-4\end{pmatrix}\); magnitude **5**.

#### Q2 [2 marks]
\(|\begin{pmatrix}k\\6\end{pmatrix}| = 10\). Find the possible values of k.
>>>
\(k^2 + 36 = 100 \Rightarrow k = \pm 8\)

### Common mistakes
- Adding components instead of squaring.
- Finding \(|\mathbf{a}| + |\mathbf{b}|\) instead of \(|\mathbf{a} + \mathbf{b}|\).

### Teacher tip
Link back to 3.4 (length of a line segment) — it is the same calculation.

### Quiz
? \(|\begin{pmatrix}6\\8\end{pmatrix}| =\)
- 14
+ 10
- 48
- 100
= \(\sqrt{36 + 64}\).

## m7.4 Vector geometry

### Teacher guide (বাংলা)
**সহজ কথায়:** জানা vector (a, b) দিয়ে "**রাস্তা খুঁজে**" নতুন vector লেখা। O থেকে M-এ যেতে যদি সরাসরি রাস্তা না থাকে, জানা রাস্তা ধরে ঘুরে যাও।

**বাস্তব উদাহরণ:** বাসা থেকে স্কুলে সরাসরি রাস্তা নেই — বাসা → বাজার → স্কুল। যাত্রা যোগ করলেই মোট যাত্রা।

**ক্লাসে যেভাবে বোঝাবেন:**
1. তীরের দিকে গেলে +, উল্টো দিকে গেলে − (যেমন A থেকে O যেতে −a)।
2. মধ্যবিন্দু = অর্ধেক পথ; অনুপাত 1 : 2 হলে প্রথম অংশ মোটের ⅓।
3. Parallel প্রমাণ: একটা আরেকটার গুণিতক (যেমন 4a + 2b = 2(2a + b))। Collinear (এক রেখায়) প্রমাণ: গুণিতক **এবং** একটা বিন্দু কমন।

**দুর্বল ছাত্রের সাধারণ ভুল:** উল্টো দিকে গেলে চিহ্ন না বদলানো; 1 : 2-কে ½ ধরা।

**চেক প্রশ্ন:** OA = a, OB = b হলে AB? → b − a।
### Easy start
**In one line:** to find a new vector, find a route along vectors you already know.

**Think of it like getting to school:** no direct road? Go home → shop → school and add the journeys.

**Steps:**
1. Start at the first letter, end at the last letter.
2. Follow known vectors; going **against** an arrow means use a minus sign.
3. Add them up and simplify.

**Tiny example:** \(\overrightarrow{OA} = \mathbf{a}\), \(\overrightarrow{OB} = \mathbf{b}\) → \(\overrightarrow{AB} = -\mathbf{a} + \mathbf{b} = \mathbf{b} - \mathbf{a}\).

**Remember:** parallel = one is a multiple of the other. A ratio of 1 : 2 means the first part is \(\frac{1}{3}\) of the whole.


### Learn
Express vectors as **routes** using known vectors **a** and **b**.
- \(\overrightarrow{AC} = \overrightarrow{AB} + \overrightarrow{BC}\) — follow a path along known vectors.
- **Midpoint** M of AB: \(\overrightarrow{AM} = \frac{1}{2}\overrightarrow{AB}\).
- Point dividing AB in ratio m : n from A: \(\overrightarrow{AP} = \frac{m}{m + n}\overrightarrow{AB}\).
- **Parallel**: one vector is a multiple of the other, e.g. \(4\mathbf{a} - 2\mathbf{b} = 2(2\mathbf{a} - \mathbf{b})\).
- **Collinear** (on one straight line): \(\overrightarrow{PQ} = k\overrightarrow{QR}\) **and** they share a point.
- **Position vector** of P = \(\overrightarrow{OP}\).

### Key facts
- To prove collinearity, show the vectors are multiples **and** share a common point. [learn]
- Simplify every answer (collect a and b terms). [learn]

### Worked examples
#### Example 1
OAB is a triangle, \(\overrightarrow{OA} = \mathbf{a}\), \(\overrightarrow{OB} = \mathbf{b}\). M is the midpoint of AB. Find \(\overrightarrow{OM}\).
>>>
\(\overrightarrow{AB} = \mathbf{b} - \mathbf{a}\). \(\overrightarrow{OM} = \mathbf{a} + \frac{1}{2}(\mathbf{b} - \mathbf{a}) = \frac{1}{2}\mathbf{a} + \frac{1}{2}\mathbf{b}\)

#### Example 2 — Collinear
\(\overrightarrow{OP} = \mathbf{a} + 2\mathbf{b}\), \(\overrightarrow{OQ} = 3\mathbf{a} + 3\mathbf{b}\), \(\overrightarrow{OR} = 7\mathbf{a} + 5\mathbf{b}\). Show that P, Q, R are collinear.
>>>
\(\overrightarrow{PQ} = 2\mathbf{a} + \mathbf{b}\); \(\overrightarrow{QR} = 4\mathbf{a} + 2\mathbf{b} = 2(2\mathbf{a} + \mathbf{b})\).
\(\overrightarrow{QR} = 2\overrightarrow{PQ}\), so they are parallel, and they share point Q → **P, Q, R are collinear**.

### Practice
#### Q1 [3 marks]
In parallelogram OABC, \(\overrightarrow{OA} = \mathbf{a}\), \(\overrightarrow{OC} = \mathbf{c}\). P is on AB with AP : PB = 1 : 2. Find \(\overrightarrow{OP}\).
>>>
\(\overrightarrow{AB} = \overrightarrow{OC} = \mathbf{c}\). \(\overrightarrow{AP} = \frac{1}{3}\mathbf{c}\). \(\overrightarrow{OP} = \mathbf{a} + \frac{1}{3}\mathbf{c}\)

#### Q2 [2 marks]
Is \(6\mathbf{a} - 9\mathbf{b}\) parallel to \(2\mathbf{a} - 3\mathbf{b}\)? Explain.
>>>
Yes: \(6\mathbf{a} - 9\mathbf{b} = 3(2\mathbf{a} - 3\mathbf{b})\), a scalar multiple.

### Common mistakes
- Going the wrong way along a vector without changing the sign.
- Using the ratio 1 : 2 as \(\frac{1}{2}\) instead of \(\frac{1}{3}\).
- Proving parallel but forgetting the common point for collinearity.

### Teacher tip
Colour-code: every route from O drawn in one colour, every known vector in another. "Find a route along vectors you know" becomes a puzzle rather than algebra.

### Quiz
? If \(\overrightarrow{OA} = \mathbf{a}\) and \(\overrightarrow{OB} = \mathbf{b}\), \(\overrightarrow{AB} =\)
- \(\mathbf{a} + \mathbf{b}\)
+ \(\mathbf{b} - \mathbf{a}\)
- \(\mathbf{a} - \mathbf{b}\)
- \(\frac{1}{2}(\mathbf{a} + \mathbf{b})\)
= A → O → B: \(-\mathbf{a} + \mathbf{b}\).
? AP : PB = 3 : 1. \(\overrightarrow{AP} =\)
- \(\frac{1}{3}\overrightarrow{AB}\)
+ \(\frac{3}{4}\overrightarrow{AB}\)
- \(3\overrightarrow{AB}\)
- \(\frac{1}{4}\overrightarrow{AB}\)
= 3 of 4 parts.
# 8 Probability

## m8.1 Introduction to probability

### Teacher guide (বাংলা)
**সহজ কথায়:** সম্ভাবনা (probability) মানে কোনো ঘটনা ঘটার সুযোগ কতটা — 0 (অসম্ভব) থেকে 1 (নিশ্চিত)। P = পছন্দের ফলাফলের সংখ্যা ÷ মোট ফলাফলের সংখ্যা।

**বাস্তব উদাহরণ:** লুডুর ছক্কায় 6 পড়ার সম্ভাবনা ⅙। কাল সূর্য উঠবে = 1। ছক্কায় 7 পড়বে = 0।

**ক্লাসে যেভাবে বোঝাবেন:**
1. একটা 0–1 রেখা আঁকুন; ছাত্র বিভিন্ন ঘটনা বসাবে আর কারণ বলবে।
2. ব্যাগে রঙিন বল/বোতাম দিয়ে হাতে-কলমে: 3 লাল, 2 নীল → P(লাল) = 3/5।
3. "না ঘটার" সম্ভাবনা = 1 − ঘটার সম্ভাবনা।

**দুর্বল ছাত্রের সাধারণ ভুল:** উত্তর অনুপাত (3 : 5) বা "5-এ 3" কথায় লেখা — ভগ্নাংশ, দশমিক বা শতকরায় লিখতে হবে।

**চেক প্রশ্ন:** P(বৃষ্টি) = 0.3 হলে P(বৃষ্টি না) = ? → 0.7।
### Easy start
**In one line:** probability = (ways it can happen) ÷ (all possible outcomes), from 0 to 1.

**Think of it like a ludo dice:** the chance of a 6 is 1 out of 6 = \(\frac{1}{6}\).

**Steps:**
1. Count the outcomes you want.
2. Count all possible outcomes.
3. Divide, and simplify.

**Tiny example:** a bag with 3 red and 2 blue: P(red) = \(\frac{3}{5}\).

**Remember:** P(not happening) = 1 − P(happening). Never write a probability as a ratio.


### Learn
- Probability measures how likely an event is, on a scale from **0 (impossible)** to **1 (certain)**.
- For equally likely outcomes: \(P(A) = \dfrac{\text{number of favourable outcomes}}{\text{total number of outcomes}}\)
- **Complement**: \(P(\text{not } A) = 1 - P(A)\), written \(P(A')\).
- Probabilities of all possible (mutually exclusive) outcomes add up to 1.

### Key facts
- Answers as a **fraction, decimal or percentage** — never as a ratio or "1 in 4" words. [learn]
- \(P(A') = 1 - P(A)\) [learn]

### Worked examples
#### Example 1
A bag has 5 red, 3 blue and 4 green counters. One is taken at random. Find P(blue) and P(not green).
>>>
Total 12. P(blue) \(= \frac{3}{12} = \frac{1}{4}\). P(not green) \(= 1 - \frac{4}{12} = \frac{2}{3}\).

#### Example 2 — Missing probability
A spinner lands on A, B, C or D. P(A) = 0.3, P(B) = 0.15, P(C) = P(D). Find P(D).
>>>
\(1 - 0.3 - 0.15 = 0.55\); \(P(D) = 0.55 \div 2 = 0.275\)

### Practice
#### Q1 [2 marks]
A card is chosen from cards numbered 1 to 20. Find the probability it is a prime number.
>>>
Primes: 2, 3, 5, 7, 11, 13, 17, 19 → 8. \(P = \frac{8}{20} = \frac{2}{5}\)

#### Q2 [1 mark]
The probability that it rains tomorrow is 0.38. Find the probability it does not rain.
>>>
\(1 - 0.38 = 0.62\)

### Common mistakes
- Writing probability as a ratio "3 : 12".
- Forgetting to simplify, or giving a probability > 1.

### Teacher tip
Start with a quick "probability line" activity: he places events (sun rises tomorrow, rolling a 7 on a die…) on a 0–1 line and justifies them.

### Quiz
? Which cannot be a probability?
- 0
- 0.99
+ 1.2
- \(\frac{3}{7}\)
= Probabilities lie between 0 and 1.
? P(A) = 0.35. P(A') =
- 0.35
+ 0.65
- 0.75
- 1.35
= 1 − 0.35.

## m8.2 Relative and expected frequencies

### Teacher guide (বাংলা)
**সহজ কথায়:** **Relative frequency** = পরীক্ষায় আসলে কতবার ঘটলো ÷ কতবার চেষ্টা করা হলো। **Expected frequency** = সম্ভাবনা × কতবার চেষ্টা।

**বাস্তব উদাহরণ:** একটা কয়েন 100 বার ছুড়লে আশা (expect) করি 50 বার হেড। কিন্তু আসলে 58 বার হেড পড়লে relative frequency = 0.58।

**ক্লাসে যেভাবে বোঝাবেন:**
1. সত্যি সত্যি একটা কয়েন 20 বার আর তারপর 100 বার ছুড়ুন — যত বেশি বার, তত ½-এর কাছে যায়।
2. "Fair" = সব ফলাফল সমান সম্ভাবনা; "biased" = কোনো একটার দিকে ঝোঁক।
3. Biased কিনা বলার সময় "probably" লিখতে শেখান — নিশ্চিত বলা যায় না।

**দুর্বল ছাত্রের সাধারণ ভুল:** কম চেষ্টার ফলাফলকে সঠিক সম্ভাবনা ধরা।

**চেক প্রশ্ন:** P = 0.2, 50 বার চেষ্টা → expected? → 10।
### Easy start
**In one line:** relative frequency is what **actually** happened; expected frequency is what **should** happen.

**Think of it like flipping a coin:** 100 flips → you expect about 50 heads.

**Steps:**
1. Relative frequency = times it happened ÷ total tries.
2. Expected frequency = probability × number of tries.
3. More tries → a more reliable estimate.

**Tiny example:** P(six) = \(\frac{1}{6}\), 60 rolls → expect 10 sixes.

**Remember:** if results are far from expected, the dice is **probably** biased.


### Learn
- **Relative frequency** (experimental probability) \(= \dfrac{\text{number of times the event happened}}{\text{number of trials}}\)
- More trials → relative frequency is a **better estimate** of the true probability.
- **Expected frequency** \(= P(A) \times \text{number of trials}\).
- **Fair**: all outcomes equally likely. **Biased**: not equally likely. **Random**: each item has an equal chance of being chosen.

### Key facts
- Expected frequency = probability × number of trials. [learn]
- Use the **largest** number of trials for the best estimate. [learn]

### Worked examples
#### Example 1
A die is rolled 300 times and lands on 6 seventy-two times. (a) Find the relative frequency of a 6. (b) Is the die biased? Explain.
>>>
(a) \(\frac{72}{300} = 0.24\)
(b) Expected for a fair die: \(300 \times \frac{1}{6} = 50\). 72 is much higher, so the die is **probably biased** towards 6.

#### Example 2
The probability a seed germinates is 0.85. How many of 240 seeds are expected to germinate?
>>>
\(0.85 \times 240 = 204\)

### Practice
#### Q1 [2 marks]
A coin is flipped 50 times and lands heads 31 times. Find the relative frequency of tails.
>>>
Tails = 19. \(\frac{19}{50} = 0.38\)

#### Q2 [2 marks]
P(red light) at a junction = 0.4. A driver passes it 5 days a week for 6 weeks. How many times does he expect to stop?
>>>
\(0.4 \times 30 = 12\)

### Common mistakes
- Claiming a die "is definitely biased" — say "probably" or "evidence suggests".
- Using relative frequency from few trials as exact.

### Teacher tip
Do a real experiment: drop a drawing pin 50 times (point up or down). Combine his results across lessons to show relative frequency settling down.

### Quiz
? Probability of winning is 0.05. In 400 games, expected wins =
- 5
+ 20
- 40
- 80
= 0.05 × 400.

## m8.3 Probability of combined events

### Teacher guide (বাংলা)
**সহজ কথায়:** দুইটা ঘটনা একসাথে: **"AND" হলে গুণ, "OR" হলে যোগ।** Tree diagram-এ: ডাল ধরে গেলে **গুণ**, আলাদা শেষ-ফলাফল মেলাতে **যোগ**।

**বাস্তব উদাহরণ:** দুইদিন পরপর বৃষ্টি (প্রতিদিন 0.3) → 0.3 × 0.3 = 0.09। ব্যাগ থেকে চকলেট তুলে **ফেরত না দিলে** দ্বিতীয়বার মোট সংখ্যা একটা কম।

**ক্লাসে যেভাবে বোঝাবেন:**
1. সবসময় পুরো tree diagram আঁকতে বাধ্য করুন — মাথায় করলে ডাল বাদ পড়ে।
2. "ফেরত দেওয়া হয়নি" (without replacement) দেখলেই দ্বিতীয় ধাপে নিচের সংখ্যা 1 কমাও।
3. "অন্তত একবার" (at least one) = 1 − P(একবারও না)। এটা সময় বাঁচায়।
4. শেষে সব ডালের ফলাফল যোগ করলে 1 হওয়া উচিত — নিজে চেক।

**দুর্বল ছাত্রের সাধারণ ভুল:** "ভিন্ন রং" প্রশ্নে শুধু লাল-নীল নেয়, নীল-লাল ভুলে যায়।

**চেক প্রশ্ন:** দুইটা কয়েন, দুটোই হেড? → ¼।
### Easy start
**In one line:** AND → multiply; OR → add. Tree diagrams show every route.

**Think of it like a road map:** each branch is a road; multiply along the road you take.

**Steps:**
1. Draw the tree: first event, then branches for the second.
2. Multiply **along** each branch to the end.
3. Add the ends that answer the question.

**Tiny example:** two coins → P(two heads) = ½ × ½ = ¼.

**Remember:** without replacement → the second fraction has one less on the bottom. "At least one" = 1 − P(none).


### Learn
**Independent events** (one does not affect the other): \(P(A \text{ and } B) = P(A) \times P(B)\).
**Mutually exclusive events** (cannot both happen): \(P(A \text{ or } B) = P(A) + P(B)\).

**Tree diagrams**: multiply **along** branches, add **between** the final outcomes you want.

<figure class="fig"><svg viewBox="0 0 500 220" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="12"><g stroke="#334155" stroke-width="1.8" fill="none"><line x1="30" y1="110" x2="160" y2="55"/><line x1="30" y1="110" x2="160" y2="165"/><line x1="185" y1="55" x2="310" y2="25"/><line x1="185" y1="55" x2="310" y2="85"/><line x1="185" y1="165" x2="310" y2="135"/><line x1="185" y1="165" x2="310" y2="195"/></g><g font-weight="700"><text x="165" y="60">R</text><text x="165" y="170">B</text><text x="315" y="30">R</text><text x="315" y="90">B</text><text x="315" y="140">R</text><text x="315" y="200">B</text></g><g fill="#2563eb"><text x="80" y="70">3/5</text><text x="80" y="160">2/5</text><text x="235" y="30">2/4</text><text x="235" y="85">2/4</text><text x="235" y="140">3/4</text><text x="235" y="195">1/4</text></g><g fill="#334155"><text x="340" y="30">RR = 3/5 × 2/4 = 6/20</text><text x="340" y="90">RB = 3/5 × 2/4 = 6/20</text><text x="340" y="140">BR = 2/5 × 3/4 = 6/20</text><text x="340" y="200">BB = 2/5 × 1/4 = 2/20</text></g><text x="30" y="215" fill="#475569">3 red, 2 blue — two taken WITHOUT replacement</text></svg><figcaption>Multiply along, add down. Final probabilities sum to 1.</figcaption></figure>

- **With replacement**: probabilities stay the same on the second pick.
- **Without replacement**: the total (and maybe the numerator) goes down by 1.
- **Sample space diagram**: a grid of all outcomes (e.g. two dice → 36 outcomes).
- Venn diagrams with probabilities work like 1.2; notation \(P(A \cap B)\), \(P(A \cup B)\) may appear.

### Key facts
- AND → multiply (independent); OR → add (mutually exclusive). [learn]
- "At least one" = 1 − P(none). [learn]
- The probabilities at the end of all branches add to 1 — use it as a check.

### Worked examples
#### Example 1 — Without replacement
Using the tree above, find the probability that the two counters are different colours.
>>>
\(P(RB) + P(BR) = \frac{6}{20} + \frac{6}{20} = \frac{12}{20} = \frac{3}{5}\)

#### Example 2 — Two dice
Two fair dice are rolled. Find the probability that the total is 8.
>>>
Pairs: (2,6), (3,5), (4,4), (5,3), (6,2) → 5 of 36. \(P = \frac{5}{36}\)

#### Example 3 — At least one
The probability Sara is late on any day is 0.1, independently. Find the probability she is late at least once in 3 days.
>>>
P(never late) \(= 0.9^3 = 0.729\). P(at least once) \(= 1 - 0.729 = 0.271\)

### Practice
#### Q1 [3 marks]
A bag has 4 red and 6 yellow sweets. Two are taken without replacement. Find P(both yellow).
>>>
\(\frac{6}{10} \times \frac{5}{9} = \frac{30}{90} = \frac{1}{3}\)

#### Q2 [3 marks]
P(A) = 0.6, P(B) = 0.3, A and B independent. Find P(exactly one of A, B happens).
>>>
\(P(A)P(B') + P(A')P(B) = 0.6(0.7) + 0.4(0.3) = 0.42 + 0.12 = 0.54\)

#### Q3 [2 marks]
A fair coin is thrown and a fair die is rolled. Find P(head and an even number).
>>>
\(\frac{1}{2} \times \frac{3}{6} = \frac{1}{4}\)

### Common mistakes
- Adding along branches instead of multiplying.
- Forgetting to reduce the total for "without replacement".
- Missing the second route (RB **and** BR) for "different colours".

### Teacher tip
Always make him draw the full tree, even when he thinks he can do it in his head. Most errors come from missing a branch.

### Quiz
? Two fair coins. P(two heads) =
- \(\frac{1}{2}\)
+ \(\frac{1}{4}\)
- \(\frac{1}{3}\)
- \(\frac{3}{4}\)
= ½ × ½.
? 3 red and 7 blue balls; two taken without replacement. P(both red) =
- \(\frac{9}{100}\)
+ \(\frac{1}{15}\)
- \(\frac{3}{50}\)
- \(\frac{6}{90}\times2\)
= \(\frac{3}{10} \times \frac{2}{9} = \frac{6}{90} = \frac{1}{15}\).

# 9 Statistics

## m9.1 Classifying statistical data

### Teacher guide (বাংলা)
**সহজ কথায়:** তথ্য দুই রকম — **qualitative** (কথায়: রং, খেলার নাম) আর **quantitative** (সংখ্যায়)। সংখ্যার তথ্য আবার **discrete** (গোনা যায়: ভাইবোন কয়জন) আর **continuous** (মাপা হয়: উচ্চতা, সময়)।

**বাস্তব উদাহরণ:** জুতার সাইজ 7, 8, 9 — discrete (7.3 হয় না)। ওজন 52.7 kg — continuous।

**ক্লাসে যেভাবে বোঝাবেন:**
1. মন্ত্র: "**গুনলে discrete, মাপলে continuous**।"
2. Tally: পাঁচটা দাগ একসাথে (চারটা খাড়া, পঞ্চমটা আড়াআড়ি)।
3. Two-way table: প্রতিটা সারি আর কলামের যোগফল মিলিয়ে ফাঁকা ঘর পূরণ।

**দুর্বল ছাত্রের সাধারণ ভুল:** জুতার সাইজকে continuous বলা।

**চেক প্রশ্ন:** 100 m দৌড়ের সময় কোন ধরনের? → continuous।
### Easy start
**In one line:** data is words (qualitative) or numbers (quantitative); numbers are counted (discrete) or measured (continuous).

**Think of it like:** counting brothers (discrete) vs measuring height (continuous).

**Steps:**
1. Is it words or numbers?
2. If numbers: can it take any value in between (like 1.37)? → continuous. Only set values? → discrete.
3. Organise it in a tally table or a two-way table.

**Tiny example:** number of goals → discrete; time to run → continuous; favourite colour → qualitative.

**Remember:** "Count → discrete, measure → continuous."


### Learn
- **Qualitative** (categorical) data: words — colours, types of car.
- **Quantitative** data: numbers — **discrete** (counted: number of siblings) or **continuous** (measured: height, time).
- **Tally tables**: group in fives (卌).
- **Two-way tables**: show two categories at once; rows and columns add to totals.

### Key facts
- Discrete = counted; continuous = measured. [learn]
- In two-way tables, use the totals to find missing values. [learn]

### Worked examples
#### Example 1 — Two-way table
60 students: 34 are boys; 22 of the boys and 14 of the girls walk to school. Complete a two-way table and find how many girls do not walk.
>>>
| | Walk | Not walk | Total |
|---|---|---|---|
| Boys | 22 | 12 | 34 |
| Girls | 14 | 12 | 26 |
| Total | 36 | 24 | 60 |
Girls who do not walk: **12**.

### Practice
#### Q1 [2 marks]
Classify: (a) shoe size (b) mass of a parcel (c) favourite sport.
>>>
(a) discrete quantitative (b) continuous quantitative (c) qualitative (categorical).

### Common mistakes
- Calling shoe size continuous (it only takes set values).
- Arithmetic errors in two-way tables — always check row and column totals.

### Teacher tip
Collect data about his own week (screen time, homework time, transport) — classify it and reuse it for 9.3 and 9.4. Personal data is more engaging.

### Quiz
? Time taken to run 100 m is
- qualitative
- discrete
+ continuous
- categorical
= It is measured.

## m9.2 Interpreting statistical data

### Teacher guide (বাংলা)
**সহজ কথায়:** দুইটা দলের তথ্য তুলনা করতে হলে **একটা গড় + একটা বিস্তার (spread)** দুটোই বলতে হবে, আর প্রসঙ্গসহ (in context) ব্যাখ্যা করতে হবে।

**বাস্তব উদাহরণ:** দুই ব্যাটসম্যান — একজনের গড় রান বেশি, অন্যজনের range কম (নিয়মিত একই রকম খেলে)। কোচ কাকে নেবে? দুটোই দেখতে হয়।

**ক্লাসে যেভাবে বোঝাবেন:**
1. তুলনার বাক্য-কাঠামো শিখিয়ে দিন: "A-এর median বেশি, তাই গড়ে A ভালো করেছে। B-এর range কম, তাই B-এর ফলাফল বেশি নিয়মিত (consistent)।"
2. সিদ্ধান্তের সীমা: নমুনা ছোট বা পক্ষপাতদুষ্ট (biased) হলে ফলাফল বিশ্বাসযোগ্য না।
3. বিভ্রান্তিকর গ্রাফ দেখিয়ে জিজ্ঞেস করুন "ভুলটা কোথায়?" (অক্ষ 0 থেকে শুরু হয়নি ইত্যাদি)।

**দুর্বল ছাত্রের সাধারণ ভুল:** শুধু সংখ্যা তুলনা করে, মানে ব্যাখ্যা করে না।

**চেক প্রশ্ন:** range বেশি মানে কী? → ফলাফল কম নিয়মিত।
### Easy start
**In one line:** to compare two groups, give one average **and** one spread, and say what each means.

**Think of it like choosing a batsman:** high average = scores more; small range = more consistent.

**Steps:**
1. Compare an average (mean or median): who is higher on average?
2. Compare a spread (range or IQR): who is more consistent?
3. Write both in a sentence about the real situation.

**Tiny example:** "Class A had a higher mean (70 vs 64), so they did better on average. Class B had a smaller range, so their results were more consistent."

**Remember:** smaller spread = more consistent.


### Learn
- Read values from tables and charts carefully (check the **scale** and the **key**).
- **Compare** two data sets using **an average AND a measure of spread**, and say what it means **in context**:
  - "The boys had a higher median (52 vs 47), so on average they scored higher."
  - "The girls had a smaller range (18 vs 30), so their scores were more consistent."
- **Limitations**: small samples, biased samples, missing data, misleading graphs (axes not starting at zero, uneven scales).

### Key facts
- A comparison needs: one average + one spread, both interpreted in context. [learn]
- Conclusions from a small or biased sample are unreliable.

### Worked examples
#### Example 1
Class A: mean 64, range 40. Class B: mean 58, range 22. Compare the classes.
>>>
Class A scored higher on average (mean 64 > 58). Class B's scores were more consistent (range 22 < 40).

### Practice
#### Q1 [2 marks]
A survey of 10 people outside a gym concludes "80% of people exercise daily". Give two reasons this conclusion may not be reliable.
>>>
The sample is too small; it is biased (people at a gym are more likely to exercise).

### Common mistakes
- Comparing only averages.
- Saying "the range is bigger" without saying what that means (less consistent).

### Teacher tip
Give him a misleading newspaper-style chart and ask "what's wrong with it?". Critical reading of data is valued in AO2.

### Quiz
? To compare consistency of two data sets, compare the
- mode
- mean
+ range or IQR
- total
= Spread measures consistency.

## m9.3 Averages and measures of spread

### Teacher guide (বাংলা)
**সহজ কথায়:** তিনটা গড়: **mean** (সব যোগ ÷ সংখ্যা), **median** (সাজালে মাঝের সংখ্যা), **mode** (সবচেয়ে বেশি বার)। **Range** = বড় − ছোট।

**বাস্তব উদাহরণ:** ৫ বন্ধুর পকেটে 10, 20, 20, 30, 500 টাকা — mean = 116 (একজন ধনী বন্ধুর জন্য বেশি দেখায়!), median = 20 (আসল চিত্র ভালো দেখায়)। তাই চরম মান থাকলে median ভালো।

**ক্লাসে যেভাবে বোঝাবেন:**
1. Median-এর আগে **সাজানো** বাধ্যতামূলক।
2. Frequency table থেকে mean: fx কলাম যোগ করো, তারপর ÷ মোট frequency (গ্রুপের সংখ্যা দিয়ে না!)।
3. Grouped data: প্রতিটা গ্রুপের **মধ্যবিন্দু** (mid-point) নাও → উত্তর **আনুমানিক** (estimate)।

**দুর্বল ছাত্রের সাধারণ ভুল:** mode হিসেবে frequency লিখে ফেলা (মান লিখতে হবে)।

**চেক প্রশ্ন:** 3, 7, 7, 9, 14-এর median আর range? → 7 আর 11।
### Easy start
**In one line:** mean = share it out equally; median = the middle; mode = the most common; range = biggest − smallest.

**Think of it like pocket money:** if one friend has 500 taka and the rest have 20, the mean looks huge but the median shows the truth.

**Steps:**
1. Mean: add everything, divide by how many.
2. Median: put in order, pick the middle.
3. Range: largest − smallest.

**Tiny example:** 2, 4, 4, 6, 9 → mean 5, median 4, mode 4, range 7.

**Remember:** for grouped data use **mid-points** — your mean is only an estimate.


### Learn
- **Mean** = total ÷ number of values.
- **Median** = middle value when **ordered** (position \(\frac{n + 1}{2}\)).
- **Mode** = most common value. **Range** = largest − smallest.
- Which average? Mean uses all data but is affected by extreme values; median is better with outliers; mode for categorical data.

**From a frequency table**: mean \(= \frac{\sum fx}{\sum f}\).
**Grouped data**: use **mid-points** → **estimate** of the mean. The **modal class** has the highest frequency.

### Key facts
- Grouped mean is only an **estimate** (mid-points used). [learn]
- Median of a frequency table: find the \(\frac{n + 1}{2}\)th value using cumulative totals. [learn]

### Worked examples
#### Example 1 — Frequency table
| Goals (x) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Frequency (f) | 5 | 8 | 4 | 2 | 1 |
Find the mean, median and mode.
>>>
\(\sum f = 20\); \(\sum fx = 0 + 8 + 8 + 6 + 4 = 26\). Mean \(= 1.3\).
Median: 10.5th value → 10th and 11th are both 1 → **median 1**. Mode **1**.

#### Example 2 — Grouped
| Time t (min) | 0 < t ≤ 10 | 10 < t ≤ 20 | 20 < t ≤ 40 |
|---|---|---|---|
| Frequency | 6 | 10 | 4 |
Estimate the mean.
>>>
Mid-points 5, 15, 30. \(\frac{6(5) + 10(15) + 4(30)}{20} = \frac{30 + 150 + 120}{20} = 15\) min

### Practice
#### Q1 [2 marks]
The mean of 5 numbers is 12. Four of them are 8, 15, 10, 14. Find the fifth.
>>>
Total \(= 60\). Fifth \(= 60 - 47 = 13\)

#### Q2 [2 marks]
Find the median and range of 7, 3, 9, 12, 3, 8.
>>>
Ordered: 3, 3, 7, 8, 9, 12. Median \(= \frac{7 + 8}{2} = 7.5\). Range \(= 9\).

### Common mistakes
- Not ordering data before finding the median.
- Dividing \(\sum fx\) by the number of **groups** instead of \(\sum f\).
- Giving the frequency as the mode instead of the value.

### Teacher tip
Ask "what would happen to the mean/median if I added a value of 1000?" — a quick way to understand which average to choose.

### Quiz
? The median of 4, 9, 2, 7, 5 is
- 9
+ 5
- 5.4
- 7
= Ordered: 2, 4, 5, 7, 9.
? For grouped data, the mean is
- exact
+ an estimate
- always the mode
- not possible
= Mid-points are used.

## m9.4 Statistical charts and diagrams

### Teacher guide (বাংলা)
**সহজ কথায়:** তথ্যকে ছবিতে দেখানো — bar chart, pie chart, pictogram। Pie chart-এ কোণ = (frequency ÷ মোট) × 360°।

**বাস্তব উদাহরণ:** ক্লাসের 36 জনের প্রিয় খেলা: ক্রিকেট 18, ফুটবল 12, ব্যাডমিন্টন 6 → প্রতি জন = 10° → 180°, 120°, 60°।

**ক্লাসে যেভাবে বোঝাবেন:**
1. Pie chart-এর জন্য আগে "**প্রতি জন কত ডিগ্রি?**" = 360 ÷ মোট — তারপর সব সহজ।
2. Pictogram-এ key (1 ছবি = কত) না থাকলে চার্ট অর্থহীন।
3. Bar chart-এ বারগুলো সমান চওড়া, মাঝে ফাঁকা।

**দুর্বল ছাত্রের সাধারণ ভুল:** কোণগুলোর যোগফল 360° হচ্ছে কিনা না দেখা।

**চেক প্রশ্ন:** 60 জনের মধ্যে 15 জন → কোণ? → 90°।
### Easy start
**In one line:** charts turn numbers into pictures; for a pie chart, find the degrees per person first.

**Think of it like cutting a cake fairly:** 360° shared among everyone.

**Steps (pie chart):**
1. Degrees per person = 360 ÷ total.
2. Each angle = frequency × degrees per person.
3. Check the angles add up to 360°.

**Tiny example:** 36 people → 10° each. 9 people → 90°.

**Remember:** a pictogram always needs a **key**.


### Learn
- **Bar charts**: equal-width bars with gaps (categorical/discrete). **Composite** (stacked) and **dual** (side-by-side) bar charts compare groups.
- **Pie charts**: angle = \(\frac{\text{frequency}}{\text{total}} \times 360°\).
- **Pictograms**: a key is essential (e.g. 1 symbol = 4 people).
- **Frequency distributions** (tables/diagrams of grouped data).

### Key facts
- Pie chart angle = frequency ÷ total × 360°. [learn]
- Always label axes and give pictogram keys.

### Worked examples
#### Example 1 — Pie chart
Of 72 students, 30 like football, 18 cricket, 24 badminton. Find the angles.
>>>
360 ÷ 72 = 5° per student. Football 150°, cricket 90°, badminton 120°.

#### Example 2 — Reading a pie chart
A pie chart of 240 people has a 105° sector for "bus". How many travel by bus?
>>>
\(\frac{105}{360} \times 240 = 70\)

### Practice
#### Q1 [2 marks]
A pictogram key shows one circle = 6 cars. A row has 4½ circles. How many cars?
>>>
\(4.5 \times 6 = 27\)

#### Q2 [2 marks]
In a pie chart, the sector for "tea" is 126°, representing 21 people. How many people are in the survey?
>>>
6° per person → \(360 \div 6 = 60\)

### Common mistakes
- Pie angles not adding to 360°.
- Bar charts with unequal widths.

### Teacher tip
Ask him to draw one survey (his class's favourite apps) as both a bar chart and a pie chart, then discuss which is better for which question.

### Quiz
? 15 out of 60 in a pie chart gives an angle of
- 15°
- 60°
+ 90°
- 45°
= \(\frac{15}{60} \times 360\).

## m9.5 Scatter diagrams

### Teacher guide (বাংলা)
**সহজ কথায়:** দুইটা জিনিসের মধ্যে সম্পর্ক আছে কিনা দেখার গ্রাফ। একটা বাড়লে অন্যটা বাড়ে → **positive correlation**; একটা বাড়লে অন্যটা কমে → **negative**; কোনো প্যাটার্ন নেই → **no correlation**।

**বাস্তব উদাহরণ:** গরম যত বেশি, আইসক্রিম বিক্রি তত বেশি → positive। গাড়ির বয়স যত বেশি, দাম তত কম → negative।

**ক্লাসে যেভাবে বোঝাবেন:**
1. পরিবারের সবার উচ্চতা আর হাতের মাপ নিয়ে নিজেরা scatter graph বানান।
2. Line of best fit: **রুলার দিয়ে একটা সোজা লাইন**, বিন্দুগুলোর ঠিক মাঝ দিয়ে, দুই পাশে মোটামুটি সমান বিন্দু। শূন্য দিয়ে যেতে বাধ্য না।
3. সম্পর্ক বর্ণনায় প্রসঙ্গ লেখা: "যারা বেশি পড়ে, তারা সাধারণত বেশি নম্বর পায়।"

**দুর্বল ছাত্রের সাধারণ ভুল:** বিন্দুগুলো আঁকাবাঁকা লাইনে জোড়া।

**চেক প্রশ্ন:** পড়ার সময় আর নম্বর — কোন correlation? → positive।
### Easy start
**In one line:** a scatter diagram shows whether two things are linked.

**Think of it like ice cream and hot days:** hotter days, more ice creams sold → positive correlation.

**Steps:**
1. Look at the pattern: going up (positive), going down (negative), or no pattern (none).
2. Draw one straight line of best fit through the middle of the points (with a ruler).
3. Use the line to estimate values — inside the range of the data.

**Tiny example:** age of a car vs its price → negative correlation.

**Remember:** never join the dots.


### Learn
A scatter diagram shows whether two variables are related.
- **Positive correlation**: as one increases, the other increases.
- **Negative correlation**: as one increases, the other decreases.
- **No (zero) correlation**: no pattern.
- **Line of best fit**: a single straight line drawn **by eye** through the middle of the points, roughly equal points on each side, following the trend. Use it to **estimate** values (best within the range of data).

### Key facts
- Describe correlation **and** interpret it in context ("taller students tend to be heavier"). [learn]
- Correlation does not prove one causes the other.
- Line of best fit: straight, ruled, not forced through the origin.

### Worked examples
#### Example 1
A scatter diagram of hours of revision against test mark shows points rising from left to right. Describe the correlation and what it shows.
>>>
**Positive correlation**: students who revised more tended to score higher marks.

### Practice
#### Q1 [1 mark]
What type of correlation would you expect between the age of a car and its value?
>>>
Negative.

#### Q2 [1 mark]
Why is an estimate made from the line of best fit far outside the data range unreliable?
>>>
The trend may not continue beyond the data (extrapolation).

### Common mistakes
- Joining the dots.
- Drawing the line through the origin automatically.

### Teacher tip
Measure hand span vs height for family members — real data, real scatter graph.

### Quiz
? Temperature vs number of ice creams sold — likely correlation?
+ positive
- negative
- none
- inverse
= Hotter days, more ice creams.

## m9.6 Cumulative frequency diagrams

### Teacher guide (বাংলা)
**সহজ কথায়:** Cumulative frequency মানে "**এখন পর্যন্ত মোট**" (চলমান যোগফল)। গ্রাফটা S-আকৃতির, আর এটা থেকে median, quartile, IQR পড়া যায়।

**বাস্তব উদাহরণ:** ক্রিকেট ম্যাচের স্কোরবোর্ড — প্রতি ওভার শেষে মোট রান। প্রতিটা সংখ্যা আগেরটার চেয়ে বড়।

**ক্লাসে যেভাবে বোঝাবেন:**
1. টেবিলে নতুন কলাম: প্রতিবার আগের মোটের সাথে যোগ।
2. বিন্দু বসাতে হবে প্রতিটা গ্রুপের **উপরের সীমায়** (upper boundary) — কারণ ওই পর্যন্ত গিয়েই মোট সম্পূর্ণ হয়।
3. পড়া: n/2-এ median, n/4-এ lower quartile, 3n/4-এ upper quartile — "আড়াআড়ি গিয়ে, নিচে নামো।" IQR = UQ − LQ।
4. "কতজন … এর বেশি?" → মোট − পড়া মান।

**দুর্বল ছাত্রের সাধারণ ভুল:** mid-point-এ বিন্দু বসানো।

**চেক প্রশ্ন:** n = 80 → median কোথায় পড়বে? → 40-এ।
### Easy start
**In one line:** cumulative frequency is a running total; its graph lets you read the median and quartiles.

**Think of it like a cricket scoreboard:** the total after each over keeps growing.

**Steps:**
1. Add up the frequencies as you go (running total).
2. Plot each total at the **end** (upper boundary) of its group; join with a smooth curve.
3. Read across from n/2 (median), n/4 (lower quartile), 3n/4 (upper quartile), then down.

**Tiny example:** n = 100 → median at 50, LQ at 25, UQ at 75.

**Remember:** IQR = upper quartile − lower quartile.


### Learn
- **Cumulative frequency** = running total.
- Plot each cumulative frequency at the **upper class boundary**, join with a **smooth curve** (or straight segments if told).
- For n values read: **median** at \(\frac{n}{2}\), **lower quartile** at \(\frac{n}{4}\), **upper quartile** at \(\frac{3n}{4}\), **percentiles** (e.g. 90th percentile at 0.9n).
- **Interquartile range (IQR)** = UQ − LQ (spread of the middle 50%).

<figure class="fig"><svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter,Arial" font-size="12"><line x1="50" y1="220" x2="430" y2="220" stroke="#334155" stroke-width="2"/><line x1="50" y1="220" x2="50" y2="20" stroke="#334155" stroke-width="2"/><path d="M60,218 C140,215 160,150 220,110 S330,35 420,30" fill="none" stroke="#2563eb" stroke-width="3"/><g stroke="#dc2626" stroke-dasharray="4 3"><line x1="50" y1="125" x2="210" y2="125"/><line x1="210" y1="125" x2="210" y2="220"/></g><g stroke="#16a34a" stroke-dasharray="4 3"><line x1="50" y1="172" x2="164" y2="172"/><line x1="164" y1="172" x2="164" y2="220"/><line x1="50" y1="77" x2="268" y2="77"/><line x1="268" y1="77" x2="268" y2="220"/></g><g font-weight="700"><text x="210" y="238" text-anchor="middle" fill="#dc2626">median</text><text x="160" y="252" text-anchor="middle" fill="#16a34a">LQ</text><text x="270" y="252" text-anchor="middle" fill="#16a34a">UQ</text><text x="5" y="129">n/2</text><text x="5" y="176">n/4</text><text x="5" y="81">3n/4</text></g></svg><figcaption>Go across from n/4, n/2, 3n/4, then down.</figcaption></figure>

### Key facts
- Plot at **upper** class boundaries. [learn]
- Median at n/2, quartiles at n/4 and 3n/4 (for a cumulative frequency curve). [learn]
- IQR = UQ − LQ. [learn]

### Worked examples
#### Example 1
| Mass m (kg) | 40 < m ≤ 50 | 50 < m ≤ 60 | 60 < m ≤ 70 | 70 < m ≤ 80 |
|---|---|---|---|---|
| Frequency | 8 | 22 | 25 | 5 |
Write the cumulative frequency table and the points to plot.
>>>
Cumulative: 8, 30, 55, 60. Plot (50, 8), (60, 30), (70, 55), (80, 60), starting from (40, 0).
Median at 30th value → read across from 30: **60 kg** (exactly, since (60, 30) is a plotted point).

#### Example 2 — Using the curve
From a curve with n = 80: the reading at 20 is 34 min, at 40 is 41 min, at 60 is 49 min. Find the median and IQR. How many took more than 49 min?
>>>
Median = **41 min**. IQR = 49 − 34 = **15 min**. More than 49 min: 80 − 60 = **20 people**.

### Practice
#### Q1 [2 marks]
n = 200. At what cumulative frequency do you read the 90th percentile?
>>>
\(0.9 \times 200 = 180\)

#### Q2 [2 marks]
Group A: median 52, IQR 12. Group B: median 47, IQR 20. Compare.
>>>
A has a higher median, so A did better on average; A's smaller IQR shows its results were more consistent.

### Common mistakes
- Plotting at mid-points.
- Reading the median at (n + 1)/2 from a curve (use n/2).
- Answering "how many more than…" with the reading instead of n − reading.

### Teacher tip
Draw one cumulative frequency curve with him on large graph paper, then reuse it for 6 different questions (median, quartiles, percentiles, "how many more than…"). Repetition on one graph builds confidence fast.

### Quiz
? Cumulative frequencies are plotted at
- mid-points
+ upper class boundaries
- lower boundaries
- frequencies
= The running total is complete at the upper end of each class.
? n = 120. The lower quartile is read at
- 60
+ 30
- 40
- 90
= n/4.

## m9.7 Histograms

### Teacher guide (বাংলা)
**সহজ কথায়:** Histogram-এ বারের **ক্ষেত্রফল** = frequency, উচ্চতা না। তাই উচ্চতা = **frequency density** = frequency ÷ গ্রুপের চওড়া (class width)।

**বাস্তব উদাহরণ:** একই পরিমাণ পানি সরু গ্লাসে উঁচু দেখায়, চওড়া বাটিতে নিচু — পরিমাণ (ক্ষেত্রফল) একই। চওড়া গ্রুপের বার তাই নিচু হয়।

**ক্লাসে যেভাবে বোঝাবেন:**
1. কাগজে একই ক্ষেত্রফলের দুটো বার কাটুন — একটা সরু-লম্বা, একটা চওড়া-খাটো।
2. টেবিলে নতুন দুই কলাম: class width, তারপর frequency density।
3. উল্টো দিকে পড়া: frequency = density × width।
4. Y-অক্ষের নাম অবশ্যই "Frequency density"।

**দুর্বল ছাত্রের সাধারণ ভুল:** উচ্চতাকে সরাসরি frequency ধরা।

**চেক প্রশ্ন:** frequency 20, width 5 → density? → 4।
### Easy start
**In one line:** in a histogram the **area** of each bar is the frequency.

**Think of it like the same amount of water in a thin glass (tall) and a wide bowl (short).**

**Steps:**
1. Class width = end of group − start of group.
2. Frequency density = frequency ÷ class width.
3. Draw bars with height = frequency density (no gaps).

**Tiny example:** group 10–30 (width 20), frequency 40 → density 2.

**Remember:** to read a frequency back: density × width.


### Learn
Histograms are for **continuous grouped data** with possibly **unequal class widths**.
- The **area** of each bar represents frequency.
- Vertical axis: **frequency density** \(= \dfrac{\text{frequency}}{\text{class width}}\).
- No gaps between bars.
- Reading a histogram: frequency = frequency density × class width.

### Key facts
- Frequency density = frequency ÷ class width. [learn]
- Label the vertical axis "Frequency density". [learn]

### Worked examples
#### Example 1
| Height h (cm) | 140 < h ≤ 150 | 150 < h ≤ 155 | 155 < h ≤ 160 | 160 < h ≤ 180 |
|---|---|---|---|---|
| Frequency | 12 | 15 | 20 | 16 |
Find the frequency densities.
>>>
Widths 10, 5, 5, 20 → densities **1.2, 3, 4, 0.8**.

#### Example 2 — Reading
A bar from 20 to 35 has frequency density 2.4. Find its frequency.
>>>
\(2.4 \times 15 = 36\)

### Practice
#### Q1 [2 marks]
A class 30 < x ≤ 50 has frequency 18. Find the height of its bar.
>>>
\(18 \div 20 = 0.9\)

#### Q2 [3 marks]
In a histogram, the bar for 0 < t ≤ 10 has height 1.5 and the bar for 10 < t ≤ 15 has height 4. How many values are in 0 < t ≤ 15? Estimate how many are in 5 < t ≤ 12.
>>>
\(1.5 \times 10 + 4 \times 5 = 15 + 20 = 35\).
Estimate: \(1.5 \times 5 + 4 \times 2 = 7.5 + 8 = 15.5\) → about **15 or 16**.

### Common mistakes
- Plotting frequency instead of frequency density.
- Using the bar height as the frequency when reading.

### Teacher tip
Explain with "area = frequency": cut two paper bars of the same area but different widths — the wider one must be shorter. That's why we need density.

### Quiz
? Frequency 30, class width 15. Frequency density =
- 450
+ 2
- 0.5
- 45
= 30 ÷ 15.
? On a histogram, frequency is shown by bar
- height
+ area
- width
- colour
= Area = density × width.
