# Part B — Cypress End-to-End Testing

**Author:** Eman Fatima Nisar — SP23-BSE-053 — BSE, 8th Semester
**Course:** Automated Software Testing (CSE482)
**Site under test:** https://www.saucedemo.com (login: `standard_user` / `secret_sauce`)

## Setup

```bash
# 1. Install Node.js 18+ (https://nodejs.org), then install Cypress:
npm install

# 2. Open the interactive Test Runner (pick Chrome/Electron, click a spec):
npx cypress open

# 3. Or run everything headlessly in the terminal:
npx cypress run

# Run a single spec:
npx cypress run --spec "cypress/e2e/login.cy.js"
```

## Folder structure

```
partB-cypress/
├── package.json
├── cypress.config.js          # baseUrl = https://www.saucedemo.com
├── README.md
└── cypress/
    ├── e2e/
    │   ├── login.cy.js         # Task 1: 3 login tests
    │   ├── navigation.cy.js    # Task 1: 2 navigation tests
    │   ├── form.cy.js          # Task 1: checkout form test
    │   └── task2_advanced.cy.js# Task 2: assertions, alias, negative, custom cmd, beforeEach
    └── support/
        ├── commands.js         # custom cy.login() command
        └── e2e.js              # loads commands before every spec
```

## Task 1 — UI Test Suite (6 tests)

Every test uses `cy.visit()`, `cy.get()` and `cy.should()` at minimum.

| # | Test | File |
|---|------|------|
| 1 | Login with valid credentials → lands on inventory page | `login.cy.js` |
| 2 | Login with wrong password → error message appears | `login.cy.js` |
| 3 | Login with empty fields → validation message shown | `login.cy.js` |
| 4 | Click cart link → correct page opens, URL matches | `navigation.cy.js` |
| 5 | Visit 2 pages in sequence → each heading correct | `navigation.cy.js` |
| 6 | Fill & submit the checkout form → confirmation message | `form.cy.js` |

## Task 2 — Assertions, Aliases & Custom Commands

| Exercise | Where |
|----------|-------|
| 3 assertion types: `be.visible`, `have.text`, `have.attr` | `task2_advanced.cy.js` (Assertion 1–3) |
| Negative assertion: `not.exist` | `task2_advanced.cy.js` (cart badge before adding) |
| Alias: `.as('cartLink')` then `cy.get('@cartLink')` | `task2_advanced.cy.js` (Alias test) |
| Custom command: `cy.login(user, pass)` | `cypress/support/commands.js` |
| `beforeEach()` hook running `cy.visit` (via `cy.login`) | `task2_advanced.cy.js`, `navigation.cy.js` |

## Task 2 — reflection (required paragraph)

The hardest part was reliable element selection and timing. On the first attempt a
few tests failed intermittently because assertions ran before the next page had
finished loading, and because I was matching elements by CSS classes that were not
unique. I solved it by switching to SauceDemo's stable selectors — IDs such as
`#user-name` and `data-test` attributes such as `[data-test="error"]` — and by
asserting on `cy.url()` first so each test waited for navigation before checking
the heading. I also moved the repeated login into a custom `cy.login()` command and
a `beforeEach()` hook, which removed duplication and made the remaining failures far
easier to read. This taught me that good E2E tests depend as much on choosing
durable selectors and letting Cypress retry assertions as they do on the test logic
itself.

## What to submit

1. This GitHub repository with the Cypress project (Task 1 + Task 2 specs + `commands.js`).
2. This README (run instructions + Task 2 explanation + the reflection paragraph).
3. At least one screenshot of tests passing in the terminal (`npx cypress run`) or the Cypress Test Runner.

## Note

SauceDemo selectors used here are the site's stable, documented ones. If you test a
different site, update the selectors in each spec and the `cy.login` command to match
that site's HTML.
