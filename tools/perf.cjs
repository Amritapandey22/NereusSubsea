// Load-time check against a running preview server. Usage: node tools/perf.cjs [url]
const { chromium } = require(process.env.PW_CORE || "playwright-core");

(async () => {
  const url = process.argv[2] || "http://127.0.0.1:5181/";
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  // Roughly "fast 4G": 9 Mbps down, 40 ms RTT.
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 40,
    downloadThroughput: (9 * 1024 * 1024) / 8,
    uploadThroughput: (1.5 * 1024 * 1024) / 8,
  });
  let bytes = 0;
  const byType = {};
  cdp.on("Network.loadingFinished", (e) => (bytes += e.encodedDataLength));
  cdp.on("Network.responseReceived", (e) => {
    const t = e.type;
    byType[t] = (byType[t] || 0) + 1;
  });

  await page.addInitScript(() => {
    window.__lcp = 0;
    new PerformanceObserver((l) =>
      l.getEntries().forEach((e) => {
        window.__lcp = e.startTime;
        window.__lcpEl = e.element ? `${e.element.tagName}.${e.element.className}` : e.url;
        (window.__lcpAll ||= []).push(`${Math.round(e.startTime)}ms ${e.element?.tagName} ${e.size}`);
      }),
    ).observe({
      type: "largest-contentful-paint",
      buffered: true,
    });
  });
  const t0 = Date.now();
  await page.goto(url, { waitUntil: "load" });
  const loadMs = Date.now() - t0;
  const atLoad = bytes;
  await page.waitForTimeout(3000);
  const m = await page.evaluate(() => ({
    lcp: Math.round(window.__lcp),
    lcpEl: window.__lcpEl,
    lcpAll: window.__lcpAll,
    dcl: Math.round(performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd),
  }));
  console.log(
    JSON.stringify({ loadMs, lcpMs: m.lcp, lcpEl: m.lcpEl, lcpAll: m.lcpAll, dclMs: m.dcl, kbAtLoad: Math.round(atLoad / 1024), kbAfter3s: Math.round(bytes / 1024), requests: byType }),
  );
  await browser.close();
})();
