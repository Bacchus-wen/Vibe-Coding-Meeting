import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("default build does not require OpenAI Sites metadata", async () => {
  const packageJson = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));

  assert.equal(packageJson.scripts.build, "vite build");
});

test("Vercel output directory contains the built index", async () => {
  await build({ root, logLevel: "silent" });

  const vercelConfig = await readFile(path.join(root, "vercel.json"), "utf8")
    .then(JSON.parse)
    .catch(() => ({}));
  const outputDirectory = vercelConfig.outputDirectory ?? "dist";
  const indexExists = await access(path.join(root, outputDirectory, "index.html"))
    .then(() => true)
    .catch(() => false);

  assert.equal(indexExists, true, `Missing ${outputDirectory}/index.html for Vercel`);
});
