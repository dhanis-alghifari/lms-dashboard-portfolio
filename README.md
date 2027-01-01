# LMS Admin Dashboard

A React and TypeScript dashboard for teams running cohort-based courses. Administrators can invite students, follow up on pending invitations and find enrolled learners by name or cohort.

## Run the demo

Use Node.js 24 and [pnpm](https://pnpm.io/installation). The project includes its lockfile and sample data.

```sh
git clone https://github.com/dhanis-alghifari/lms-dashboard-portfolio.git
cd lms-dashboard-portfolio
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite and select **Open demo** with the prefilled sample credentials. No account, environment file or API keys are required.

1. Search for **Ari Lee**, then clear the search and filter by **Cohort 1**.
2. Choose **Invite Student**, enter `new@example.com`, select Cohort 1 and write a message.
3. Check the new row under **Pending**, then open its row menu and choose **Delete Invitation**.
4. Under **Enrolled**, open a row menu, choose **Update Status** and save. Reopen the dialog to see the saved status.
5. Refresh the page to reset the sample data.

The demo runs in the browser with 64 fictional students and 12 pending invitations. Changes stay in memory, never reach a server and never send email. The sign-in screen simulates a session for UI review. The profile action is unfinished, and other dashboard routes are placeholders.

## Product preview · Figma

![Student attendance calendar, course sections and video lessons, then a live session appearing in the cohort schedule](media/learning-flow.gif)

The walkthrough uses original Figma screens with simulated clicks and form entries. These three workflows are planned for the dashboard.

| Admin task | What to look for |
| --- | --- |
| Spot missed sessions | The student calendar distinguishes attended and missed dates across a month. |
| Review course content | Open *English Learning Videos* → *Clear Pronunciation* to check five video lessons, their order and duration. |
| Confirm a live class | Schedule *CSS Demo #4* for Cohort 2, then open August 3 in the calendar to check the 7–9 PM time slot and meeting link. |

## Implemented in the React app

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
