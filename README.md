# Asana Playwright Test Suite

A data-driven end-to-end test suite for the Asana demo app, built with Playwright and TypeScript.

## Overview

This project demonstrates **data-driven testing** — all 6 test scenarios are defined in a single JSON file (`data/testData.json`). The test code reads this file and dynamically generates one test per entry, eliminating code duplication and making it trivial to add new test cases.

### Test scenarios covered

| # | Project | Task | Column | Tags |
|---|---------|------|--------|------|
| TC1 | Web Application | Implement user authentication | To Do | Feature, High Priority |
| TC2 | Web Application | Fix navigation bug | To Do | Bug |
| TC3 | Web Application | Design system updates | In Progress | Design |
| TC4 | Mobile Application | Push notification system | To Do | Feature |
| TC5 | Mobile Application | Offline mode | In Progress | Feature, High Priority |
| TC6 | Mobile Application | App icon design | Done | Design |

## Project structure

```
asana-playwright-tests/
├── tests/
│   └── asana.spec.ts        ← Data-driven test file (the main test)
├── pages/
│   ├── LoginPage.ts         ← Page Object for login flow
│   └── ProjectPage.ts       ← Page Object for project board interactions
├── data/
│   └── testData.json        ← All 6 test scenarios (add new ones here)
├── global-setup.ts          ← Logs in once, saves session to auth.json
├── playwright.config.ts     ← Playwright configuration
├── .env.example             ← Template for credentials
└── README.md
```

## Setup instructions

### 1. Clone the repository
```bash
git clone <repo-url>
cd asana-playwright-tests
```

### 2. Install dependencies
```bash
npm install
```

### 3. Install Playwright browsers
```bash
npx playwright install chromium
```

### 4. Configure credentials
```bash
cp .env.example .env
```
Open `.env` and fill in your Asana credentials:
```
ASANA_EMAIL=your-email@example.com
ASANA_PASSWORD=your-password
```

## Running the tests

```bash
# Run all tests (browser visible)
npm test

# Run with browser window shown explicitly
npm run test:headed

# View the HTML test report after running
npm run test:report
```

## Design decisions

**Data-driven approach:** Test data is completely separated from test logic in `data/testData.json`. Adding a new test case requires no code changes — just a new JSON entry.

**Page Object Model:** `LoginPage.ts` and `ProjectPage.ts` encapsulate all browser interactions. Tests stay clean and readable; implementation details are isolated.

**Single login via global setup:** `global-setup.ts` logs in once before all tests and saves the session to `auth.json`. All 6 tests reuse this session, making the suite faster and avoiding repeated authentication.

**TypeScript throughout:** Full type safety with an explicit `TestScenario` interface ensures the JSON structure is validated at compile time.
