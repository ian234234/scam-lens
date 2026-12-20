# ScamLens
A privacy-first bilingual message-risk screening tool for students (ForgeHacks, AI + Cybersecurity track).

## Run
Open index.html in a current browser, or from this folder run:
```sh
python3 -m http.server 8000
```
Visit http://localhost:8000. No account, API keys, dependencies, or internet connection is required. Never paste real secrets. It is a screening/learning tool, not a security guarantee.

## How it works
- 66 original synthetic examples, 33 suspicious + 33 ordinary, in English and Spanish.
- Multinomial Naive Bayes estimates a relative word-likelihood signal, with Laplace smoothing.
- The model abstains when it recognizes fewer than four tokens or less than 55% of vocabulary; stronger warning signals can still raise concern.
- A separate transparent rule layer marks pressure, credentials, upfront fees, unexpected rewards and links. These are not proof of fraud.
- Word evidence shows which recognized tokens increase or decrease the model score. This is an educational signal, not a calibrated real-world probability.
- No text is transmitted or persisted, and no links are opened or followed.

## Test
Run `node test.js`. These are synthetic smoke tests outside the training corpus, not a representative accuracy benchmark. Real messages, sender identity, URL reputation, and attack evolution are not covered.
 
## Files
- index.html / style.css: interface
- model.js: dataset, training and classification
- app.js: UI and language switching
- test.js: smoke tests
- SUBMISSION.md: proposed description and demo guide

## Attribution
Original prototype created during the ForgeHacks December 2026 build window with ChatGPT as an AI coding assistant. The training examples are synthetic. No third-party assets or external libraries. The participant must test, understand, adapt and accurately disclose AI assistance before submitting.
