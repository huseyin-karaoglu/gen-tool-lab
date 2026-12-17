// 50 aracın öz-testlerini bağımsız olarak çalıştırır (tarayıcı gerekmez).
// Kullanım: node tests/selftest.mjs   → çıkış kodu 0 = hepsi geçti
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ctx = createContext({ window: {} });
for (const f of ["tools-a.js", "tools-b.js", "tools-c.js"]) {
  runInContext(readFileSync(join(root, f), "utf8"), ctx, { filename: f });
}
const tools = ctx.window.LAB;
const fail = [];

const ids = new Set(tools.map((t) => t.id));
if (ids.size !== tools.length) fail.push(`tekrarlı id var (${tools.length - ids.size})`);
if (tools.length !== 50) fail.push(`araç sayısı ${tools.length}, 50 bekleniyordu`);

for (const t of tools) {
  const got = t.calc(t.test.v);
  const ok =
    typeof got.r === "number" && typeof t.test.e === "number"
      ? Math.abs(got.r - t.test.e) <= (t.test.tol ?? 0.001)
      : String(got.r) === String(t.test.e);
  if (!ok) fail.push(`${t.id}: beklenen ${t.test.e}, bulunan ${got.r}`);

  // Form yolu: input.value string verir; aynı sonucu vermeli.
  const sv = {};
  for (const k of Object.keys(t.test.v)) sv[k] = String(t.test.v[k]);
  const coerced = {};
  for (const f of t.fields) coerced[f[0]] = ctx.window.LAB_coerce(sv[f[0]], f[2]);
  const gotForm = t.calc(coerced).r;
  const okForm =
    typeof gotForm === "number" && typeof t.test.e === "number"
      ? Math.abs(gotForm - t.test.e) <= (t.test.tol ?? 0.001)
      : String(gotForm) === String(t.test.e);
  if (!okForm) fail.push(`${t.id} [form]: beklenen ${t.test.e}, bulunan ${gotForm}`);
}

const domains = [...new Set(tools.map((t) => t.d))];
console.log(`${tools.length} araç · ${domains.length} alan · ${tools.length - fail.length} test geçti`);
console.log("alanlar:", domains.join(", "));
if (fail.length) {
  console.error("BAŞARISIZ:");
  for (const f of fail) console.error(" -", f);
  process.exit(1);
}
console.log("OK: 50/50");
