# ForgeHacks submission draft (English)
**Title:** ScamLens — Think before you click
**Track:** AI + Cybersecurity
**One-line pitch:** A bilingual, privacy-first tool that helps students identify suspicious messages and decide how to verify them safely.

### Inspiration
Students receive scholarship, account, and job-related messages. An unexpected request for money or confidential information can be hard to assess. ScamLens provides a quick educational screening step without uploading personal text.

### What it does
Users paste text and receive a high, review, or lower concern assessment, interpretable warning indicators, and a suggested independent verification step. The interface supports English and Spanish.

### How it works
A small multinomial Naive Bayes model is trained at runtime from 66 synthetic examples, combined with transparent rules. It uses no external API. The score is not calibrated and low concern does not mean safe. It cannot verify sender identity, visit links, or detect all scams. No real-world performance claim is made.

### Built during the hackathon
New prototype, created during the official build period. ChatGPT assisted with design, code and examples. The entrant must review the code and test the project personally. No third-party assets.

### Demo recording plan (2 min 20 sec)
0:00–0:20 — Introduce the problem and say that ScamLens is a student-built prototype with disclosed AI coding assistance.
0:20–0:50 — Open app and choose Scholarship scam. Explain high concern, warning signs, and safe next step.
0:50–1:15 — Select Campus reminder. Explain lower concern is not proof a message is safe.
1:15–1:40 — Try the ambiguous message, then switch to Spanish. Explain vocabulary coverage and why the model may abstain.
1:40–2:10 — Briefly show model.js and explain word frequency, Naive Bayes, the synthetic dataset, and no network calls.
2:10–2:20 — Explain limitations and future testing on consented or public, properly licensed datasets.

### Before submitting
- Review, understand, personalize and test the project.
- Publish source via a public GitHub repo (or share privately if organizers allow).
- Record and publish a video under 3 minutes.
- Add title, track, description, code and video links to Devpost.
- Optionally deploy demo and attach screenshots. Do not claim it detects actual phishing with measured accuracy.
