# Successful Scholar Tutoring

The public site uses the selected green-and-gold shield identity. The homepage, family request form, tutor application, tutor portal and staff review dashboard are rendered by `worker/app.js`. Existing subject, grade, location and founder pages are retained in `public/`.

## Operations

- Families submit at `/request-tutoring/`.
- Tutors apply at `/tutoring-jobs/` and sign in with ChatGPT at `/tutor-portal/` using the same email as their application.
- Staff review applications, download resumes and view family requests at `/admin/`. The default staff email is `successfulscholartutoring@gmail.com`. Set the hosted runtime variable `ADMIN_EMAIL` to a different verified sign-in email if needed.
- Approval enables profile editing. Scheduling, session notes and payments are planned for a later phase.
- The hosted D1 binding `DB` stores requests and applications. The private R2 binding `BUCKET` stores resumes. Review submissions in the staff dashboard. Email notifications are not configured.

## Development

Run `npm test` to build and test the Worker using a local SQLite database and an in-memory object store. Run `npm run dev` for a local visual preview. The preview uses temporary storage and does not provide hosted ChatGPT sign-in. Production identity is supplied by Sites. The build writes `dist/server/index.js`; deploy through Sites using the existing project identity. SQL migrations live in `drizzle/` and are applied by Sites during deployment.
