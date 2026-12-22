# IRCTC Accessibility Audit and Train Search Project

This repository has two parts:

1. An accessibility audit of the IRCTC train search page.
2. A small train search project that uses sample data.

## Project structure

```
client/   Web page (HTML, CSS, JavaScript)
server/   Node.js server and search logic
tests/    Reserved for tests (none added yet)
docs/     Audit report and screenshots
README.md
```

## Boundaries

- `client` takes the user's input and shows the result. It talks to the server only through `/api/trains`.
- `server` finds matching trains. `server.js` handles requests and `search.js` holds the sample data and search function.
- `docs` holds the accessibility audit and its screenshots.

## Local setup

1. Install Node.js (LTS) from https://nodejs.org
2. Open this folder in a terminal.
3. Run:

```
node server/server.js
```

4. Open http://localhost:3000 in a browser.
5. Press Ctrl + C in the terminal to stop the server.

## First vertical slice

Train search, from the screen to the server:

1. The user selects From, To and a date, then clicks Search.
2. The page sends a request to `/api/trains`.
3. `server.js` calls `searchTrains` in `search.js`.
4. The matching train is sent back and shown on the page.

Stations: Ratnagiri, Panvel, Pune, Satara. Train data is sample data, not real timings.

## Accessibility audit

See [docs/audit-report.md](docs/audit-report.md). It lists 7 issues found on the IRCTC train search page using Lighthouse and a keyboard-only test.