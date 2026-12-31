const fs = require("node:fs");
const path = require("node:path");
const {
  After,
  AfterAll,
  Before,
  BeforeAll,
  setDefaultTimeout,
  Status,
} = require("@cucumber/cucumber");
const { chromium } = require("playwright");

const baseURL = "https://demowebshop.tricentis.com";
let browser;

setDefaultTimeout(30_000);

BeforeAll(async function () {
  browser = await chromium.launch({ headless: process.env.BDD_HEADED !== "1" });
});

Before(async function () {
  this.context = await browser.newContext({ baseURL });
  this.page = await this.context.newPage();
  this.initializePages();
});

After(async function ({ result, pickle }) {
  if (result.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot({ fullPage: true });
    const screenshotDirectory = path.join(process.cwd(), "test-results", "cucumber");
    fs.mkdirSync(screenshotDirectory, { recursive: true });
    const safeName = pickle.name.replace(/[^a-z0-9-]+/gi, "-").replace(/^-|-$/g, "");
    const screenshotPath = path.join(screenshotDirectory, `${safeName}-${Date.now()}.png`);
    fs.writeFileSync(screenshotPath, screenshot);
    await this.attach(screenshot, "image/png");
  }
  if (this.context) {
    await this.context.close();
  }
});

AfterAll(async function () {
  if (browser) {
    await browser.close();
  }
});
