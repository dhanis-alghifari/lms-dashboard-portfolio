# LMS Admin Dashboard

Education teams running several cohorts need to know who has enrolled, what each cohort studies and when it meets. This React and TypeScript dashboard covers that work, from inviting a student to adding video lessons and scheduling a live class.

**In development** · [Try it](#try-it) · [Explore the code](#explore-the-code) · [Connect the API](#connect-the-real-api)

## Try it

Use Node.js 24 and [pnpm](https://pnpm.io/installation). No account or configuration is needed.

```sh
git clone https://github.com/dhanis-alghifari/lms-dashboard-portfolio.git
cd lms-dashboard-portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open the address shown in the terminal and select **Sign In**. The form already holds sample details, and the demo never checks or sends them. Everything you create stays in your browser tab and resets when you refresh. The demo sends no requests to the real API and no emails.

1. **Create a course.** Open Courses, choose Create Course and fill in the form. The new course appears at the top as Unpublished. Use its row menu to view, edit or remove it.
2. **Add lessons.** Open the course, create a section, then open it and add a module with a YouTube link. Use the row menu to edit, move or delete it.
3. **Publish it.** Go back to the course and choose Publish.
4. **Schedule a class.** Open Live Sessions, choose Create Live Session and pick Cohort 2. The row menu edits or deletes a class.
5. **Find it in the calendar.** Choose View in Schedule in the confirmation, then select the date to read the details. Orange marks show when an assignment is due.
6. **Check attendance.** Open Students, then View Profile in a row menu. Go back a month to see attended and missed sessions.

## Design reference

This 33-second Figma walkthrough is the design the app follows. It is a prototype, not a recording of the React app.

![An admin spots missed sessions, reviews five video lessons and checks a scheduled class in the cohort calendar.](media/learning-flow.gif)

## What works

| Area | Demo | Real API |
| --- | --- | --- |
| Find students, send and revoke invitations | Yes | Yes |
| Student profile with attendance calendar | Yes | Read only, being verified |
| Courses, sections and video lessons | Yes | Read only, being verified |
| Live sessions and monthly schedule | Yes | Read only, being verified |
| Assignments, Mentors, Organizations, Settings | Coming soon | Coming soon |

Demo sessions have no meeting link, so **Join Meeting** is disabled. Column headers sort the rows on the open page, because the API has no sorting for these lists.

## How it is built

- **One set of screens, two data sources.** Screens call TanStack Query hooks, and each response passes a Zod schema. Sample data returns the same shapes as the API, so the demo runs the same code. See [api.ts](src/services/api.ts).
- **Jakarta time everywhere.** Class times are entered, stored and shown in WIB, whatever timezone the computer uses. See [wibDate.ts](src/utils/wibDate.ts).
- **One calendar for two screens.** The [Calendar](src/components/calendar/Calendar.tsx) draws the month. Schedule adds sessions and assignment due dates, the student profile adds attendance marks, and the date fields use it as a picker.
- **Lists you can share.** Search, cohort, page and month live in the URL.
- **Accessible forms and dialogs.** Errors appear next to their field, dialogs close with Escape, and focus returns to the button that opened them.

## Explore the code

| Area | Entry point |
| --- | --- |
| Routes and dashboard shell | [App.tsx](src/App.tsx) and [layouts](src/layouts) |
| Students and attendance | [StudentsPage](src/pages/Students/StudentsPage.tsx) and [attendance rules](src/pages/Students/utils/studentAttendance.ts) |
| Courses, sections and lessons | [pages/Courses](src/pages/Courses) |
| Live sessions and schedule | [pages/LiveSessions](src/pages/LiveSessions) and [pages/Schedule](src/pages/Schedule) |
| Sample data | [services/demo](src/services/demo) |
| Shared UI | [components](src/components) |

`pnpm test` checks the date, attendance and YouTube link rules. `pnpm lint` and `pnpm build` check the source, and `pnpm preview` serves the production build.

## Connect the real API

You need a KodingUp admin account and the approved Firebase Web configuration for the same backend.

```sh
cp .env.example .env.local
```

1. Set `VITE_DATA_SOURCE=api`. Any other value keeps the demo.
2. Set `VITE_API_BASE_URL` to the trusted HTTPS API origin provided by your team, without a path or query. This host receives your Firebase ID token.
3. Fill in the Firebase Web API key, auth domain, project ID and app ID. Storage, messaging and analytics settings are optional. Restart with `pnpm dev` after changes.
4. Sign in with your own email and password. The dashboard verifies admin access before loading student records. Without configuration, the login page shows setup instructions.

**Live data.** Courses, live sessions and student status are read only here. Saving shows a message and sends nothing, because a new live session would create a real Zoom meeting. Sending an invitation emails the recipient a 24-hour link. Revoking an invitation invalidates that link. Use a test environment for testing.

## Deployment and secrets

Only commit the empty template. Vite embeds client settings in the build. Keep server keys, passwords, service account JSON and tokens out of frontend configuration. Use a trusted deployment and enforce authorization on the backend for every request.

Development forwards `/v1/` through the local Vite server. Preview and static builds use the configured HTTPS origin directly. Allow the frontend origin, Authorization and Content-Type headers, GET, POST and OPTIONS on the API, or configure a same-origin reverse proxy for `/v1/` and set the URL to that HTTPS origin before building. Serve index.html for client routes. Limit Firebase key usage to the authorized web app and required services.
