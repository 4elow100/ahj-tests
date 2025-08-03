import puppeteer from "puppeteer";
import { fork } from "child_process";

jest.setTimeout(60000); // default puppeteer timeout

describe("Credit Card Validator form", () => {
  let browser = null;
  let page = null;
  let server = null;
  const baseUrl = "http://localhost:9000";

  beforeEach(async () => {
    server = fork(`${__dirname}/e2e.server.js`, {
      stdio: "inherit",
    });
    await new Promise((resolve, reject) => {
      server.on("error", reject);
      server.on("message", (message) => {
        if (message === "ok") {
          resolve();
        }
      });
    });

    browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    page = await browser.newPage();
  });

  afterEach(async () => {
    if (browser) await browser.close();
    if (server) server.kill();
  });

  test("Validation form should render on page start", async () => {
    await page.goto(baseUrl);
    await page.waitForSelector(".form-inline");

    const form = await page.$(".form-inline");

    expect(form).not.toBeNull();
  });

  test("Form input should add .is-valid class if card number is valid", async () => {
    await page.goto(baseUrl);
    await page.waitForSelector(".form-inline");

    const form = await page.$(".form-inline");
    const input = await form.$(".form-control");
    const validBtn = await form.$(".btn-success");

    await input.type("3530196223461189362");
    await validBtn.click();
    await page.waitForSelector(".form-inline.is-valid");

    const isValid = await page.$eval(".form-inline", (el) =>
      el.classList.contains("is-valid"),
    );
    expect(isValid).toBe(true);
  });

  test("Form input should add .is-invalid class if card number is invalid", async () => {
    await page.goto(baseUrl);
    await page.waitForSelector(".form-inline");

    const form = await page.$(".form-inline");
    const input = await form.$(".form-control");
    const validBtn = await form.$(".btn-success");

    await input.type("353019622346112223335");
    await validBtn.click();
    await page.waitForSelector(".form-inline.is-invalid");

    const isValid = await page.$eval(".form-inline", (el) =>
      el.classList.contains("is-invalid"),
    );
    expect(isValid).toBe(true);
  });
});
