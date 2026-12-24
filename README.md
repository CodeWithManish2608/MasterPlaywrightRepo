
## Test Coverage

Every test signs in first using `login.doLogin()` from `pages/login.ts`.

## Configuration Highlights

From `playwright.config.ts`:

- **Test directory:** `./tests`
- **Browser project:** `Google Chrome` (`Desktop Chrome`, `channel: 'chrome'`)
- **Execution:** `fullyParallel: true`, `workers: 1`, `retries: process.env.CI ? 2 : 0`, `forbidOnly: !!process.env.CI`
- **Browser options:** `headless: false`, `slowMo: 1000`, `trace: 'on-first-retry'`
- **Reporter:** `html` (output in `playwright-report/`)

## CI Workflow

`.github/workflows/playwright.yml` runs on every `push` and `pull_request` to `main` or `master` (`ubuntu-latest`):

1. Checks out the repo and sets up Node.js (`lts/*`).
2. Installs dependencies (`npm ci`) and Playwright browsers (`npx playwright install --with-deps`).
3. Runs `npx playwright test`.
4. Uploads `playwright-report/` as an artifact (30-day retention).

## Things to Keep in Mind

- The target URL and login credentials (`Admin` / `Hello@123`) are hardcoded in `pages/login.ts`.
- Because `headless: false` and `channel: 'chrome'` are set in `playwright.config.ts`, the GitHub Actions Linux runner may fail unless headless mode and a matching browser are configured for CI (or overridden via CLI flags).
- `pages/StaticTablePage.ts` is the only full feature page object so far; the remaining specs keep locators inline.
