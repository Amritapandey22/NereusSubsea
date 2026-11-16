// Section screenshots against the dev server. Usage: node tools/shots.cjs <outDir> [url]
const { chromium } = require(process.env.PW_CORE || "playwright-core");
const fs = require("node:fs");

(async () => {
  const [out = "/tmp/shots", url = "http://127.0.0.1:5180/"] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const [w, h] of [
    [1440, 900],
    [390, 844],
  ]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(url, { waitUntil: "load" });
    await page.waitForTimeout(1500);
    const go = async (sel, name, offset = 0) => {
      await page.evaluate(
        ([s, o]) => {
          const el = document.querySelector(s);
          const y = el.getBoundingClientRect().top + scrollY + o * innerHeight;
          if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
          scrollTo(0, y);
        },
        [sel, offset],
      );
      await page.waitForTimeout(1600);
      await page.screenshot({ path: `${out}/${w}_${name}.png` });
    };
    await go("#top", "hero");
    await go("#top", "hero-scroll", 0.5);
    if (await page.$("#services")) {
      await go("#services", "services-head", 0);
      for (const [name, o] of [
        ["svc-1", 0.3],
        ["svc-1to2", 0.95],
        ["svc-2", 1.5],
        ["svc-5", 3.8],
      ])
        await go(".services__stage", name, o);
    }
    await go("#ports", "ports");
    const pin = await page.$$(".pin");
    if (pin[1]) {
      await pin[1].evaluate((el) => el.click());
      await page.waitForTimeout(1500);
      await page.screenshot({ path: `${out}/${w}_ports-zoom.png` });
    }
    await go(".offices", "offices");
    await go(".contact", "contact", -0.2);
    await go(".footer", "footer", -0.5);
    fs.writeFileSync(`${out}/${w}_errors.txt`, errors.join("\n") || "none");
    await page.close();
  }
  await browser.close();
})();
