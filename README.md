# LMS Admin Dashboard

A React and TypeScript dashboard for teams running cohort-based courses. Administrators can invite students, follow up on pending invitations and find enrolled learners by name or cohort.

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
- **Session handling.** Firebase Authentication protects dashboard routes. An expired session clears cached queries and returns the user to sign-in.

### Code sample

The [pagination helper](src/components/pagination/getPaginationItems.ts) calculates which page numbers and ellipses to display independently of React. For page 6 of 12, it returns `… 4 5 6 7 8 …` so the current page stays centered.

This public portfolio contains the design walkthrough and a selected TypeScript sample. The full application is in development.
