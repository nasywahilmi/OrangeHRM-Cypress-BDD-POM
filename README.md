# Cypress UI Automation (BDD + POM)

This project implements OrangeHRM UI automation using Cypress, the Cucumber preprocessor, and the Page Object Model.

## Structure

- `cypress/e2e/*.feature` - BDD scenarios reused from Project 1 and extended with logout coverage
- `cypress/e2e/step_definitions/` - step definitions for Cucumber scenarios
- `cypress/pages/` - page objects for reusable UI actions
- `cypress.config.js` - Cypress and Cucumber configuration

## Features Covered

- Login
- My Info profile management
- Logout

## Prerequisites

- Node.js installed
- Internet access to the OrangeHRM demo site

## Install Dependencies

```bash
npm install
```

## Run Tests

Run all features:

```bash
npm test
```

Run Cypress in interactive mode:

```bash
npm run cypress:open
```

Run a full final pass across all feature files and generate the final report with Mochawesome:

```bash
npm run cypress:run:all:report
```

This command runs every `.feature` file matched by `cypress/e2e/**/*.feature` and writes a single final Mochawesome report to `cypress/reports/html/final-report.html`.

## Notes

- The project is organized to keep features, steps, and page objects separate for maintainability.
- Cypress will generate screenshots automatically when tests fail or when configured to do so in run mode.