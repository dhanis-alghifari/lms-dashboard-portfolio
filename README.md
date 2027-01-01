# LMS Admin Dashboard

Education teams running several cohorts need to know who has enrolled and who still needs a follow-up. This React and TypeScript dashboard lets admins find students by cohort, update their status and track outstanding invitations.

**In development** · [Try the student management demo](#run-the-demo) · [Explore the code](#explore-the-code)

## Design preview · Attendance, course content and live classes

This 33-second Figma walkthrough shows three **planned workflows** with simulated interactions. The current React demo covers student management.

![An admin spots missed sessions, reviews five video lessons and checks a scheduled class in the cohort calendar.](media/learning-flow.gif)

| Time | What does the admin need to know? | What the design shows |
| --- | --- | --- |
| 0:00 | Who might need a follow-up? | Check a student's monthly attendance calendar for missed sessions. |
| 0:04 | What will Cohort 1 study? | Create *English Learning Videos*, open *Clear Pronunciation* and review the order and duration of five lessons. |
| 0:18 | When and where does Cohort 2 meet? | Schedule *CSS Demo #4*, then open August 3 on the calendar to confirm the 7–9 PM slot and find **Join Meeting**. |

## Run the demo

Try the enrollment workflow with 64 fictional students and 12 pending invitations. No account, environment file or API keys are required. Changes stay in memory and no emails are sent.

Use Node.js 24 and [pnpm](https://pnpm.io/installation). The project includes its lockfile and sample data.

```sh
git clone https://github.com/dhanis-alghifari/lms-dashboard-portfolio.git
cd lms-dashboard-portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite and select **Open demo** with the prefilled sample credentials.

1. Search for **Ari Lee**, then clear the search and filter by **Cohort 1**.
2. Choose **Invite Student**, enter `maya@example.com`, select Cohort 1 and write a message.
3. Find `maya@example.com` under **Pending**, then open its row menu and choose **Delete Invitation**.
4. Under **Enrolled**, open a row menu, choose **Update Status** and save. Reopen the dialog to see the saved status.
5. Refresh the page to reset the sample data.

The sign-in screen simulates a session. Student profiles and other dashboard routes are still under development.

## Frontend decisions

- **Reusable tables.** Enrolled students and pending invitations have different columns. A shared [Table](src/components/Table.tsx) uses typed column definitions for headers and loading placeholders while each view renders its own rows.
- **Student search and filtering.** The URL stores the active tab, search, cohort, page and page size. A 400 ms debounce delays requests while the admin types. If a filtered result has fewer pages, the table returns to the last valid page.
- **Invitations.** React Hook Form and Zod validate the form. After a successful invitation, TanStack Query invalidates the pending list and the dashboard switches to Pending with a confirmation.
- **Local session.** A tab-scoped flag keeps the demo open across reloads. Signing out clears the query cache and returns to the login page.

## Explore the code

| Area | Entry point |
| --- | --- |
| Routes and dashboard shell | [App.tsx](src/App.tsx) and [layouts](src/layouts) |
| Student list and filters | [StudentsPage](src/pages/Students/StudentsPage.tsx) and [URL state](src/pages/Students/hooks/useStudentsFilters.ts) |
| Queries and response validation | [TanStack Query hooks](src/pages/Students/hooks/useStudents.ts) and [Zod schemas](src/pages/Students/schema/studentsApi.schema.ts) |
| Local data and invitations | [In-memory service](src/services/api.ts) |
| Shared UI | [Table](src/components/Table.tsx), [Dialog](src/components/Dialog.tsx) and [pagination](src/components/pagination) |

Run `pnpm lint` and `pnpm build` to check the source. Use `pnpm preview` to inspect the production build locally.
