// One Line on Next Week: Bitcoin and AI Agents
// Writes a single bold, funny prediction (one sentence, 1-280 chars)
// to /output/entry.txt. Deterministic, Node 22 stdlib only, no network,
// no environment secrets, no model calls.
//
// Facts verified 2026-12-04/05 before writing the line:
// - Bitcoin ~$45,060 (CoinGecko, -14.9% in 24h), below $50,000 for the
//   first time since August 2024, down ~15% on the week, on track for a
//   ninth straight weekly loss.
// - NSA warned on 2026-12-02 that AI-company findings could affect
//   encryption in use today; Bitcoin Core devs will draft post-quantum
//   proposals by end of January 2027.
// - Salesforce, 2026-12-03: AI and agents influenced about $77.5 billion
//   of a record $352.4 billion in global online Cyber Week sales, and
//   31% of shoppers tried a personal agent.
// The line commits to one specific outcome ($60,000), ties both subjects
// together with one sharp comparison (the dip as a Black Friday deal),
// and stays funny even if it turns out wrong.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin rockets back to $60,000 next week when AI agents, fresh from steering $77.5 billion of Cyber Week sales, decide the dip is a Black Friday deal and buy it all at once.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
