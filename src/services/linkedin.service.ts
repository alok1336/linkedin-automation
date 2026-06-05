
import { chromium, BrowserContext, Page } from "playwright";
import { Profile } from "../types/profile.js";

export class LinkedinService {

private context!: BrowserContext;
private page!: Page;

async initialize(): Promise<void> {


this.context =
  await chromium.launchPersistentContext(
    "./playwright/user-data",
    {
      headless: false,
      viewport: null
    }
  );

const pages =
  this.context.pages();

this.page =
  pages.length > 0
    ? pages[0]
    : await this.context.newPage();


}

async scrapeProfile(
profileUrl: string
): Promise<Profile> {


await this.page.goto(
  profileUrl,
  {
    waitUntil: "domcontentloaded",
    timeout: 60000
  }
);

await this.page.waitForLoadState("networkidle")
  .catch(() => {});

await this.page.waitForTimeout(5000);

await this.page.screenshot({
  path: `debug-${Date.now()}.png`,
  fullPage: true
});

const title =
  await this.page.title();

console.log(
  "Title:",
  title
);

console.log(
  "URL:",
  this.page.url()
);

const pageText =
  await this.page.locator("body").innerText();

const lines =
  pageText
    .split("\n")
    .map(line => line.trim())
    .filter(Boolean);

let name =
  title
    .replace(" | LinkedIn", "")
    .trim();

let headline = "";
let location = "";

for (let i = 0; i < lines.length; i++) {

  const current = lines[i];

  if (
    current === "Contact info" &&
    i >= 5
  ) {

    for (let j = i - 1; j >= 0; j--) {

      if (
        lines[j].includes("United States") ||
        lines[j].includes("India")
      ) {

        location =
          lines[j];

        headline =
          lines[j - 1] || "";

        break;
      }
    }

    break;
  }
}

console.log({
  name,
  headline,
  location
});

return {
  name,
  headline,
  location
};


}

async close(): Promise<void> {


if (this.context) {
  await this.context.close();
}


}
}
