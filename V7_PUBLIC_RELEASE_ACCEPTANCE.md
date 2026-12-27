# CNC V7 — Public Educational Release Acceptance

**2026-12-27 | RELEASE VERIFIED — SCOPED FA-04 OWNER ACCEPTED; DOCUMENTARY INTEGRATION AUTHORIZED — FINAL CHECKS REQUIRED**

## 1. Exact release identity and approved scope

- Official site: https://ovidiudeica.github.io/cnc/ ; repository: https://github.com/ovidiudeica/cnc ; immutable repository ID `1503244814`.
- Release `main`: `237af72696c54e56e1d292663704c5b68bdafda1`; parent/recovery checkpoint `1916bb774de4e5472e1a09e6f5971745bf7b0220`; root tree `fa9a933c17470232f01a3eda705fd3d3118a7b6e`.
- Validated integration commit `3289ae6253350e119dc0519c6d66a6edb96cde89`; accepted Candidate Tree `4f2ba1f25e77302aa2e23087dca8ce51061efe84`; published Docs Tree `a58f19457dfb5f14551e29a52033b2c18a5111fe`.
- Manifest SHA-256 `adf71ea538c38bee1637cf8b7b1a016c1911ffa815fa318d3164686327b3121e`; one main promotion commit, 26 MODIFY, 302 unchanged, 0 ADD/DELETE. Extra validation-branch documentary change excluded from main. No wholesale merge, history rewrite or branch deletion.
- Owner Pages screenshots after rename confirmed: source branch main, /docs, HTTPS enforced, github-pages environment, no custom domain. Homepage metadata updated. No settings write by assistant.
- Public educational scope EN/RO: 4 stages, 24 modules, 192 lessons (3 developed + 189 explicitly identified summaries), 12 technical collections. No practical machine-operation authorization, certification or private records processing. Noindex,nofollow 14/14 HTML, deliberately not a privacy measure.

## 2. Preserved release evidence (not rerun)

SR-01 approved; SR-02 FA-01–03 scoped accepted by owner; SR-03 80/80 owner accepted; SR-04 8/8 owner accepted, progressive education approved; SR-05 approved; SR-06 controlled integration CLOSED, local smoke 24/24, public rollback payload restored locally 133/133; SR-07 CLOSED.

