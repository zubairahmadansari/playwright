# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies
npm ci

# Install Playwright browsers (required after first install or CI)
npx playwright install --with-deps

# Run all tests
npx playwright test

# Run a single spec file
npx playwright test tests/login.spec.ts

# Run a single test by title (partial match)
npx playwright test --grep "TC_2"

# Run tests in headed mode (see the browser)
npx playwright test --headed

# Open the HTML report after a run
npx playwright show-report

# Launch Playwright UI mode (interactive test runner)
npx playwright test --ui
```

## Architecture

The project tests [automationexercise.com](https://automationexercise.com) using the **Page Object Model (POM)** pattern. There is no application source code — only test infrastructure and test specs.

### Layer overview

```
fixtures/index.ts       ← custom test fixture wiring all page objects to { page }
pages/*.ts              ← one class per page; locators + actions, no assertions
tests/*.spec.ts         ← specs import from fixtures/index, not from @playwright/test directly
testdata/users.ts       ← all credentials and form data; generateNewUser() creates unique emails
playwright.config.ts    ← baseURL, single Chromium project, retries=1, trace/screenshot/video on failure
```

### Key design decisions

**Fixtures over direct page-object construction.** Tests destructure fixtures (`{ loginPage, homePage, checkoutPage }`) rather than constructing POM classes with `new`. `fixtures/index.ts` auto-navigates some fixtures on setup (e.g. `loginPage` calls `goto()` automatically; `checkoutPage` does not — the test drives navigation).

**All test data centralised in `testdata/users.ts`.** `validUser` holds the one real registered account. `generateNewUser()` stamps a timestamp into the email to avoid collisions across registration tests. `testCard` provides the payment card data.

**Imports always go through the fixture barrel.** Tests import `{ test, expect }` from `../fixtures/index`, never directly from `@playwright/test`. This keeps the extended fixture types available everywhere.

**Locators are lazy functions.** Every locator in a page class is defined as a getter function (`loginEmail = () => this.page.locator(...)`) so they re-evaluate at call time rather than at construction time.

### Fixture auto-navigation

| Fixture | Auto-navigates? |
|---|---|
| `loginPage` | Yes — calls `goto()` to `/login` |
| `contactPage` | Yes — calls `goto()` to `/contact_us` |
| `productsPage` | Yes — calls `goto()` to `/products` |
| `registerPage` | No — test navigates via `loginPage.signup()` first |
| `homePage` | No |
| `cartPage` | No |
| `checkoutPage` | No |

### CI

GitHub Actions (`.github/workflows/playwright.yml`) runs `npx playwright test` on push/PR to `main`/`master`. The HTML report is uploaded as an artifact and retained for 30 days.
