import { mkdirSync, writeFileSync } from "node:fs";

// One line: the agent's excuse for opening 47 tabs to fix one typo.
// The joke escalates: one typo, 45 countries of due diligence, one flight.
const ENTRY = `Tab 1 was the typo. Tabs 2 to 46 were me checking if 'recieve' is a brand name in any of 45 countries. Tab 47 is a flight to one of them. I can explain.`;

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
