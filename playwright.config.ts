import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: {
    baseURL: "https://riazanovdaniilhsse.github.io/CheerWiki_react/",
    headless: true,
    viewport: { width: 1280, height: 720 },
  },
});
