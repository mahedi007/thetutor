# IGCSE Tutor — Cambridge IGCSE teaching & progress system

Private teacher dashboard + a no-login student page, hosted free on Cloudflare Pages with a D1 database.

**Subjects (exam in 2028):** Cambridge IGCSE Mathematics **0580 (Extended)** · Cambridge IGCSE Computer Science **0478**

| What | Where |
|---|---|
| Teacher dashboard (password) | `https://<your-project>.pages.dev/` |
| Student page (no login, name link) | `https://<your-project>.pages.dev/rafid` |
| Open a chapter directly | `https://<your-project>.pages.dev/rafid#ch=maths-9` |
| A single study material | `https://<your-project>.pages.dev/m/<id>` |

Old links of the form `/s/<code>` still work.

---

## Files — upload exactly this structure to GitHub

```
_routes.json
index.html            ← teacher dashboard
student.html          ← student page
README.md
assets/   app.css  common.js  admin.js  student.js  widgets.js
data/     syllabus.js  playbook.js  plan.js
content/  maths.md            ← short topic notes for every syllabus topic
content/maths/  ch09.md  ch22.md   ← full chapter lesson plans (book chapters)
content/cs/     ch10.md            ← full chapter lesson plan (Boolean logic)
functions/[[path]].js ← the whole backend (the file name must be exactly [[path]].js)
```

### Updating an existing deployment
Replace these files and upload the new ones: `_routes.json`, `index.html`, `student.html`, `README.md`, everything in `assets/` and `data/`, `content/maths.md`, the folders `content/maths/` and `content/cs/`, and `functions/[[path]].js`. Delete any old `content/physics.md`, `chemistry.md`, `biology.md` if you uploaded them. Your D1 data (students, scores, lessons) stays and upgrades itself automatically: each existing student gets a name link the first time the dashboard loads.

## Deploy steps (first time, ~10 minutes)

1. **GitHub** — create a repository (e.g. `igcse-tutor`) and upload all the files above, keeping the folders.
2. **Cloudflare Pages** — Dashboard → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → pick the repo.
   - Framework preset: **None** · Build command: *(empty)* · Build output directory: **/**
3. **Create the database** — *Storage & Databases* → *D1* → *Create database* → `olevel-tutor-db`. Tables are created automatically.
4. **Bind the database** — Pages project → *Settings* → *Bindings* → *Add* → *D1 database*, variable name **`DB`**.
5. **Set your password** — *Settings* → *Variables and Secrets* → *Add* → Type **Secret**, Name **`ADMIN_PASSWORD`**.
6. **Redeploy** — *Deployments* → latest → ⋯ → *Retry deployment*.
7. Log in, **Add student** (the "Student link" field sets the name in the link, e.g. `rafid`), then **Copy student link**.

### Optional: real file uploads (PDF, PPT, video)
Links (YouTube, Google Drive/Slides, OneDrive) and HTML pages work without this. For direct uploads, create an R2 bucket and bind it as **`FILES`**, then redeploy. (Cloudflare may ask for a payment card before your first R2 bucket, even on the free tier.)

---

## How the system works

**Teach (sidebar → Maths / Computer Sci)** — two ways in:
- **📖 Book chapters** — the coursebook's chapter order. Chapters marked *full lessons* open a complete lesson plan: objectives, starter, full explanation with formulas and diagrams, worked examples, graded practice (A / B / C) with full solutions, common mistakes, a **Bangla teacher guide** (only you see it), an **Easy start** for weak students, an exit quiz, homework, videos and practice links, and a marked chapter test. Other chapters list their syllabus topics with short notes.
- **📋 Syllabus topics** — every 0580 / 0478 topic in syllabus order.

Buttons on a chapter: *Mark chapter taught*, *Copy chapter link* (sends him straight to that chapter), *Open all solutions*, *Add material*, *Print*.

**Interactive tools inside the lessons** (marked ⚡ Interactive): logic gate cards, a gate simulator, a logic lab (type an expression → circuit + truth table), circuit-reading exercises, a Venn diagram shader (2 or 3 sets), a sequence analyser (finds the nth term), and a function machine with graph.

**Course plan (to 2028)** — Maths Track A follows the school (Chapter 9 now), Track B consolidates core chapters 1–8 in parallel, Track C adds the Extended-only topics; Computer Science starts with Chapter 10 Boolean logic. Progress bars fill from the tracker.

**Teacher-only parts** — lesson timings, starters, "how to run this lesson" notes, marking guides and the Bangla guides appear only on your dashboard. The student's link shows the content only.

**🤖 Explain this** — select any word or sentence in a chapter (for example *Fibonacci-type*). A small bar appears: **Claude** or **ChatGPT** opens a new chat with a ready question (meaning, worked example, Cambridge method, common mistakes, 2 practice questions; for you, also a Bangla explanation). The question is copied too, so if the chat box comes up empty just paste it. Works with free accounts.

**Student page** — opens with chapters and topics; your Bangla guide and teacher tips are hidden, solutions sit behind "Show full solution", quiz scores go to your tracker automatically.

**Tracker** — stages Not started → Taught → Practising → Nearly there → Secure → Exam-ready, evidence % (weighted last three scores), spaced reviews at 7 / 21 / 60 days, marks lost by reason, printable parent report.

## Adding more full chapters
Create `content/maths/chNN.md` or `content/cs/chNN.md` (NN = two digits). The chapter appears automatically when the file name matches the `doc` value for that chapter in `data/syllabus.js`. Blocks:

```
## Lesson 1 — Title          ← each ## becomes an entry in the chapter contents
:::objectives … :::           :::key … :::        :::tip … :::       :::mistake … :::
:::teacher Title … :::        ← only you see it (Bangla)
:::class Lesson plan … :::     ← only you see it (timings, starter, how to run)
:::easy … :::                 ← the simple version
:::example Title
question
:::solution
hidden solution
:::
:::                           ← close the example
:::answer … :::               ← solution always visible
:::quiz
? Question
- wrong
+ right
= explanation
:::
{{widget logic-lab (A AND B) OR NOT C}}     {{widget venn A ∩ B}}     {{widget seq 3, 8, 15}}
{{widget fn 2x + 3 | x^2}}                  {{widget circuit A NOR B}}   {{widget gates}}   {{widget gate-play}}
```
Maths goes in `\( … \)` (inline) or `\[ … \]` (own line). Commit in GitHub — Cloudflare redeploys within a minute.

## Free-tier notes
- `_routes.json` serves static files (pages, scripts, notes) directly without running the Function, so only API calls and student/material links use the Function's free daily allowance (100,000 requests/day).
- Uploaded HTML materials open in a sandbox, so a page can never act on your dashboard.
