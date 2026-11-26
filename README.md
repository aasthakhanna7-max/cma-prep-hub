# CMA Prep Hub

An independent study hub for the **Certified Master Anaplanner (CMA)** exam.

**Live site:** https://aasthakhanna7-max.github.io/cma-prep-hub/

- **14 exam domains plus the official resources**, with 296 curated readings from Anaplan's public Planual, Anapedia, Community and Academy pages.
- **For each domain:** a checklist of concepts to explain cold, notes on how the exam tests the topic, and a reading list.
- **For each reading:** mark it Not started, Studying or Mastered, flag it to revisit, and keep your own notes.
- **Overview:** an exam-readiness score, progress per domain and a 6-week study plan.
- **Notebook:** every flagged or annotated reading in one place, with a Markdown export.

Progress and notes are saved in your browser. Once accounts are switched on, signing in (with Google or email) saves them to your own private account so they follow you to every device. You can also use **Back up progress** in the Notebook to move them by file.

## Accounts and sync

Sign-in uses [Firebase](https://firebase.google.com/) Authentication, and progress is stored in Cloud Firestore. Both are on Firebase's free Spark plan.

- `firebase-config.js` holds the Firebase web app config. While it is `null`, the site runs without accounts.
- `firestore.rules` lets each signed-in person read and write only `users/{their uid}`. Paste it into Firestore → Rules.

The whole site is one static `index.html` file with no build step.

*Not affiliated with or endorsed by Anaplan. Links were checked on 26 Nov 2026. Features such as Workflow, ADO and Polaris change every release, so check the Anapedia release notes before your exam.*
