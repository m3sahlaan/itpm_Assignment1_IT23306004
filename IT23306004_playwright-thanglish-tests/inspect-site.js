const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 50 });
  const page = await browser.newPage({ timeout: 120000 });
  await page.goto("https://tamil.changathi.com/", {
    waitUntil: "domcontentloaded",
    timeout: 120000,
  });

  const candidates = [];
  // textareas and inputs
  const textareas = await page.$$("textarea");
  for (const el of textareas) {
    const id = await el.getAttribute("id");
    const cls = await el.getAttribute("class");
    const name = await el.getAttribute("name");
    const html = await page.evaluate((e) => e.outerHTML, el);
    candidates.push({ type: "textarea", id, class: cls, name, html });
  }
  const inputs = await page.$$("input[type=text], input");
  for (const el of inputs) {
    const id = await el.getAttribute("id");
    const cls = await el.getAttribute("class");
    const name = await el.getAttribute("name");
    const html = await page.evaluate((e) => e.outerHTML, el);
    candidates.push({ type: "input", id, class: cls, name, html });
  }

  // find elements with id/class containing keywords
  const all = await page.$$("*");
  for (const el of all) {
    const id = (await el.getAttribute("id")) || "";
    const cls = (await el.getAttribute("class")) || "";
    const tag = await el.evaluate((e) => e.tagName.toLowerCase());
    const text = (await el.innerText()).trim().slice(0, 200);
    const matchKey = (id + " " + cls).toLowerCase();
    if (
      /input|source|textarea|output|result|converted|target|transl|orig|dest|preview/.test(
        matchKey,
      )
    ) {
      const html = await page
        .evaluate((e) => e.outerHTML, el)
        .catch(() => null);
      candidates.push({ type: "match", id, class: cls, tag, text, html });
    }
  }

  console.log(JSON.stringify(candidates.slice(0, 60), null, 2));
  await browser.close();
})();
