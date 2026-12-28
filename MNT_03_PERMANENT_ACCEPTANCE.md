# MNT-03 — Permanent acceptance (2026-12-28)

MNT-03 CLOSED — scoped documentary/educational reference maintenance only. Owner authorized publication and subsequent documentary closure separately.

## Identity and custody
- Validation: f4891064e8c536e79e4a07aa2d13f8faae5549e7; R05–R06 CLOSED, CI 4/4 PASS.
- R03 package SHA-256: 00cbd371e259f17c2594d5eefdc7ffe389d8b67253ede65e33213d6deff4ae54; R04 evidence SHA-256: 406fe577c0cd5acd63876922dccd44f2bf8964e9f80c40f3e5fc91fadeab4019. Historical custody claims retained, not rehashed.
- Publication: 667adffbe53997f7d9785af34438f2d71401cb37; parent 127e752dfa0c77936e43ed9f0fe355ad08b5a0a6; root 793d8b9b226f168ccb91226cc1512aec7ca7e2fc. One guarded non-force commit; six modifications, no additions/deletions or other changes.
- Candidate Tree b5e1558ff8127491339c8b71a948d127cd60e307; Docs Tree f2cfd4b7b3adc1536415d0da17594ca8f0cd3e58; both exactly match validation.
- [Publication diff](https://github.com/ovidiudeica/cnc/compare/127e752dfa0c77936e43ed9f0fe355ad08b5a0a6...667adffbe53997f7d9785af34438f2d71401cb37).

| Path | Validated Git blob |
|---|---|
| candidate-v7/assets/v7-library/document-identities.mjs | c0c1b0b4e440560d2c0c0d58177984f95d6bf592 |
| candidate-v7/assets/v7-library/programs.json | 7a60cc24fe4a1b15eb88a5ce14a08a4dadf6adb0 |
| candidate-v7/shell.spec.mjs | 690f60021438a9562676f2547b52981e57701118 |
| candidate-v7/stable-reference-navigation.test.mjs | d671ee3d5ee7ae821af6505ab677dc1097e85ac8 |
| docs/assets/v7-library/document-identities.mjs | c0c1b0b4e440560d2c0c0d58177984f95d6bf592 |
| docs/assets/v7-library/programs.json | 7a60cc24fe4a1b15eb88a5ce14a08a4dadf6adb0 |

## Original CI and deployment evidence
| Run | Job and result |
|---|---|
| [52202771621](https://github.com/ovidiudeica/cnc/actions/runs/52202771621) | 161428179226: Node 31/31, Playwright 344/344, additional suites 12/12 and 2/2 |
| [52202771627](https://github.com/ovidiudeica/cnc/actions/runs/52202771627) | 161428179774: browser 12/12, Published parity PASS |
| [52202771629](https://github.com/ovidiudeica/cnc/actions/runs/52202771629) | 161428179277: stable reference 7/7; external HTTP 403 advisory |
| [52202771790](https://github.com/ovidiudeica/cnc/actions/runs/52202771790) | 161428179258: cross-browser/accessibility 12/12; Lighthouse artifact 18013755850 |
| [52202769530](https://github.com/ovidiudeica/cnc/actions/runs/52202769530) | build 161428184320, report 161428342541, deploy 161428342590: all success; exact pages_build_version and deployment ID equal publication SHA |

Original logs inspected at final acceptance. SRN-03 24 identities, SRN-05 78 associations, modified EN/RO browser test at shell.spec.mjs:510 (#113, 830 ms) PASS: 23 retrieved, 0 alternate-retrieved, 1 indexed-only, DOC-014 alias, 13 affected Haas entries, 50 code entries, no active historical URL, safe link attributes and warnings retained. Lighthouse Home/Training 90, About/Library 88 performance; accessibility 100, best practices 96, SEO 50 across four EN views; lab observations, not production performance certification. [Artifact](https://github.com/ovidiudeica/cnc/actions/runs/52202771790/artifacts/18013755850).

## Live acceptance
Opera accessibility tree inspection on 2026-12-28: [EN](https://ovidiudeica.github.io/cnc/index.html?view=library&record=documentation&lang=en#DOC-014) and [RO](https://ovidiudeica.github.io/cnc/index.html?view=library&record=documentation&lang=ro#DOC-014) 2/2 PASS. Both displayed canonical DOC-haas-mill-m-codes-ro, retrieval date 2026-12-28, localized original documentation link and full technical verification pending warning. Exact active URL: https://www.haascnc.com/ro/service/online-operator-s-manuals/mill-operator-s-manual/mill---m-codes.html . Historical legacy-aem URL retained as metadata, not active link. CI HTTP 403 non-gating; retrieved status based on prior Opera consultation, not CI retrieval. Exact technical edition not independently confirmed; not execution validated, not runnable, no machining authorization. Live evidence is textual observation, not pixel screenshots or a fresh external Haas retrieval.

## Restrictions and evidence retention
Original run/job links and identifiers are recorded, not a permanent binary archive; GitHub retention applies. No new archive copy or hash verification claimed. R03–R06 originals and historical acceptance remain undisturbed. FA-01–04 remain scoped to their original release. Feature Freeze ACTIVE; SIM-01–14 conserved; GTH-08 OPEN; B32 PARTIAL; B02/B03 PARTIAL; B24 U; DEC SUSPENDED; V7.1.07 OPEN; V7.1.08 NOT STARTED; 12.10 OPEN; 12.11 NO-GO; historical production NO-GO. No automatic authorization of further work. Documentary commit verification and applicable automatic runs remain separate from completed software acceptance.
