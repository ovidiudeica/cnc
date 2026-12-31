# CNC development candidate

The public site is an English and Romanian study portfolio for UK employers. Educational examples, conceptual illustrations and simulations do not establish machining experience. Publication, external rights and deployment remain separate decisions.

## Isolation

Baseline `71b72b861de6d0dee38e9382058f65935570f463`. Work only on `cnc-autonomous-finalization`. Preserve main, historical branches, candidate-v7, all approved projection records and the manual Pages workflow. The old docs pin intentionally blocks release of this development tree. Do not run deployment or live parity.

## Reproduce the checks from the repository root

Use a fresh disposable checkout and new output filenames outside docs. CI installs locked development dependencies only under .github/f5. Reuse compatible local browser executables where available.

```sh
python -B .github/f5/distribution_test.py
python -B .github/f5/distribution.py verify-source docs
python -B .github/f5/distribution.py package docs first.tar
python -B .github/f5/distribution.py package docs second.tar
python -B .github/f5/distribution.py verify-tar first.tar
node .github/f5/references.mjs docs
node --test .github/f5/cp05-loader.test.mjs
npm ci --prefix .github/f5 --ignore-scripts --no-fund --no-audit
node .github/f5/node_modules/@playwright/test/cli.js test --config=.github/f5/playwright.config.mjs --reporter=list
```

Compare archive SHA-256 values. The test server binds only to loopback and checks bytes against the manifest. No public or private GitHub URL is needed for browser tests. No live external-reference requests are part of this gate.

## Correction and regression map

| Scope | Cause and remediation | Evidence to retain |
|---|---|---|
| CP01–02 | Status already spans the grid. Equal implicit rows amplified long titles. Use content-sized rows, preserve card metadata spanning and reduce obsolete selectors. | CARDS dimensions at both widths per language and engine, 192 distinct lessons. |
| CP03 | Fixed tables and viewport height left insufficient room. Scroll only the labelled local region, retain header scopes, give keyboard access on overflow and use safe-area and dynamic viewport CSS with fallback. | 320 CSS px, Tab, Escape, short-height checks. No guessed keyboard or zoom state. |
| CP04 | Late renderers and swallowed failures made initial navigation an unreliable readiness signal. Wait for route tasks and mark active terminal state separately from legacy data-ready. Abort stale work and restore the lesson on persisted pageshow. | READY, DEGRADED, CANCELLED, delayed cases, focus and actual BFCache separately. |
| CP05 | Direct reads repeated loading and parsing. Fixed-identity validators for 28 resources, independent Projection, 10 s transport and 15 s aggregate limits, isolated subscriptions, eviction, frozen values and one atomic index/graph generation. | A01–A16 in register §69. Source duplicate keys are rejected offline. Runtime JSON.parse alone cannot detect overwritten keys in an altered response. |
| CP06–07 | Mark alternate-language content and translate the known review message in the renderer. Drawings use the Training projector. A private partial fallback exposes only checked sibling images. | Keep existing scope and verification limitations. No changes to source SVG geometry or JSON. |
| CP08–09 | Correct skipped levels, nested complementary landmarks and asynchronous state. Route-specific allowlists, canonical aliases, filtered anchors and signal-owned observers protect destinations. | axe, heading order, keyboard, deep links, cancellation and privacy checks. |
| CP10 | Reject nonstandard external ports and suppress referrer forwarding. | The initial request URL remains visible to its receiving host. Never put personal data in URLs. Anti-framing needs host response headers and independent verification. |
| CP11 | Isolated read-only development CI uses pinned actions and npm ci. | No publication or upload step. Historical workflows for other branches remain outside this change, including their mutable tags and unlocked installs. |
| CP12 | Documentary coverage only. References map to three introductory lessons. Seven collections remain isolated graph nodes (metrology, tools, materials, drawings, machines, controls and modules). | Do not manufacture edges, sources, course completion or professional claims. |

## Continuing obligations

Keep human checks separate from automated evidence. Verify Windows native select, real desktop zoom at 200% and 400%, iOS Safari and Android Chrome keyboards and rotation, real screen reader announcements, pinch zoom and restored browser history on actual target devices. A synthetic page transition is not evidence of native BFCache restoration. Confirm source rights, availability and personal profile approvals independently. Retain WT-OBS05 historical attribution as partial, PPV-R03 hold, RCA06 suspended and deferred, deployment recovery on hold, root cause unconfirmed, zero deployment retries and WT-02-R10 excluded.
