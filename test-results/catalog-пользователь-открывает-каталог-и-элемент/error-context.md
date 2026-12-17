# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: catalog.spec.ts >> пользователь открывает каталог и элемент
- Location: e2e\catalog.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Каталог', exact: true })

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - heading "404" [level=1] [ref=e3]
  - paragraph [ref=e4]:
    - strong [ref=e5]: There isn't a GitHub Pages site here.
  - paragraph [ref=e6]:
    - text: If you're trying to publish one,
    - link "read the full documentation" [ref=e7] [cursor=pointer]:
      - /url: https://help.github.com/pages/
    - text: to learn how to set up
    - strong [ref=e8]: GitHub Pages
    - text: for your repository, organization, or user account.
  - generic [ref=e9]:
    - link "GitHub Status" [ref=e10] [cursor=pointer]:
      - /url: https://githubstatus.com/
    - text: —
    - link "@githubstatus" [ref=e11] [cursor=pointer]:
      - /url: https://twitter.com/githubstatus
  - link [ref=e12] [cursor=pointer]:
    - /url: ""
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("пользователь открывает каталог и элемент", async ({ page }) => {
  4  |   await page.goto("/");
  5  |   await page.waitForLoadState("networkidle");
> 6  |   await page.getByRole("link", { name: "Каталог", exact: true }).click();
     |                                                                  ^ Error: locator.click: Test timeout of 30000ms exceeded.
  7  |   await expect(page).toHaveURL(/catalog/);
  8  |   await page.click(".card-link >> nth=0");
  9  |   await expect(page).toHaveURL(/element/);
  10 |   await expect(page.locator("h1")).toBeVisible();
  11 | });
  12 | 
```