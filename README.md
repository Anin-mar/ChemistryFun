
# Chemistry Fun

Bilingual, multi-curriculum chemistry learning lab prototype with guided visuals, progress export/import, and honest starter-scope framing.
A browser-based chemistry learning lab built for **ConstructEd 2026** focused on conceptual clarity over rote answer-matching.

- **Live prototype:** https://chemistry-fun.vercel.app/
- **Repository:** https://github.com/Anin-mar/ChemistryFun
- **Deadline context:** Submitted for ConstructEd 2026 (Dec 29, 2026 @ 12:45 PM GMT+7)

## Inspiration & Educational Problem

Students often chase high grades or memorized formulas while still missing foundational chemistry intuition. Chemistry Fun explores a multi-curriculum, bilingual learning space (English and Bahasa Indonesia) with mode toggles (guided visuals and exam practice) and curriculum-namespaced progress tracking.

## What Works Right Now (Honest Scope)

- **UI & navigation:** Curriculum switcher (Cambridge IGCSE/AS, Kurikulum Merdeka, AP Chemistry, IB Chemistry), grade/semester selectors, EN/ID toggle, and local progress export/import (`masteryStorage.ts`).
- **Starter content status:** This snapshot is an early **v1 prototype**. Topic placements, visuals, and practice banks are still being verified and expanded—several branches currently act as structured starter shells rather than complete syllabi.

## Process & AI Disclosure

ConstructEd 2026 encourages transparent disclosure of AI assistants and coding agents. This prototype was built with AI coding assistance (including Codex and browser-based iteration) for scaffolding and UI experiments, paired with manual review of the curriculum framing and honest scope notes.

## Repository Layout (Current Snapshot)

Files are currently stored flat at the repository root:
- `App.tsx`, `main.tsx`, `index.html`, `vite.config.ts`
- `schema.ts` — shared TypeScript types
- `merdeka.ts` — Kurikulum Merdeka starter data
- `stubs.ts` — starter shells for additional curricula
- `masteryStorage.ts` — progress persistence and JSON import/export
- `styles.css`, `game-ui.css`, `visual-motion.css`, `index-BbIM5nxu.css`, `index-DdqXSM2b.js`

## Challenges & Future Plans

- **Current limitations:** Workspace/deploy friction kept the live site and repo snapshot slightly out of sync during the final sprint, and full question verification across all four curricula remains pending.
- **Next steps:** Verify grade/semester mappings with educators, replace starter shells with checked concept visuals and diagnostic misconception feedback, and consolidate build artifacts cleanly.

## Local Development

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview

- **Tools & stack:** React, Vite, TypeScript, Tailwind CSS, Vercel (hosting), GitHub (source/snapshot), plus OpenAI Codex and Gemini AI assistance for scaffolding and iteration.
