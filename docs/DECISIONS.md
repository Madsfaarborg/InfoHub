# Implementation decisions

## 24 November 2026

- Keep the hub English, local, and account-free, as confirmed by the owner.
- Preserve the synced root AGENTS.md. Maintain repository guidance in src/AGENTS.md and learning records here.
- Use Next.js App Router with TypeScript, system fonts, and plain CSS design tokens. The interface needs no styling framework to implement this scope.
- Keep search in browser memory with deterministic, editable task interpretation. Recognize English and Danish task phrases and preferences. Ask the user to choose a category when the strongest matches are tied or close, then rank the reviewed settings using the selected task and preferences.
- Use a typed public starter catalog and optional validated local published bundle. Content publishing is a host-side CLI operation.
- Distinguish supported provider settings and prices from editorial task-fit suggestions. No invented benchmark scores.
- Unconfigured local Qwen appears as a deployment option, not an available hosted service.
- Start price comparison with transparent token assumptions. Enable measured quality comparison only for compatible published results.
- Delegate bounded research and pure logic to Sol 6.1 medium; keep shared contracts, dependencies, and integration with the coordinator.
- Retain the porcelain, graphite, and vermilion direction with generous whitespace.
- Use 6-Astra only for complex delegated tasks, as requested by the owner. Routine review and verification stay on the smaller models.
- Mount only the published directory in Docker. Match the container process to the host publisher's UID and GID so it can read the owner-only bundle.
- Keep business workflows in the same local task finder. Use a separate image settings and pricing record for creative workflows, with no provider calls from InfoHub.
- Bundle public creative content for new installs. Existing installations can adopt it through a reviewed additive publication that preserves team guidance and creates a rollback point.
- Keep broad Artificial Analysis discovery in its own searchable directory. Task results stay limited to three curated choices with exact settings. Authorized source data is refreshed into a separate host snapshot and never auto-promoted into recommendations.
- Prepare editorially approved daily news and weekly catalog changes as public content pull requests. GitHub and Vercel run the same CI command. The bundled release supplies hosted builds while a local operational catalog still takes precedence on a self-hosted installation.
- Explicitly opted-in scheduled runs may ship confirmed public news and high-confidence catalog edits. The publishing command uses a fresh isolated checkout and protected auto-merge. Keep all other findings in private research output.
- Store provider-reported scores with their model records, publication date, source, and test conditions. The cost-versus-quality chart requires cost and quality measured by the same evaluation.

## 25 November 2026

- Keep model behavior observations with their applicable tasks, source type, date, and test conditions. Give a recommendation credit for an observation only when its guidance explicitly cites that finding. Retain earlier versions as distinct profiles.
- Present the primary model catalog as one row per developer and model family instead of one row per reasoning configuration. Keep each configuration on the family detail page, where sourced behavior and escalation guidance explain when the additional effort is useful.
- Show a curated coding starting effort separately from benchmark results. Use independent, named evaluations for coding, agentic work, instruction following, and the intelligence index; preserve their original units, tested effort, source, and missing values instead of producing a composite score.

- Refresh Frontier Personalities as reviewed editorial content. Verify the exact versions against provider catalogs and attach sources to each observation. Keep community anecdotes scoped to the reported task and setup.


## 27 November 2026

- Use short, interruptible motion to clarify navigation and changing results. Keep state and keyboard interaction immediate, respect reduced-motion preferences, and preserve native disclosures. CSS and browser animation APIs cover the shared controls; React view transitions enhance supported route and model-identity changes without an added animation dependency. See `MOTION_PLAN.md` for the audit, research and optional follow-up experiments.


## 30 November 2026

- Use the homepage as a guided entry point. Lead with the task picker, then offer model research and the latest AI news. Keep the five working areas directly reachable from the same navigation.
- Use ivory, deep teal, and chartreuse across shared UI tokens. Reserve translucent glass for the floating navigation. Use static, locally served hero artwork and keep the picker working with the existing catalog and browser-only task interpretation.
