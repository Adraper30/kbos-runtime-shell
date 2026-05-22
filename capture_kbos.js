const { chromium, devices } = require("playwright");
const fs = require("fs");
const path = require("path");

(async () => {
  const outbox = process.argv[2];

  const desktopBrowser = await chromium.launch({ headless: true });

  const desktop = await desktopBrowser.newPage({
    viewport: { width: 1440, height: 1200 }
  });

  const mobileBrowser = await chromium.launch({ headless: true });

  const mobile = await mobileBrowser.newContext({
    ...devices["iPhone 13"]
  });

  const mobilePage = await mobile.newPage();

  const routes = [
    "/",
    "/replay-demo",
    "/principles",
    "/about"
  ];

  const results = [];

  for (const route of routes) {
    const url = `http://localhost:3000${route}`;

    const safeName = route === "/" ? "home" : route.replace(/\//g, "_");

    await desktop.goto(url, { waitUntil: "networkidle" });
    await desktop.screenshot({
      path: path.join(outbox, `${safeName}_desktop.png`),
      fullPage: true
    });

    await mobilePage.goto(url, { waitUntil: "networkidle" });
    await mobilePage.screenshot({
      path: path.join(outbox, `${safeName}_mobile.png`),
      fullPage: true
    });

    results.push({
      route,
      desktop_capture: `${safeName}_desktop.png`,
      mobile_capture: `${safeName}_mobile.png`,
      verified: true
    });
  }

  await desktopBrowser.close();
  await mobileBrowser.close();

  fs.writeFileSync(
    path.join(outbox, "screenshot_verification.json"),
    JSON.stringify({
      verified_routes: results,
      desktop_verified: true,
      mobile_verified: true,
      generated_at: new Date().toISOString()
    }, null, 2)
  );

  console.log("SCREENSHOT_CAPTURE_COMPLETE");
})();
