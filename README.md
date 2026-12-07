# O Level Tutor — Cambridge O Level teaching & progress system

Private teacher dashboard + a no-login student page, hosted free on Cloudflare Pages with a D1 database.

**Subjects (exam year 2027 syllabuses):** Mathematics (Syllabus D) 4024 · Physics 5054 · Chemistry 5070 · Biology 5090 · Computer Science 2210

| What | Where |
|---|---|
| Teacher dashboard (password) | `https://<your-project>.pages.dev/` |
| Student page (no login, personal link) | `https://<your-project>.pages.dev/s/<code>` |
| A single study material | `https://<your-project>.pages.dev/m/<id>` |

---

## Files — upload exactly this structure to GitHub

```
_routes.json
index.html            ← teacher dashboard
student.html          ← student page
README.md
assets/  app.css  common.js  admin.js  student.js
data/    syllabus.js  playbook.js
content/ maths.md     ← chapter notes (physics.md, chemistry.md, biology.md, cs.md come in later batches)
functions/[[path]].js ← the whole backend (the file name must be exactly [[path]].js)
```

## Deploy steps (one time, ~10 minutes)

1. **GitHub** — create a new repository (e.g. `olevel-tutor`) and upload all the files above, keeping the folders.
2. **Cloudflare Pages** — Dashboard → *Workers & Pages* → *Create* → *Pages* → *Connect to Git* → pick the repo.
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output directory: **/**
   - Click *Save and Deploy*.
3. **Create the database** — Dashboard → *Storage & Databases* → *D1* → *Create database* → name it `olevel-tutor-db`. (Tables are created automatically on first use — no SQL needed.)
4. **Bind the database** — your Pages project → *Settings* → *Bindings* → *Add* → *D1 database*:
   - Variable name: **`DB`** (exactly, capital letters)
   - D1 database: `olevel-tutor-db`
5. **Set your password** — *Settings* → *Variables and Secrets* → *Add* → Type **Secret**, Name **`ADMIN_PASSWORD`**, Value: a strong password.
6. **Redeploy** — *Deployments* → latest deployment → ⋯ → *Retry deployment* (bindings and secrets only apply to new deployments).
7. Open `https://<your-project>.pages.dev/`, log in, click **Add student**, then **Copy student link** and send it to him.

> If the dashboard shows "D1 database is not bound" or "ADMIN_PASSWORD secret is not set", repeat step 4 or 5, then step 6.

### Optional: real file uploads (PDF, PPT, video)

Without this, you can still share **links** (YouTube, Google Drive/Docs/Slides, OneDrive, any URL) and **HTML pages** — that covers most needs for free.

To upload files directly: Dashboard → *R2 Object Storage* → create a bucket (e.g. `olevel-files`) → Pages project → *Settings* → *Bindings* → *Add* → *R2 bucket*, variable name **`FILES`** → redeploy. R2 has a free tier of 10 GB, but Cloudflare may ask you to add a payment card before you can create your first bucket.

---

## How the system works

**Teach** (sidebar) — chapter notes for every sub-topic in syllabus order: syllabus outline, explanation, key facts (with **ON FORMULA SHEET** / **MEMORISE** badges), worked examples, practice questions with full solutions, common mistakes, a teacher tip (hidden from the student) and a quick-check quiz.

**Student page** — he sees the same notes (without teacher tips), practice solutions hidden behind "Show full solution", the quizzes, and the materials you shared. Quiz scores are sent to your tracker automatically.

**Tracker** — per student:
- *Dashboard*: syllabus coverage, 30-day average and trend, homework completion, teaching hours, **Re-teach now** (taught topics scoring under 60%), **Review due** (spaced re-tests at 7 → 21 → 60 days after a topic becomes Secure), **Teach next**, outstanding homework, score trend chart, **Where marks are lost** chart, and a mastery heat-map for every subject.
- *Topic tracker*: stage for every sub-topic (Not started → Taught → Practising → Nearly there → Secure → Exam-ready) next to the **evidence %** (weighted last three scores).
- *Scores & tests*: record any test/past paper with the topics it covered and the marks lost by reason.
- *Lessons & homework*: log each class; ticked topics become *Taught*; homework status in one click.
- *Progress report*: printable one-page report for parents.

**Study materials** — add a link, an HTML page or (with R2) a file; attach it to a subject/topic; show it to all students or one student; every material has its own share link.

**Settings** — optional grade-threshold % per subject (copy from Cambridge's latest grade threshold tables) to show an estimated grade from past-paper and mock scores; monthly JSON backup.

## Editing or adding notes yourself

Notes live in plain text files in `content/`. Each sub-topic looks like this — keep the IDs exactly as in `data/syllabus.js`:

```
## m2.5 Equations

### Learn
Normal text, **bold**, lists, tables. Maths goes inside \( ... \) inline or \[ ... \] on its own line.

### Key facts
- Quadratic formula. [given]
- Never divide by x. [learn]

### Worked examples
#### Example 1 — title
The question…
>>>
The solution…

### Practice
#### Q1 [3 marks]
The question…
>>>
The full solution (hidden until clicked on the student page)

### Common mistakes
### Teacher tip
### Quiz
? Question text
- wrong option
+ correct option
- wrong option
= Explanation shown after answering
```

Commit the change in GitHub — Cloudflare redeploys automatically within a minute.

## Free-tier notes

- `_routes.json` makes only `/api`, `/m` and `/s` run the Function, so normal page loads don't use your free Functions request allowance.
- Uploaded HTML materials open in a sandbox, so a page can never act on your dashboard. Pages that rely on browser storage (localStorage) may not save progress inside the sandbox.
