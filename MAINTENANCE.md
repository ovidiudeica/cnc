# Maintenance — Professional Learning Portfolio and Historical V7

## Current F5 maintenance boundary (2026-12-30)

F5 repository baseline `15dd6dbb3b537df738a7720d50d5c1409ee29d4c`; Docs Tree `84ecb4c4ab7452153bbf23bcee5e23758e2dffe6`; Candidate Tree `b5e1558ff8127491339c8b71a948d127cd60e307`. Pages source GitHub Actions confirmed by owner evidence under RCA-04-B01 CLOSED. F5 distribution contract and separately authorized controlled static Pages workflow govern F5; no live parity acceptance or new publication authorization. PPV-R03 HOLD, P2-07 OPEN, Feature Freeze ACTIVE, PSR-05 SUSPENDED and all historical residual obligations remain in force. Safety, privacy, authorization and escalation rules below remain applicable; V7-specific payloads and delivery procedures are historical.

## Historical MNT-03 payload (2026-12-28)

Historical software publication `667adffbe53997f7d9785af34438f2d71401cb37`; Candidate Tree `b5e1558ff8127491339c8b71a948d127cd60e307`, Docs Tree `f2cfd4b7b3adc1536415d0da17594ca8f0cd3e58`. MNT-03 CLOSED; [permanent evidence](MNT_03_PERMANENT_ACCEPTANCE.md). The original scoped FA acceptance below remains historical and unchanged; no new authorization or gate lifting.

MNT-03 permanent evidence and documentation closure: 13/13 PASS; documentary CI 4/4 and automatic Pages PASS at `ca7d401776d624ec7197f69b21c245d4d6dfbe4b`. Four artifacts and fourteen log archives retained; see the permanent evidence manifest and its provenance limits. The MNT-03 payload and original release identity below are historical only. Operational rules remain in force.

## Historical V7 rules (2026-12-27; original release identity)

The historical V7 release is identified by [V7 public release acceptance](V7_PUBLIC_RELEASE_ACCEPTANCE.md) and [CTDMR](CTDMR.md). At that historical checkpoint GitHub Pages published `main/docs` at https://ovidiudeica.github.io/cnc/ with HTTPS enforced. The accepted release commit is `237af72696c54e56e1d292663704c5b68bdafda1`; Docs Tree `a58f19457dfb5f14551e29a52033b2c18a5111fe`. A documentation-only HEAD change does not change the approved payload.

- Separate educational development from maintenance. Start each SR-09 work package with owner authorization, exact scope, risk classification and an allowlist; no automatic lifting of Feature Freeze, SIM-01–14, private-data or historical production gates. Escalate confirmed security, privacy, data-loss or safety defects as P0.
- Preserve stable EN/RO curriculum IDs, public routes, explicit summary/developed-theory labels and the distinction between theory, simulation and practical competence. Independently review relevant CNC safety claims; never represent public references as validated machining instructions. No personal learning records or confidential material in public content.
- For historical V7 validation, use the four V7 delivery workflows as applicable, exact Git tree guards and targeted regression evidence. Verify deployment and payload identity for authorized software releases; do not repeat historical suites manually without need. Preserve noindex,nofollow unless separately approved. Record warnings and unresolved observations without silently weakening gates.
- No private-data import/export/migration, browser-storage reset, automatic rollback, history rewrite, settings change or branch deletion under the scoped release approval. FA-03 covers only the corrected public checkpoint `1916bb774de4e5472e1a09e6f5971745bf7b0220` with local 133/133 recovery; actual live recovery requires separate authorization and verification. Keep private originals outside the repository; artifact links do not guarantee permanent retention.
- Use one bounded commit with guarded non-force ref update for approved changes, verify exact diff and applicable automatic results, document outcome and keep historical evidence. DEC remains suspended; V7.1.07 OPEN, 12.10 OPEN, 12.11 NO-GO. Do not initiate maintenance implementation merely by recording this plan.

---

## Historical V6 maintenance reference — not current operational instructions

The following original V6.2.3 baseline is preserved for historical traceability. Its storage, dashboard, print, testing, cleanup and release instructions are not authorization for the current V7 platform.

# Maintenance — v6.2.3 baseline

GitHub Pages publishes main/docs. The website uses native HTML, CSS, JavaScript and JSON without a build dependency.

## Content and evidence
Update docs/data/portfolio.json after approved learning milestones. Preserve stable IDs, bilingual en/ro fields, public routes and historical assessments. Keep planned, theoretical, simulated and supervised practical achievements distinct. Never infer certification or physical competence. Keep private and employer-confidential material outside the public repository. Archive discontinued content rather than deleting learning history.

## Components
shell.js and language.js provide navigation and localisation; search.js indexes public learning material only; portfolio.js renders the homepage; sections.js and skills.js render catalogues and skills; training.js renders stage/module/lesson routes; interactive.js, simulation.js, adaptive.js and study.js provide practice and local study features; dashboard.html and dashboard.js aggregate curriculum progress and local review evidence. Preserve the cnc-study-v57: storage namespace across releases. See [adaptive learning](ADAPTIVE_LEARNING.md), [simulation standard](SIMULATION_STANDARD.md) and [learning experience](LEARNING_EXPERIENCE.md).

