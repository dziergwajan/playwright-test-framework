# Playwright Test Framework

An end-to-end testing framework built with [Playwright](https://playwright.dev/) and TypeScript, targeting the [Practice Software Testing — Toolshop](https://practicesoftwaretesting.com/) web application.

---

## Architecture & Design

The framework follows industry-standard patterns to maximize maintainability and scalability:

1. **Page Object Model (POM)** (`/pages`): Web elements and interactions are encapsulated into individual classes (`HomePage`, `LoginPage`, `ProductDetailPage`, `CheckoutPage`). Shared UI components like the navigation bar have their own class (`NavigationBar`). This separates element definitions from test logic, making pages reusable and maintainable.
2. **Page Manager** (`/pages/PageManager.ts`): Coordinates access to all page objects and shared components through a single entry point, eliminating the need to instantiate pages individually in each test.
3. **Service Object Model (SOM)** (`/services`): Reusable backend wrappers encapsulating Playwright's native `APIRequestContext`. Services handle authentication and data seeding (acting as API Page Objects), coordinated by an `ApiManager`.
4. **Custom Fixtures** (`/fixtures/baseTest.ts`): Built on Playwright's `test.extend`, custom fixtures inject the `PageManager` (`app`), the `ApiManager` (`api`), and default test data (`defaultUser`) into every test automatically. An `authenticatedPage` fixture provides a pre-authenticated browser session via API login, eliminating the need for UI login in hybrid and integration tests.
5. **Data Management** (`/types` & `.env`): Test data (e.g., user credentials) is strictly typed via TypeScript interfaces and managed via environment variables (`.env`) to ensure security and scalability. Credentials are never hardcoded in the test code.

---

## Application Under Test

This framework targets the **[Practice Software Testing — Toolshop v5.0](https://practicesoftwaretesting.com/)**, a modern e-commerce application that provides:

- User authentication (login, registration)
- Product browsing with search, filters, and sorting
- Shopping cart and multi-step checkout flow
- REST API with [Swagger documentation](https://api.practicesoftwaretesting.com/api/documentation)
- `data-test` attributes on all interactive elements for resilient locators

---

## Test Scenarios

| Test Suite | Scenario | Description |
|---|---|---|
| `e2e/purchase-happy-path.spec.ts` | Login → Browse → Add to Cart → Checkout | Complete e-commerce purchase flow from login to order confirmation |
| `hybrid/fast-checkout.spec.ts` | API Login + API Product Lookup → UI Checkout | Authenticates via API, fetches an in-stock product via API, then completes checkout through the UI |
| `api/products.api.spec.ts` | API CRUD Verification | Validates `/products` JSON schemas, pagination, and fetching individual in-stock items |
| `api/auth.api.spec.ts` | API Authentication | Asserts token generation on valid credentials and appropriate 401 errors on invalid logins |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- If using `nvm`:
  ```bash
  nvm install --lts
  nvm use --lts
  ```

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

The framework uses a `.env` file to securely inject credentials without hardcoding them:

```bash
cp .env.example .env
```

Edit the `.env` file with the target application URL and test account credentials:

```env
BASE_URL=https://practicesoftwaretesting.com/
API_BASE_URL=https://api.practicesoftwaretesting.com
TEST_USER_EMAIL=your_test_email@example.com
TEST_USER_PASSWORD=your_test_password
```

> **Security:** The `.env` file is gitignored and never committed to the repository. Only the `.env.example` template (with placeholder values) is tracked.

### 3. Install Playwright Browsers

```bash
npx playwright install
```

### 4. Run the Tests

```bash
# Run all tests headlessly
npx playwright test

# Run ONLY API tests
npx playwright test tests/api/

# Run ONLY UI/E2E tests
npx playwright test tests/e2e/

# Run ONLY Hybrid tests
npx playwright test tests/hybrid/

# Run tests with browser visible (Headed Mode)
npx playwright test tests/e2e/ --headed

# Run tests in interactive UI mode (recommended for debugging)
npx playwright test tests/e2e/ --ui

# View the HTML test report
npx playwright show-report
```

---

## Running via Docker

```bash
# Build the image
docker build -t playwright-tests .

# Run headlessly with your .env credentials
docker run --rm --env-file .env playwright-tests
```

---

## Project Structure

```
├── fixtures/
│   └── baseTest.ts          # Custom Playwright fixtures (app, defaultUser)
├── pages/
│   ├── PageManager.ts       # Coordinates all page objects
│   ├── NavigationBar.ts     # Shared header navigation (home, sign-in, cart)
│   ├── HomePage.ts          # Product listing and browsing
│   ├── LoginPage.ts         # Authentication form
│   ├── ProductDetailPage.ts # Product view, add to cart
│   └── CheckoutPage.ts      # Multi-step checkout flow
├── tests/
│   ├── api/                 # Pure API testing suites
│   │   ├── auth.api.spec.ts
│   │   └── products.api.spec.ts
│   ├── e2e/                 # UI End-to-End tests
│   │   └── purchase-happy-path.spec.ts
│   └── hybrid/              # Hybrid API + UI tests
│       └── fast-checkout.spec.ts
├── types/
│   └── user.ts              # TypeScript interface for user data
├── services/
│   ├── BaseService.ts       # Initializes raw Playwright Context internally
│   ├── ApiManager.ts        # Coordinates access to all API services
│   ├── AuthService.ts       # Endpoint handlers for Authentication
│   └── ProductService.ts    # Endpoint handlers for Products
├── .env.example             # Environment variable template
├── playwright.config.ts     # Playwright configuration
├── Dockerfile               # Container-based test execution
└── package.json             # Dependencies and npm scripts
```
