import fs from "node:fs";

const required = ["README.md", "LICENSE", "PROMOTION.md", "package.json", "wrangler.toml", "src/worker.js", "check.mjs", ".github/workflows/check.yml"];
const missing = required.filter((file) => !fs.existsSync(file));

if (missing.length) {
  console.error(`Missing files: ${missing.join(", ")}`);
  process.exit(1);
}

const worker = fs.readFileSync("src/worker.js", "utf8");
for (const text of ["https://www.tken.shop/v1", "/v1/chat/completions", "free-model", "premium-gpt"]) {
  if (!worker.includes(text)) {
    console.error(`worker.js missing expected text: ${text}`);
    process.exit(1);
  }
}

const wrangler = fs.readFileSync("wrangler.toml", "utf8");
if (!wrangler.includes("TKEN_BASE_URL") || !wrangler.includes("https://www.tken.shop/v1")) {
  console.error("wrangler.toml missing TKEN defaults");
  process.exit(1);
}

console.log(JSON.stringify({ ok: true, checked: required.length }, null, 2));
