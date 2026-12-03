# Implementation learnings

## 24 November 2026

- GitHub Actions and Vercel Git deployments are independent by default. Protect `main` with the GitHub status check and use the same failing build command on Vercel to hold production traffic on the last successful deployment.
- Production smoke checks start Next.js with an empty local data directory. This detects an omitted or stale Git-bundled release that an existing local catalog could hide.
- Automated catalog updates need a current revision check. A completed weekly research run may overlap a separate release, so generate from the current Git snapshot and stop on a stale revision.
- A weekly run can have partial coverage while still verifying individual facts. Assess evidence for each proposed catalog change and report why no update qualifies when only tests or uncertain observations remain.

- Sol 6.1 medium subagent dispatch succeeded in this session. Lower-tier delegation is available; actual billing savings are not exposed by the tools.
- The workspace is a ChatGPT mirror. The root AGENTS.md and sources are synced references, so persistent build guidance belongs in a separate tracked file.
- The initial palette's checked contrast ratios are 4.61:1 for white on vermilion, 15.01:1 for graphite on porcelain, and 4.83:1 for metadata on porcelain.
- Package versions must be checked against the registry when building; the design plan deliberately did not pin a future version.
- Keep model execution names separate from public product facts. Use a primary source to verify each model ID, setting, and price.
- Sol 6.1 medium handled catalog research, recommendation logic, and content publishing in separate file sets. These tracks did not require 6-Astra.
- Use `node --import tsx` for tests and publishing. The direct tsx command attempted to open an IPC socket that was unavailable in this workspace.
- Run `next typegen` before type checking so fresh checkouts have route types. Keep generated Next.js files out of Git.
- Next.js standalone output needs its static and public directories alongside the server. The local launcher and Dockerfile both copy them explicitly.
- Set the container UID and GID to the host publisher's identity when sharing its owner-only JSON file. Test that boundary independently of static starter fallback.
- Browser testing exposed “locally only” as a missing constraint phrase. The interpreter now handles it and “only locally,” with regression coverage for negated wording and routine mentions of local files.
- Verified the production build and standalone launch, 114 automated tests, and a local Docker Compose run against an owner-only test bundle. A reviewed news update and rollback both reached the running container without a restart.
- Browser checks covered task recommendations, hosted and local Qwen listings, the cost calculator, the measured chart and table with disposable fixture data, and mobile news filtering. The comparison view fit at 390, 768, and 1440 px without page overflow. The disposable data was kept outside the repository.
- The team pilot, real benchmark population, routine scheduler, and company host rollout are separate from this local verification.
- Creative tool documentation changes quickly. Check the exact endpoint schema as well as the overview. For example, Ideogram 4.6 uses the string `off` for its prompt rewriting control, and its browser credits differ from the API rate.
- Routine Sol 6.1 delegation covered provider research and business examples. Browser checks verified all three image workflows, hosted/local filtering, marketing and sales, presentation and spreadsheet searches, and the mobile catalog. The 117 automated checks include an existing-catalog upgrade and rollback.
- Artificial Analysis's documented language endpoint is paginated. Music and speech-to-text identities can omit the slug, so use the stable source ID for deduplication and keep names intact as published. Media API coverage can be narrower than the public lists.
- Verified the separate directory with 34 synthetic entries in the production browser build. Search, category filters, pagination, source links without a snapshot, and the three model-and-setting choices worked. All 121 automated tests passed. A live API sync still requires the organization's authorized key.
- Use a weekly evidence memo for model selection and an importable daily JSON digest for announcements. Weekly evidence can lead to maintainer proposals, while a daily release or vendor claim only triggers review.
- For daily JSON, set the generation timestamp after fetching sources. Use a stable event key and direct permalink. The importer strips URL fragments and common tracking parameters, so separate entries from the same changelog need actual event-specific links.

## 25 November 2026

- Public comparison pages can provide effort-specific results for a compact catalog profile, but the effort and benchmark version are part of the result. Grouping model families is a presentation choice only; it must not collapse or average configuration-level evidence.
- “Adaptive thinking” in a setting label describes the reasoning mechanism, not an effort named “Thinking.” Derive the coding default from the configured effort prefix and keep unsupported or uncurated defaults visibly missing.


## 27 November 2026

- A closing animated menu must immediately leave the accessibility and pointer interaction paths, even while its visual exit is finishing. The dropdown measures available viewport space on opening and responds to scrolling and resizing.
- For local validation in the restricted environment, the pinned analytics 2.0.1 package was unavailable in the package cache; the cached 1.6.1 package was used only in the isolated local install. The remote CI must validate the pinned dependency.

## 30 November 2026

- The sticky navigation needs a shared scroll offset for chapter links, benchmark jumps, and keyboard focus. Exercise the homepage anchor and result focus at desktop and narrow widths, and check that the production server serves both WebP assets.