## Release checklist
Run node tests/qa.mjs and confirm GitHub Actions. Check public deployment, desktop/mobile, keyboard interaction, both languages, quiz reset and scoring, notes and history, calculators, links and print mode. Verify technical sources independently. Static checks are not browser or machining validation. Update CHANGELOG.md and asset versions when changed. Do not delete legacy routes without verified replacements. Keep documentation and commit messages in English. Review maintenance at module completion.

## v6.2 data and release safeguards

- Preserve schema-1 backup compatibility and the `cnc-study-v57:` prefix. Local notes, quiz history, review schedules, mistake records and view preferences are private. Export before restoring; backups are unencrypted and merge matching keys rather than replacing all storage.
- Do not conflate self-assessed reviews, local practice quiz results or historical theory assessments with measured retention or practical competence.
- Run integrity QA and Chromium local QA before merging a release branch. After merge, verify Pages deployment, local and published browser jobs, and the byte comparison of deployed assets (including dashboard HTML/JS).
- Review 320/390/768/1440 CSS-pixel layouts, English/Romanian, keyboard focus, modal close, quiz retry, section selection, printing and backup migration. Automated checks do not establish full WCAG conformance.
- Before deleting a temporary branch, confirm its commits are reachable from main and no unresolved release checks remain. Keep the merge commit and QA evidence links in the changelog.

## v6.2.1 technical validation safeguards

- See [technical audit](TECHNICAL_VALIDATION.md) for the scope, source-to-claim register, corrections and release evidence. Keep documentary review labels scoped to the actual lessons reviewed; do not imply independent human or practical approval.
- Preserve signed relative tool-axis conventions, stable quiz/review IDs and historical assessments. Run geometry and bilingual regression checks when modifying simulations or content.
- The release-specific `node tests/technical-patch-baseline.mjs` comparison requires a full-history checkout of the v6.2.1 release. It is not a permanent gate on new approved study milestones.
- Temporary branch `technical-validation-v621` is fully merged; remove only after documentation-closeout checks complete and the owner confirms deletion. Never delete main.

## v6.2.2 navigation and release safeguards

- See [navigation UX](NAVIGATION_UX.md) for design contracts, regression history and release evidence. Preserve all training query-string routes, stable section/quiz/review IDs, bilingual labels and accessible focus/keyboard behavior. Keep the single persistent section selector; do not introduce overlapping navigation bars. Verify compact, focus, full and print states and context-sensitive shortcuts.
- Search indexes only the explicit public curriculum/glossary fields; never index local notes, backup or practice records. Preserve exact bilingual title ranking and the modal Escape/Close/launcher focus regression tests.
- Schema-1 backups retain the existing two-field view preference and accept compact/full/focus. Pre-v6.2.2 software may reject the Compact value; export private backups before rollback and do not publish them.
- Release-specific baseline check: `node tests/navigation-ux-baseline.mjs` protects exact v6.2.1 curriculum bytes for this UX release only. It runs on the v6.2.2 and v6.2.3 development branch/PR, not as a permanent gate for future approved learning progress.
- Verify local and published Chromium and deployed asset parity (including search.js), four viewport widths in EN/RO, keyboard, touch landscape, modal lifecycle, notes, backup and print. Automated tests are not full accessibility certification or human usability review.
- Temporary branch `navigation-ux-v622` is fully merged via PR #6; remove after documentation-closeout checks pass and owner confirms cleanup. Never delete main. Preserve the merge commit and evidence links.

## v6.2.3 reliability and quality safeguards

- See [reliability QA](RELIABILITY_QA.md) for release evidence and acceptance scope. Run `node tests/qa.mjs` and `node tests/link-integrity.mjs`. Keep shared cache keys consistent and update published-asset parity coverage when public files change.
- Preserve schema-1 and local storage namespace. Export must validate complete readable data and the 5 MiB UTF-8 limit before offering a backup. Never silently omit or auto-delete damaged records. An invalid record blocks normal backup; no automatic recovery is provided. Restore validates, preflights original values and attempts rollback; report incomplete rollback explicitly. Keep original files private and export before restore.
- Preserve truthful theory/readiness labels, canonical routes and sitemap landing coverage. JS-rendered metadata does not guarantee crawler indexing. External-link status is advisory; manually review blocked/unverified/404 responses before changing technical references. Weekly link QA runs on default branch, subject to GitHub scheduling.
- Retain local/published Chromium, targeted local Firefox/WebKit, axe and Lighthouse checks. Compare representative measurements across runs, not single samples; Lighthouse mobile lab performance varies. Manual accessibility, real devices and independent technical review remain necessary. No full WCAG certification claimed.
- PR #7 is merged and post-publication QA passed. Temporary branch `reliability-qa-v623` may be removed after documentation-closeout checks pass and owner confirms deletion. Never delete main. Future study milestones may change curriculum through normal approved workflow.
