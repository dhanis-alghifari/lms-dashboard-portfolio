# LMS Dashboard

A cohort administrator uses this dashboard to invite students and track enrollment. The product design also shows how administrators organize course material and schedule live teaching sessions.

![Design walkthrough showing a course title, a video lesson, a live session and its calendar entry](media/learning-flow.svg)

**Design preview · illustrative content.** The sequence follows screens in the LMS Figma design. An administrator creates a course with a title and mentor, reviews its video material, sets a live session’s start and end times, and checks the cohort schedule. The animation uses fictional lesson and session details.

## Implementation progress

| Area | Current progress |
| --- | --- |
| Student management | Implemented in the development project. Enrolled and Pending views, search, cohort filtering, pagination and invitations with success feedback. |
| Authentication | Firebase sign-in and protected dashboard routes implemented. |
| Course creation, learning material and scheduling | Shown in the design preview. Implementation is pending. |

## Code sample

The Students table uses [a pagination helper](src/components/pagination/getPaginationItems.ts) to determine which page numbers to show. This public repository contains selected source and the design walkthrough. The runnable application is still in development.

**Stack** · React, TypeScript, Vite, Tailwind CSS, Radix UI, TanStack Query, React Hook Form and Zod.
