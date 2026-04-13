# Unity "Handled It" Customer App

Next.js web prototype of the Unity insurance customer experience, built from the attached product specification.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- [shadcn/ui](https://ui.shadcn.com/) (base-nova preset: Card, Button, Sidebar, Table, Sonner, etc.)
- Typed domain/repository pattern with mock and API-ready adapters

## Run
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Main Routes
- `/onboarding`
- `/home`
- `/situations/[id]`
- `/my-home`
- `/my-car`
- `/yours-to-use`
- `/exchange` (tab visibility is opt-in gated)
- `/my-unity`
- `/data-privacy`
- `/notifications`
- `/wellbeing`
- `/states-edge-cases`
- `/accessibility`
- `/metrics`
- `/roadmap`

## Architecture Notes
- `src/lib/domain/types.ts` defines core insurance domain entities.
- `src/lib/domain/rules.ts` contains key rule logic (notification caps, nudge rotation/suppression, Exchange visibility).
- `src/lib/data/repositories/types.ts` defines repository contracts.
- `src/lib/data/repositories/mockRepository.ts` provides realistic mock behavior.
- `src/lib/data/api/clientRepository.ts` is an API placeholder seam for backend integration.
- `src/lib/providers/app-state.tsx` centralizes app-wide state.

## Data Provider Switching
By default, the app uses mock data:

```bash
NEXT_PUBLIC_DATA_PROVIDER=mock
```

When backend adapters are implemented, set:

```bash
NEXT_PUBLIC_DATA_PROVIDER=api
```

## Quality Checks
```bash
npm run lint
npm run build
```

For domain mappings, see `docs/domain-model.md`.
