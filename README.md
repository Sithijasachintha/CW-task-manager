# TaskPulse

Personal task manager for the University of Westminster module **5COSC026W Advanced Client-Side Development**. It is a React + TypeScript single-page app built with Vite. Tasks are loaded from a JSON file, then created, edited and deleted in the browser.

The npm package name is `taskflow`. The name shown in the interface is **TaskPulse**.

## Setup

You need Node.js 22 (Node 20 or later should also work).

```bash
npm install
```

## Run, test and build

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server |
| `npm test` | Runs the Vitest suite once |
| `npm run lint` | Runs Oxlint |
| `npm run build` | Type-checks and builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally |

The Vite `base` is `/CW-task-manager/`, which is the path GitHub Pages uses for this repository. Open the dev server at:

[http://localhost:5173/CW-task-manager/](http://localhost:5173/CW-task-manager/)

`npm run preview` uses the same base path, so open the URL Vite prints (it includes `/CW-task-manager/`).

### Demo sign-in

This is a fake account written in the source. It is not a real password.

- Username: `student`
- Password: `taskpulse`

The sign-in page shows these details as well.

## Features

- Dashboard with totals and a short list of upcoming tasks
- Task list with search, status filter, priority filter and sort
- Task detail page, including edit and delete
- Create task form
- Calendar of due dates
- Statistics for status, priority and category
- Settings for the display name, restoring the original JSON file, and an explanation of the fake token
- Simulated login, protected routes, expiry handling and logout
- Loading, error and empty states
- Toasts, a confirm dialog and an error boundary
- Layout that works at about 375px and 1280px

Routes use `HashRouter`, so a task address looks like `/CW-task-manager/#/tasks/1`. That works on GitHub Pages without a server redirect.

## JSON data

Tasks are stored in [`public/data/tasks.json`](public/data/tasks.json). There are 12 records. Each record has:

| Field | Meaning |
| --- | --- |
| `id` | Number. New tasks get a new id in the browser. |
| `title` | Short name |
| `description` | What the task is |
| `priority` | `Low`, `Medium` or `High` |
| `status` | `Pending`, `In Progress` or `Completed` |
| `dueDate` | `YYYY-MM-DD` |
| `category` | For example `University` or `Personal` |

The service in `src/services/taskService.ts` loads that file with `fetch` and waits a quarter of a second so the loading state is visible. Create, update and delete call the same service, but they only pretend to talk to a server. The JSON file itself never changes.

After you edit a task, the working copy is saved in `localStorage` under `taskpulse.tasks`. Refreshing the page keeps those edits. Clearing site data, or opening the app in another browser, loads the original file again. Settings has a **Restore original tasks** button. A notice at the top of every signed-in page says the same thing.

## State management

| Data | Where it lives | Why |
| --- | --- | --- |
| Task list after it has been fetched | Zustand `useTaskStore` | More than one page reads and changes it |
| Sign-in token, username, expiry | Zustand `useAuthStore`, copied into `sessionStorage` | The router and the sidebar both need it |
| Display name | Zustand `useSettingsStore`, copied into `localStorage` | The dashboard and settings share it |
| Form fields, search text, filters, the open menu, edit mode, dialogs | `useState`, often inside a small hook | Only one component cares, so it should not go in the global store |

The JSON file is server state: it starts outside React. `useLoadTasks` fetches it once into the Zustand task store. Later edits change that client copy. TanStack Query is not used. One store is enough for this app, and it keeps the loading and error flags next to the list.

Hooks:

- `useLoadTasks` fetches when the signed-in layout mounts
- `useTaskFilters` holds the search, filter and sort controls
- `useDirtyFields` shows a field error only after the user has touched that field
- `usePageTitle` sets the browser tab title
- `useToast` shows a short confirmation message

## Authentication and token storage

Login does not call a real identity service. `src/services/authService.ts` checks the demo username and password, waits briefly, and returns a fake token shaped like `demo.student.<expiry>`. The token is not a JWT and it does not prove anything to a server.

The token, username and expiry are stored in **`sessionStorage`** (key `taskpulse.auth`).

What that means:

- Any script running on this page can read `sessionStorage`. That includes a script injected by cross-site scripting (XSS). A real session should be an `HttpOnly` cookie, which JavaScript cannot read. This project has no backend, so it cannot set that kind of cookie.
- The expiry is checked in the browser only. Someone can edit `sessionStorage` and extend it. That is not real protection.
- `sessionStorage` is cleared when the tab is closed. It is still not safe for a real secret, because the token never leaves the page's JavaScript.
- Logout removes the key and sends the user back to the sign-in page.
- The demo password is in the source code on purpose. Do not reuse it anywhere else, and do not replace it with a real password.

Protected pages redirect to `#/login` when there is no valid token.

## Forms and validation

Task form (create and edit):

1. Title is required, at least 3 characters, and at most 80.
2. Description is required and at least 10 characters.
3. Due date is required. New tasks cannot be due in the past. Editing an existing task can keep a past date.
4. Priority and status must be one of the known values.
5. Category is required and at least 3 characters.

The save button stays disabled until every rule passes. Errors are written next to the field after that field has been edited, and they are linked with `aria-describedby`.

Sign-in:

1. Username is required.
2. Username cannot contain spaces.
3. Username must be at least 3 characters.
4. Password is required and at least 6 characters.

Settings checks the display name: required, 2 to 40 characters, and it must include a letter.

## Tests

Tests use **Vitest**, **jsdom** and **React Testing Library**.

- Config: [`vitest.config.ts`](vitest.config.ts)
- Setup file: [`src/test/setup.ts`](src/test/setup.ts) (loads `@testing-library/jest-dom` and unmounts rendered components after each test)
- Run them with `npm test`

The suite covers:

- `StatCard` rendering
- `TaskList` with tasks and with an empty list
- Login validation and the disabled submit button
- Protected routes for a missing token, an expired token and a valid token
- `fetchTasks` success, a failed response, and badly shaped JSON
- Task form rules for a short title and a past due date
- Search, status filter and priority sort

## Project structure

```text
public/data/tasks.json     Sample tasks
src/components/            Reusable interface pieces
src/pages/                 One file per route
src/services/              fetch and the simulated login
src/store/                 Zustand stores
src/hooks/                 Shared hooks
src/utils/                 Validation, dates and filtering
src/types/                 Task and auth types
```

Reusable pieces used in more than one place include `StatCard`, `TaskList`, `StatusBadge`, `PageHeader`, `EmptyState`, `LoadingState`, `ErrorState`, `FieldError`, `TaskForm` and `ConfirmDialog`.

## Deployment

The production base path is set in `vite.config.ts`:

```ts
base: "/CW-task-manager/"
```

Two GitHub Actions workflows are included:

- `.github/workflows/ci.yml` runs lint, tests and the build on pull requests and on `main`
- `.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages when `main` is updated

### Turn on GitHub Pages

1. Push this project to `https://github.com/Sithijasachintha/CW-task-manager`.
2. Open the repository **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Merge to `main` (or run the "Deploy to GitHub Pages" workflow from the Actions tab).
5. Wait until the workflow succeeds. The site should be at:

   `https://sithijasachintha.github.io/CW-task-manager/`

6. Open a route such as `https://sithijasachintha.github.io/CW-task-manager/#/login` and sign in.
7. Copy the live URL into this README and into `submission.txt`.
8. Put the full hash from `git rev-parse HEAD` into `submission.txt` as well.

If Pages was already set to deploy from a branch, change it to **GitHub Actions**. The deploy workflow will not publish the site until that setting is saved.

## Screenshots

Add your own screenshots before you submit. Do not leave this list as the only evidence. Suggested shots:

- Dashboard at about 1280px wide
- Dashboard or the task list at about 375px wide
- Task list with a search or filter applied
- Create form with validation errors, and the same form when it is valid
- Delete confirmation
- Calendar, statistics, settings and the sign-in page
- The not-found page
- Terminal output of `npm test`

You can keep the image files in `docs/screenshots/` and embed them here, for example:

```markdown
![Dashboard on a laptop](docs/screenshots/dashboard-1280.png)
```

## Deployed URL

Replace this line with the live Pages URL after the workflow has succeeded:

**Deployed URL:** `https://sithijasachintha.github.io/CW-task-manager/` (not live until GitHub Pages is enabled)

## Reflection (replace this section before you submit)

**Write this in your own words. Do not submit this placeholder.** The coursework asks for 250–400 words. You can use the same text in the evidence PDF.

Cover:

- What you built and why you chose a personal task manager
- A technical problem you hit and how you dealt with it
- What you learned about React, TypeScript, state or testing
- What you would improve with more time
- Which AI tools you used and how they contributed
- Why the token is in `sessionStorage`, and the XSS risk that creates

## AI use declaration (replace this section before you submit)

**The module requires this declaration. Undeclared AI use is treated as academic misconduct. Do not submit this placeholder.**

Delete this guidance and write your own statement. Include:

- Which tools you used (for example Cursor, ChatGPT, GitHub Copilot or Claude)
- What you used each tool for
- Roughly how much of the submitted code was influenced by those tools
- A sentence confirming that you have read the code, can explain it, and take responsibility for it

You must be able to explain and defend every part of the app in a viva, including code an assistant helped you write.
