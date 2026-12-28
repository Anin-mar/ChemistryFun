# Chemistry Fun

Making chemistry fun to learn. A browser based chemistry learning game built with React, Vite, TypeScript, and Tailwind CSS. It runs without a backend and includes English and Indonesian lessons, interactive visual models, exam practice, curriculum specific topic trees, and local progress export/import.

## Run locally

```sh
pnpm install
pnpm dev
```

`pnpm build` creates the static site in `dist/`; `pnpm preview` serves that build locally.

## Curriculum content and scope

Curricula live under `src/data/curricula/`. `schema.ts` defines the shared strict TypeScript types. `merdeka.ts` contains bilingual, playable starter lessons for grades 10–12. `stubs.ts` supplies distinct topic trees for AP, IB, and Cambridge; these are intentionally not playable yet.

The Merdeka topic families are playable examples, and every current grade/semester placement and quiz is marked **starter** until it has been checked against the supplied syllabus and reviewed by a chemistry educator. AP, IB, and Cambridge currently show distinct, unplayable topic-tree starter placeholders. This makes the curriculum switcher and progress separation usable while avoiding a claim that placeholder questions match a school's course. Before marking any item verified, check its official syllabus edition and learning objective, confirm grade/semester placement, and review its explanation and answer key. Update `scope` only after that review; keep `Curriculum.note` explicit about remaining starter items.

To add a playable level, add a `TopicNode` with bilingual title, description, visual spec, prerequisites, difficulty, and translated questions. Keep chemical notation unchanged across languages. Use one of the supported visual kinds (`balance`, `shell`, `energy`, `moles`, `ph`) or extend `Visual` in `src/App.tsx` with an accessible model. Each answer should carry a misconception tag so incorrect responses can give a targeted hint.

Progress is stored in localStorage under a curriculum specific key and a composite `curriculumId:grade:topicId` record key. Exports include their curriculum ID; imports reject mismatched curriculum data.

## Deploy

### GitHub Pages

Enable GitHub Actions in the repository’s **Settings → Pages** and select **GitHub Actions** as the build source. The included `.github/workflows/deploy-pages.yml` runs these build commands on pushes to `main` and deploys `dist/`:

```sh
pnpm install --frozen-lockfile
pnpm build
```

For a manual Vercel deployment, run:

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm dlx vercel --prod
```

Vercel uses `dist` as the output directory. The Vite config uses relative asset paths (`base: './'`) so GitHub project pages work under a repository subpath.

### Vercel

Import the repository in Vercel. Use `pnpm build` as the build command and `dist` as the output directory. No environment variables or backend services are required.
