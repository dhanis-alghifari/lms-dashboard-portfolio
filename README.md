# LMS Admin Dashboard

Education teams running several cohorts need to know who has enrolled and who still needs a follow-up. This React and TypeScript dashboard lets admins find students by cohort and track outstanding invitations.

**In development** · [Run locally](#run-locally) · [Explore the code](#explore-the-code)

## Design preview · Attendance, course content and live classes

This 33-second Figma walkthrough shows three **planned workflows** with simulated interactions. The current React app covers student management.

![An admin spots missed sessions, reviews five video lessons and checks a scheduled class in the cohort calendar.](media/learning-flow.gif)

| Time | What does the admin need to know? | What the design shows |
| --- | --- | --- |
| 0:00 | Who might need a follow-up? | Check a student's monthly attendance calendar for missed sessions. |
| 0:04 | What will Cohort 1 study? | Create *English Learning Videos*, open *Clear Pronunciation* and review the order and duration of five lessons. |
| 0:18 | When and where does Cohort 2 meet? | Schedule *CSS Demo #4*, then open August 3 on the calendar to confirm the 7–9 PM slot and find **Join Meeting**. |

## Run locally

Use Node.js 24 and [pnpm](https://pnpm.io/installation). You need a KodingUp admin account and the approved Firebase Web configuration for the same backend.

```sh
git clone https://github.com/dhanis-alghifari/lms-dashboard-portfolio.git
cd lms-dashboard-portfolio
pnpm install --frozen-lockfile
cp .env.example .env.local
```

1. Set `VITE_API_BASE_URL` to the trusted HTTPS API origin provided by your team, without a path or query. This host receives your Firebase ID token.
2. Fill in the Firebase Web API key, auth domain, project ID and app ID. Storage, messaging and analytics settings are optional. Restart with `pnpm dev` after changes.
3. Sign in with your own email and password. The dashboard verifies admin access before loading student records. Without configuration, the login page shows setup instructions.

**Live data.** Sending an invitation emails the recipient a 24-hour link. Revoking an invitation invalidates that link. Students complete onboarding through the email link. Reopen Enrolled or refresh to see accepted students. Use a test environment for testing. Profile editing and progress status changes are unavailable.

## Deployment and secrets

Only commit the empty template. Vite embeds client settings in the build. Keep server keys, passwords, service account JSON and tokens out of frontend configuration. Use a trusted deployment and enforce authorization on the backend for every request.

Development forwards `/v1/` through the local Vite server. Preview and static builds use the configured HTTPS origin directly. Allow the frontend origin, Authorization and Content-Type headers, GET, POST and OPTIONS on the API, or configure a same-origin reverse proxy for `/v1/` and set the URL to that HTTPS origin before building. Serve index.html for client routes. Limit Firebase key usage to the authorized web app and required services.

## Implemented in the React app

- **Student search and filtering.** The URL stores the active tab, search, cohort, page and page size. A 400 ms debounce delays requests while the admin types. If a filtered result has fewer pages, the table returns to the last valid page.
- **Invitations.** React Hook Form and Zod validate the form. After a successful invitation, TanStack Query invalidates the pending list and the dashboard switches to Pending with a confirmation.
- **Firebase session.** The session survives reloads in the same tab. Signing out clears the query cache and returns to the login page.

## Explore the code

| Area | Entry point |
| --- | --- |
| Routes and dashboard shell | [App.tsx](src/App.tsx) and [layouts](src/layouts) |
| Student list and filters | [StudentsPage](src/pages/Students/StudentsPage.tsx) and [URL state](src/pages/Students/hooks/useStudentsFilters.ts) |
| Queries and response validation | [TanStack Query hooks](src/pages/Students/hooks/useStudents.ts) and [Zod schemas](src/pages/Students/schema/studentsApi.schema.ts) |
| Authentication and API | [Session](src/services/session.ts) and [request client](src/services/api.ts) |
| Shared UI | [Table](src/components/Table.tsx), [Dialog](src/components/Dialog.tsx) and [pagination](src/components/pagination) |

Run `pnpm lint` and `pnpm build` to check the source. Use `pnpm preview` to inspect the production build locally.
