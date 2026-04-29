import fs from "node:fs/promises";

const screens = JSON.parse(
  await fs.readFile(new URL("../stitch-assets/screens.json", import.meta.url), "utf8"),
);

const htmlDir = new URL("../stitch-assets/html/", import.meta.url);
const screenshotDir = new URL("../stitch-assets/screenshots/", import.meta.url);

const slug = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

await fs.mkdir(htmlDir, { recursive: true });
await fs.mkdir(screenshotDir, { recursive: true });

for (const screen of screens) {
  const name = slug(screen.title);

  if (screen.htmlUrl) {
    const response = await fetch(screen.htmlUrl);
    const html = await response.text();
    await fs.writeFile(new URL(`${name}.html`, htmlDir), html);
  }

  if (screen.screenshotUrl) {
    const response = await fetch(screen.screenshotUrl);
    const buffer = Buffer.from(await response.arrayBuffer());
    await fs.writeFile(new URL(`${name}.png`, screenshotDir), buffer);
  }
}

console.log(`Downloaded ${screens.length} Stitch screens.`);
