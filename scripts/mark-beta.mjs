// Adds noindex and a visible "test site" banner to every built page.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [dist, sha] = process.argv.slice(2);
if (!dist || !sha) throw new Error("usage: mark-beta.mjs <dist> <sha>");

const robots = '<meta name="robots" content="noindex,nofollow">';
const banner =
  '<div role="note" style="background:#151712;color:#d7ff48;padding:8px 16px;text-align:center;font-size:14px;line-height:1.5">' +
  '這是公開測試站，內容可能尚未查核，也可能與正式站不同。正式網站：' +
  '<a href="https://culturalpolicywatch.tw/" style="color:inherit;text-decoration:underline">culturalpolicywatch.tw</a></div>';

const pages = readdirSync(dist).filter(name => name.endsWith(".html"));
if (pages.length === 0) throw new Error(`no HTML pages in ${dist}`);

for (const page of pages) {
  const path = join(dist, page);
  const html = readFileSync(path, "utf8");
  if (!/<head>/.test(html) || !/<body[^>]*>/.test(html)) throw new Error(`${page}: missing <head> or <body>`);
  writeFileSync(path, html.replace("<head>", () => `<head>\n  ${robots}`).replace(/<body[^>]*>/, tag => `${tag}\n  ${banner}`));
}

writeFileSync(join(dist, "beta-version.txt"), sha);
console.log(`marked ${pages.length} pages as beta (${sha})`);
