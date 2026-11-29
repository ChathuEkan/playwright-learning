# Playwright TypeScript UI Automation Framework

## Overview

This repository contains a hands-on UI test automation framework built using **Playwright and TypeScript**.

The project demonstrates a structured approach to test automation, focusing on maintainability, reusability, separation of concerns, environment configuration, and CI integration.

The framework uses the Page Object Model (POM) and reusable components to organize UI interactions and test logic.

## Technology Stack

- **Programming language:** TypeScript
- **Automation tool:** Playwright
- **Test runner:** Playwright Test
- **Runtime:** Node.js
- **Design pattern:** Page Object Model (POM)
- **Test data management:** Separate test data modules
- **Configuration management:** dotenv and environment variables
- **Reporting:** Playwright HTML Reporter
- **CI/CD:** GitHub Actions

## Project Architecture

```text
playwright-learning/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── components/
│   ├── ButtonComponent.ts
│   └── NavigationComponent.ts
│
├── e2e/
│   ├── example.spec.ts
│   └── login.spec.ts
│
├── fixtures/
│   └── fixtures.ts
│
├── pages/
│   ├── BasePage.ts
│   ├── DashboardPageObjects.ts
│   └── loginPageObjects.ts
│
├── testData/
│   └── loginData.ts
│
├── tests/
│   └── example.spec.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## Architecture and Design

### 1. Page Object Model (POM)

The framework follows the Page Object Model design pattern.

Each application page has a dedicated Page Object class responsible for managing its UI interactions and page-specific behaviour.

Benefits:
- Separates test logic from UI implementation.
- Improves maintainability.
- Reduces duplicated locator and interaction code.
- Allows UI changes to be handled centrally.

### 2. Base Page

`BasePage.ts` provides shared functionality for page objects.

It uses class inheritance to allow individual Page Objects to reuse common functionality.

The base page also initializes shared components such as the navigation component.

### 3. Reusable Components

The `components` directory contains reusable UI component abstractions.

Examples:
- `ButtonComponent.ts` – encapsulates common button interactions and assertions.
- `NavigationComponent.ts` – provides reusable navigation operations.

This approach promotes component-level reusability across Page Objects.

### 4. Custom Fixtures

`fixtures/fixtures.ts` extends Playwright's built-in test fixtures.

It provides initialized Page Object instances to test cases, avoiding repeated object creation within individual tests.

### 5. Test Data Management

Test data is maintained separately from test implementation.

Example: `testData/loginData.ts`

This allows test cases to reuse centrally maintained data and reduces duplication.

### 6. Environment Configuration

The framework supports environment selection through environment variables.

Supported environments:
- QA
- Staging

The configuration uses:
- `dotenv` to load local environment variables.
- `process.env` to access configuration values.
- Environment validation to prevent unsupported environment selections.

Local configuration is maintained in `.env`, which is excluded from Git.

### 7. Playwright Configuration

`playwright.config.ts` centralizes test execution settings, including:

- Test directory.
- Browser projects (Chromium, Firefox and WebKit).
- Base URL.
- Parallel execution.
- CI-specific retries and worker settings.
- HTML reporting.
- Trace collection on first retry.

### 8. CI/CD Integration

A GitHub Actions workflow is configured in:

`.github/workflows/playwright.yml`

The workflow is designed to:
1. Trigger on code pushes and pull requests.
2. Check out the repository.
3. Set up Node.js.
4. Install project dependencies.
5. Install Playwright browsers and system dependencies.
6. Execute the Playwright test suite.
7. Upload the HTML report as a workflow artifact.

The workflow has been authored but still requires execution and validation on GitHub Actions.

## Current Test Coverage

The current practice suite includes:

- Successful login.
- Invalid password validation.
- Login button enabled-state verification.
- Dashboard visibility after successful login.

The tests use the Practice Test Automation website as the sample application.

## Getting Started

### Prerequisites

- Node.js 20
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd playwright-learning
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

### Environment Configuration

Create a `.env` file in the project root:

```env
TEST_ENV=staging
QA_BASE_URL=https://your-qa-url.example
STAGING_BASE_URL=https://practicetestautomation.com/
```

Use the appropriate application URLs for your environments.

Do not commit `.env` files or credentials to the repository.

### Execute Tests

Run the complete test suite:

```bash
npx playwright test
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
```

View the HTML report:

```bash
npx playwright show-report
```

## Design Principles

The framework is developed around the following principles:

- Separation of concerns.
- Reusability and maintainability.
- Centralized test configuration.
- Reusable Page Objects and UI components.
- Separation of test data from test logic.
- Environment-independent test execution.
- CI integration and test reporting.

## Project Status

This is an evolving hands-on automation project.

The current implementation focuses on establishing a maintainable Playwright framework foundation. Further enhancements will include additional test coverage, framework validation through CI execution, and improvements to test reporting and automation practices.


