# Playwright API Automation

## Project Overview

This project demonstrates API test automation using **Playwright** and **JavaScript**. It covers common HTTP methods, response validation, and negative testing using the JSONPlaceholder public REST API.

## Tools & Technologies

- Playwright
- JavaScript
- Node.js
- REST API
- JSONPlaceholder

## API Test Scenarios

The project includes 7 automated API tests:

| Test Scenario | HTTP Method |
|---|---|
| Retrieve all users | GET |
| Retrieve a single user | GET |
| Create a new user | POST |
| Update an existing user | PUT |
| Update selected user fields | PATCH |
| Delete a user | DELETE |
| Verify a non-existent user returns 404 | GET |

## Project Structure

```text
Playwright API Automation/
├── config/
├── tests/
│   └── api/
│       ├── api-get-users.spec.js
│       ├── api-get-single-user.spec.js
│       ├── api-create-user.spec.js
│       ├── api-update-user.spec.js
│       ├── api-patch-user.spec.js
│       ├── api-delete-user.spec.js
│       └── api-negative-test.spec.js
├── utils/
│   └── api-helper.js
├── test-data/
├── .github/
│   └── workflows/
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## Reusable API Helpers

Reusable functions are maintained in `utils/api-helper.js` to reduce code duplication and make API requests easier to maintain.

## Running the Tests

Run all API tests:

```bash
npx playwright test
```

Run a specific test:

```bash
npx playwright test tests/api/api-get-users.spec.js
```

View the HTML test report:

```bash
npx playwright show-report
```

## Test Results

All **7 API tests passed** in the latest local test run.

## API Reference

[JSONPlaceholder](https://jsonplaceholder.typicode.com/)

**Note:** JSONPlaceholder is a simulated REST API. POST, PUT, PATCH, and DELETE requests demonstrate expected API responses but do not permanently modify the hosted data.