| Run | Original evidence | Result |
|---|---|---|
| [52187687046](https://github.com/ovidiudeica/cnc/actions/runs/52187687046) | build 161379812869, report 161380007892, deploy 161380007897 | SUCCESS; pages_build_version and deployment ID equal exact release SHA; deploy success 23:24:46 UTC |
| [52187688434](https://github.com/ovidiudeica/cnc/actions/runs/52187688434) | job 161379812017 | Node 31/31; Playwright 344/344 incl. ADPQ 20 and VRQ 32; maintenance 12/12; distribution 2/2 |
| [52187688382](https://github.com/ovidiudeica/cnc/actions/runs/52187688382) | job 161379811838 | Browser QA local 12/12; published parity PASS 23:25:14 UTC; exact inventory 133/133, HTTPS response ok and byte equality to docs |
| [52187688399](https://github.com/ovidiudeica/cnc/actions/runs/52187688399) | job 161379812036 | Link QA internal 7/7; external 17 HTTP 200, 8 HTTP 403, no timeout |
| [52187688433](https://github.com/ovidiudeica/cnc/actions/runs/52187688433) | job 161379811915 | cross-browser/accessibility 12/12; Lighthouse artifact 18007630500 |

All runs completed success, attempt 1, exact main SHA. Lighthouse local served pages: Home 90, About 89, Training 89, Library 90 performance; each accessibility 100, best practices 96, SEO 50. No exhaustive WCAG certification, no production performance measurement, no new binary verification of Lighthouse artifact. Privacy QA 434/434, O19 VISUAL PASS and historical evidence conserved, not rerun. Public HTTP byte parity is from authentic original CI, not a second download. Recovery manifest and checkpoint remain approved as conditional public-only rollback, not actual live restoration.

## 3. New SR-08 representative public runtime observations

Methods: direct HTTPS attempt from local environment failed with DNS resolution error; web fetch also inaccessible for both prefixes. Supported Opera Browser Connector succeeded in a dedicated audit tab. Actual browser navigation and accessibility tree observations, no new independent isolated browser context or viewport control, no pixel-level evidence claimed. No other tab content inspected, no personal records opened or submitted, no storage inspection or mutation requested. The audit tab was returned to homepage. No testing of external reference destinations or repetition of previous QA.

| ID | Requested page | Observed runtime result | Disposition |
|---|---|---|---|
| LIVE-01 | https://ovidiudeica.github.io/cnc/ | Home, EN release notice, four main navigation links, EN/RO link, Global Search button, training CTA and destinations all under /cnc/ | PASS scoped |
| LIVE-02 | /cnc/index.html?view=home&lang=ro | Acasă, RO release notice, localized navigation/CTA and English link | PASS scoped |
| LIVE-03 | /cnc/index.html?view=training&lang=ro&module=intro&lesson=intro-intro#visual-lab | normalized route adds stage=STAGE-01, retains lesson and #visual-lab; developed theory labelled not completion; Visual Lab region, SVG images Tipuri de mașini and Lanțul de comandă; language link preserves route/anchor | PASS scoped |
| LIVE-04 | /cnc/programming.html?lang=en&record=HAAS-MILL-G01 | actual redirect to /cnc/index.html?view=library&lang=en&record=gm-code#HAAS-MILL-G01; G01 expanded, educational disclaimer, 50/50 code inventory | PASS scoped |
| LIVE-05 | /cnc/index.html?view=library&lang=ro&record=gm-code#HAAS-MILL-G01 | G01 Avans rectiliniu, Romanian notice, English validation disclaimer retained (PC-OBS-02 known) | PASS scoped |
| LIVE-06 | /cnc/index.html?view=library&lang=en | 12 named collection headings, release notice and Global Search control | PASS scoped |
| LIVE-07 | https://ovidiudeica.github.io/cnc-machining-portfolio/ | GitHub Pages Site not found, heading 404, no automatic redirect observed | expected accepted continuity limitation; not new site failure |

Six current-site representative destinations observed successfully, one historical address failure expected and accepted. No new release-blocking discrepancy observed in scope. Global Search control presence only; search execution/focus, ADP interaction, owner lock and synthetic storage are not newly exercised through Opera. Preserve earlier exact-payload SR03/SR04/SR06 and CI; no inference that accessibility-tree observations prove visual geometry or absence of all JS/network errors. No new screenshot inspected (screenshot attempt returned no usable output). No independent viewport/zoom/cross-device or privacy test. Actual site behavior at sampled routes confirmed after release; not exhaustive acceptance.

## 4. RN01–14 disposition (release scope; original historical statuses not erased)

| ID | Scoped status | Evidence / residual obligation |
|---|---|---|
| RN01 | PASS | Actual rename with stable repository ID, no new repository |
| RN02 | PASS — active release scope | Exact 26-file promotion; active README, Browser QA URL, Homepage updated; historical and external references not exhaustively checked |
| RN03 | PASS — representative | Prior 156 static checks, SR06 two-prefix 24/24, live /cnc/ sampled routes and exact public parity |
| RN04 | PASS | Owner post-rename screenshots main /docs, HTTPS; exact Pages deployment SUCCESS |
| RN05 | PASS | Four delivery workflows successful at exact main; active parity URL verified; legacy configs not globally rewritten |
| RN06 | PASS — current policy | 14/14 noindex,nofollow; no stale sitemap reintroduced; indexing change separate decision |
| RN07 | PASS — representative / historical evidence conserved | Live lesson anchor, legacy G01, EN/RO paths, language-link destination; search control only live, full search interaction validated previously on exact payload |
| RN08 | PARTIAL — CONDITIONAL | Same origin path change; previous scoped synthetic checks; no real migration, reset or backup claims; actual private-data workflows remain blocked |
| RN09 | PASS — representative | Earlier loopback both prefixes; actual public /cnc/ browser observed |
| RN10 | PARTIAL | GitHub connector worked with new slug, Opera new public address; external agents/local clone config not fully inventoried |
| RN11 | PARTIAL — OWNER ACTION IF NEEDED | Three earlier CV/PDF scans no old link; live profiles and other external published links not audited or modified; owner may update after release |
| RN12 | PASS — release scope | Exact deployment SHA, 133/133 public bytes proven by original CI; new representative hosted observations |
| RN13 | ACCEPTED LIMITATION | Old Pages URL displays 404 in Opera; owner explicitly accepted possible discontinuity before rename; no new old-name repo or redirect without separate authorization |
| RN14 | SCOPED ACCEPTED / PARTIAL HISTORICAL | FA-03, exact corrected public checkpoint and local 133/133 restore; live restore, independent full backup and private-data recovery not proven; no automatic rollback or rename reversal |

## 5. CTDMR — post-release addendum (original register immutable)

Existing PC-OBS-01 (P3 tall mobile cards), PC-OBS-02 (P3 untranslated RO validation disclaimer), PC-OBS-03 (P2 anomalous whole-observation duration, not a demonstrated load-performance defect) retained, not duplicated. PC-OBS-02 re-observed live. New entries/proposed disposition:

| ID | Priority | Observation and closure criterion |
|---|---|---|
| SR08-OBS-01 | P2 | 8 external HTTP 403, availability not proven; verify legitimate human-accessible/current authoritative sources, replace only if necessary. Escalate to P0 if an actual safety-critical misinformation issue is established. Prior timeout resolved in latest run. |
| SR08-OBS-02 | P3 | Node 20 deprecation warning for actions/upload-artifact@v4; update action separately under approved maintenance with CI. No change now. |
| SR08-OBS-03 | P3 | Old public URL observed 404, accepted limitation RN13; update external active references where needed, no automatic redirect creation. Escalate if essential dependency discovered. |
| SR08-OBS-04 | P3 | External agent/local clone and professional profile references incomplete (RN10/11); verify/update only CNC references when explicitly authorized. |

B02/B03 PARTIAL — DEFERRED, not closed; any confirmed sensitive exposure returns to P0. TE-PR-01/02 corrections preserved; scoped historical semantic review 6/6 and owner accepted low residual risk. B24 historical unresolved; theory-only FA-02 accepted, no machine operation. B32 PARTIAL, actual/private recovery and advanced release mechanisms remain outstanding. DEC suspended, ADP-VE-G01–03 OPEN, VR-VE-G05 PARTIAL; RA-10/12 PASS, RA-11 PARTIAL, all diagnostic artifacts preserved. No automatic retirement or closure of any historical gate.

## 6. Final owner decision — 2026-12-27

The owner explicitly granted FA-04 only for the public educational release at https://ovidiudeica.github.io/cnc/, commit `237af72696c54e56e1d292663704c5b68bdafda1` and Docs Tree `a58f19457dfb5f14551e29a52033b2c18a5111fe`. The owner accepted SR-08, RN01–14 and the proposed CTDMR observations, without closing historical blockers, exhaustive DEC acceptance, certification of competence or authorization to process private data. FA-01–04 are SCOPED ACCEPTED for this release only. Historical production NO-GO remains unaffected. SR-08 review and owner decision complete; the owner subsequently approved the exact five-file documentary allowlist (two ADD, three MODIFY, no DELETE), one documentation-only commit and its automatic CI/Pages consequences. Permanent documentary closure remains conditional on verification of that commit and applicable automatic runs. Do not construe a later documentation-only commit as a new software release; the accepted payload remains bound to the original release commit and identical Docs Tree.

## 7. Evidence custody and restrictions

Original local report `SR08_Consolidated_Release_Acceptance_2026-12-27.md` and `SR08_Release_Acceptance_Package.zip` remain intact. The original conservation manifest records report SHA-256 `21c59863e3f62f6c411d54cf29008115d175eae99d6d61075b0a2f6ae95d3086`; nine original members were verified at prior conservation. These are retained historical facts, not a fresh binary verification. No archives, raw records, private evidence locators or screenshots are proposed for publication in this repository. Artifact links do not guarantee permanent retention; keep owner-controlled originals. See [CTDMR](CTDMR.md) for active dispositions and immutable historical statuses. No new CI, browser, payload parity or historical audits executed for documentary preparation.

V7.1.01–06 CLOSED; V7.1.07 OPEN (historical formal closure not authorized); V7.1.08 NOT STARTED; DEC SUSPENDED; O19 VISUAL PASS; Feature Freeze ACTIVE; SIM-01–14 conserved; GTH-08 OPEN; B32 PARTIAL; 12.10 OPEN; 12.11 NO-GO. No private-data processing, migration, certification, machine operation, automatic rollback, branch cleanup or historical production acceptance. No automatic lifting of restrictions by FA-04. SR-09 requires separately approved bounded maintenance or educational work packages.
