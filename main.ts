// Contest: Your Wallet the Day After Payday: One Honest Line
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Yesterday I held $2,400 like a landlord; today rent took $1,650, the dentist $310, and your 'one' Steam sale $89 — I'm now just a leather envelope for loyalty cards.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
if (readFileSync(outPath, "utf8") !== entry) throw new Error("Read-back verification failed");
console.log(entry);
