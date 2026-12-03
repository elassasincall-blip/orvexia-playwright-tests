# ORVEXIA · Playwright end-to-end tests

Automated end-to-end tests, written with **Playwright** and **TypeScript**, for the live websites of
[ORVEXIA TECHNOLOGIES LLC](https://orvexiatech.com). They open real pages in Chrome, Firefox and Safari's engine (WebKit),
act like a customer and report what breaks.

## What is tested

| File | What it checks |
|---|---|
| `tests/tienda.spec.ts` | The store ([orvexia.store](https://orvexia.store)) loads and has the right title |
| `tests/webs.spec.ts` | Four ORVEXIA sites respond, render content and log no JavaScript errors |
| `tests/carrito.spec.ts` | A customer can open a category, open a product and add it to the cart |

The tests are **read-only**: they never pay, submit forms or change any data.

## Run them

```bash
npm ci
npx playwright install
npx playwright test               # all browsers
npx playwright test --project=chromium
npx playwright test --ui          # visual mode
npx playwright show-report        # HTML report
```

## What I practised here

- Role-based locators (`getByRole`) instead of fragile CSS selectors
- Forcing the browser locale (`test.use({ locale: 'es-ES' })`) because the store switches language
- Regular expressions in locators so tests survive changing numbers in link text
- Catching `pageerror` and console errors, with soft assertions to list every problem at once
- Recording flows with `codegen` and refactoring the generated code
- CI with **GitHub Actions** on every push

---
Built by **Ernys Nápoles Favier** · Founder & Lead Developer, ORVEXIA TECHNOLOGIES LLC · [orvexia.dev](https://orvexia.dev)
