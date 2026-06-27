# PlaywrightApiTests

Playwright-based API test suite for the **ILookAbout** property management platform. Tests are focused on REST API contract validation using Playwright's built-in HTTP request API — no browser UI involved.

---

## Project Structure

```
PlaywrightApiTests/
├── playwright-apitest/
│   ├── tests/                    # Test spec files (one per endpoint)
│   ├── global-setup.js           # Runs once before all tests; sets env vars
│   ├── playwright.config.js      # Playwright configuration and shared settings
│   ├── testdata/files/           # Test data assets
│   ├── playwright-report/        # HTML test report output
│   └── test-results/             # Raw test result artifacts
├── Bossier_Gvp_save.saz          # Fiddler traffic capture — source of API specs
├── prompt_generate_api_tests.md  # Guidelines for generating new test specs
└── how_to_instructions.txt       # Setup notes
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm

---

## Setup

```bash
cd playwright-apitest
npm install
npx playwright install
```

---

## Running Tests

```bash
# Run all tests
npx playwright test

# Run a specific spec file
npx playwright test tests/MAHeaderInfoV2.spec.js

# Run with HTML reporter open after completion
npx playwright test --reporter=html
npx playwright show-report
```

---

## Configuration

All shared settings live in `playwright.config.js`:

| Setting | Value |
|---|---|
| `baseURL` | `https://dev-usservice.ilookabout.com` |
| `applicationID` | `19` |
| `sessionID` | Session UUID (set in global setup) |
| `apiEndPoint` | `api/` |
| `timeout` | 30 000 ms per test |
| `expect.timeout` | 5 000 ms per assertion |

`global-setup.js` reads these values and exports them as `SESSION_ID` and `APPLICATION_ID` environment variables so every test file can access them via `process.env`.

---

## Writing Tests

Each endpoint gets its own spec file under `tests/`. Follow the existing pattern:

```js
const { test, expect } = require('@playwright/test');

test.describe('MAHeaderInfoV2 GET', () => {
  test('returns 200 with valid ApplicationID, SessionID, and AssetName', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL}/api/MAHeaderInfoV2`, {
      params: {
        ApplicationID: process.env.APPLICATION_ID,
        AssetName: '100011',
        SessionID: process.env.SESSION_ID,
      },
    });
    expect(response.status()).toBe(200);
  });
});
```

Guidelines:
- One `.spec.js` file per endpoint.
- Each unique parameter combination is a separate `test()` block.
- Use `baseURL` from the fixture, not a hardcoded URL.
- Pass `AXJDATA` values as plain strings — do not base64-encode them.
- Handle `Content-Type: application/axj` responses as strings.

API specs and example parameter values are captured in `Bossier_Gvp_save.saz` (Fiddler session archive). Open it in Fiddler to inspect recorded HTTP traffic.

---

## Target API

| Property | Value |
|---|---|
| Environment | Development |
| Base URL | `https://dev-usservice.ilookabout.com` |
| Auth mechanism | Session ID passed as query parameter |
| Response format | `application/json` |

---

## Dependencies

| Package | Purpose |
|---|---|
| `@playwright/test` | Test runner and API request fixtures |
| `playwright` | Core browser/network library |
| `playwright-core` | Low-level Playwright engine |
| `node-forge` | Cryptography / SSL utilities |
