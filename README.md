# Automation Testing Framework

This is a comprehensive automation testing framework built using Playwright for end-to-end testing of web applications. The framework is designed to be modular, scalable, and maintainable, supporting multiple environments, user roles, and test scenarios.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Running Tests](#running-tests)
- [Writing Tests](#writing-tests)
- [Fixtures](#fixtures)
- [Page Objects](#page-objects)
- [Utilities](#utilities)
- [Reporting](#reporting)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## Features

- **Playwright Integration**: Leverages Playwright for cross-browser testing (Chrome, Firefox, Safari, Edge)
- **Environment Management**: Supports multiple environments (dev, staging, prod) with environment-specific configurations
- **Role-Based Testing**: Built-in fixtures for different user roles
- **Page Object Model**: Organized page objects for better maintainability
- **Configuration Management**: Centralized configuration using environment variables
- **Parallel Execution**: Tests run in parallel for faster execution
- **Rich Reporting**: HTML reports with screenshots, videos, and traces on failure
- **TypeScript Support**: Full TypeScript support for better development experience

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Git (for cloning the repository)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd automation-framework
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Configuration

### Environment Variables

The framework uses environment variables for configuration. Create the following files in the `env/` directory:

1. `.env.base` - Base configuration shared across all environments
2. `.env.dev` - Development environment configuration
3. `.env.staging` - Staging environment configuration
4. `.env.prod` - Production environment configuration

Example `.env.base`:
```
APP_NAME=Your App Name
BASE_URL=https://your-app.com
```

Example `.env.dev`:
```
USER_EMAIL=test@example.com
USER_PASSWORD=testpassword
```

### Playwright Configuration

The main configuration is in `playwright.config.ts`. Key settings include:
- Test directory: `./tests`
- Parallel execution: Enabled
- Retries: 2 on CI, 2 locally
- Reporter: HTML
- Base URL: Loaded from config
- Screenshots: On failure
- Videos: Retained on failure
- Traces: On first retry

## Project Structure

```
├── config/                 # Configuration files
│   ├── app.config.ts      # Main application config
│   ├── env.config.ts      # Environment configuration
│   └── env.loader.ts      # Environment loader
├── env/                   # Environment files
│   ├── .env.base         # Base environment variables
│   └── .env.*            # Environment-specific variables
├── fixtures/              # Test fixtures
│   ├── authFixture.ts    # Authentication fixtures
│   └── roleFixture.ts    # Role-based fixtures
├── pages/                 # Page object models
│   ├── homePage.ts       # Home page object
│   ├── login.ts          # Login page object
│   ├── logout.ts         # Logout page object
│   └── ...               # Other page objects
├── tests/                 # Test specifications
│   ├── example.spec.ts   # Example test
│   ├── login.spec.ts     # Login tests
│   └── ...               # Other test files
├── utils/                 # Utility functions
│   ├── auth.ts           # Authentication utilities
│   ├── navigation.ts     # Navigation utilities
│   └── routes.ts         # Route definitions
├── playwright.config.ts   # Playwright configuration
├── package.json          # Dependencies and scripts
└── user.json             # User session storage
```

## Running Tests

### Basic Test Execution

Run all tests:
```bash
npx playwright test
```

Run specific test file:
```bash
npx playwright test tests/login.spec.ts
```

Run tests in headed mode (visible browser):
```bash
npx playwright test --headed
```

### Environment-Specific Execution

Set the test environment:
```bash
$env:TEST_ENV="dev"; npx playwright test loginUsingConfig.spec.ts --headed
```
### Environment & User-Specific Execution

Change the "const creds = getCredentials('user');" to "user/admin" and run the test with below:
$env:TEST_ENV="dev"; npx playwright test loginUsingConfig.spec.ts --headed


### Parallel and Sequential Execution

Tests run in parallel by default. To run sequentially:
```bash
npx playwright test --workers=1
```

### Generating Reports

After test execution, view the HTML report:
```bash
npx playwright show-report
```

## Writing Tests

### Basic Test Structure

```typescript
import { test } from '@playwright/test';
import { getRoute } from '../utils/navigation';
import { getCredentials } from '../utils/auth';

test('login as user', async ({ page }) => {
  const creds = getCredentials('user');

  await page.goto(getRoute('login'));

  await page.fill('input[data-qa="login-email"]', creds.email);
  await page.fill('input[data-qa="login-password"]', creds.password);

  await page.click('button[data-qa="login-button"]');

  // Assertions
  await expect(page).toHaveURL(getRoute('home'));
});
```

### Using Fixtures

```typescript
import { test } from '@playwright/test';
import { authFixture } from '../fixtures/authFixture';

test.use(authFixture);

test('authenticated test', async ({ page, authenticatedPage }) => {
  // Use authenticatedPage for tests requiring login
  await authenticatedPage.goto(getRoute('profile'));
});
```

## Fixtures

### Authentication Fixture

Provides pre-authenticated pages for different user roles.

```typescript
import { authFixture } from '../fixtures/authFixture';

test.use(authFixture);

test('test with authenticated user', async ({ authenticatedPage }) => {
  // authenticatedPage is already logged in
});
```

### Role-Based Fixture

Supports different user roles with specific permissions.

```typescript
import { roleFixture } from '../fixtures/roleFixture';

test.use(roleFixture);

test('admin test', async ({ page, rolePage }) => {
  // rolePage has admin privileges
});
```

## Page Objects

Page objects encapsulate page-specific logic and selectors.

Example `login.ts`:
```typescript
export class LoginPage {
  constructor(private page: Page) {}

  async login(email: string, password: string) {
    await this.page.fill('input[data-qa="login-email"]', email);
    await this.page.fill('input[data-qa="login-password"]', password);
    await this.page.click('button[data-qa="login-button"]');
  }
}
```

## Utilities

### Authentication Utils

`utils/auth.ts` - Handles credential management and authentication logic.

### Navigation Utils

`utils/navigation.ts` - Provides route helpers and navigation functions.

### Routes

`utils/routes.ts` - Defines application routes and URLs.

## Reporting

The framework generates comprehensive HTML reports including:
- Test results summary
- Screenshots on failure
- Video recordings on failure
- Trace files for debugging

Access reports at `playwright-report/index.html` after test execution.

## Best Practices

1. **Use Page Objects**: Keep tests clean by using page objects for interactions
2. **Leverage Fixtures**: Use fixtures for common setup and teardown
3. **Environment Variables**: Never hardcode sensitive data
4. **Descriptive Test Names**: Write clear, descriptive test names
5. **Parallel Execution**: Design tests to run in parallel
6. **Data-Driven Tests**: Use test data from external sources
7. **Assertions**: Use appropriate assertions for validation
8. **Cleanup**: Ensure proper cleanup in afterEach/afterAll hooks

## Troubleshooting

### Common Issues

1. **Browser Installation**: If browsers fail to launch, run `npx playwright install`
2. **Environment Variables**: Ensure `.env` files are properly configured
3. **Port Conflicts**: Check if the application port is available
4. **Timeout Issues**: Increase timeout values in `playwright.config.ts`
5. **Selector Issues**: Use data-qa attributes or stable selectors

### Debug Mode

Run tests in debug mode:
```bash
npx playwright test --debug
```

### Trace Analysis

View traces for failed tests:
```bash
npx playwright show-trace test-results/*/trace.zip
```

## Contributing

1. Follow the established project structure
2. Write tests for new features
3. Update documentation as needed
4. Ensure all tests pass before submitting

## License

This project is licensed under the MIT License.