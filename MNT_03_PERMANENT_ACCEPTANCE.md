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

## Final documentary and custody acceptance (2026-12-28)

The preceding retention statement describes the earlier checkpoint. Subsequent acceptance in the owner conversation closed MNT-03 Permanent Evidence & Documentation Closure, 13/13 criteria PASS, without extending software or FA scope. Documentary commit `ca7d401776d624ec7197f69b21c245d4d6dfbe4b`: CI 4/4 PASS and automatic Pages PASS. Four original artifacts and fourteen original log archives are physically retained in the private evidence folder; no private access links are published here.

| Artifact ID | Run ID | Bytes | SHA-256 (GitHub manifest and Drive match) |
|---|---|---:|---|
| 18012557393 | 52202769530 | 194416 | 2c3eb7e8bc069ee728213d107327579706eebb469bcfd7673c19fab42a625b3b |
| 18013755850 | 52202771790 | 467147 | c4061ad55774d376fac413bed0fc69cf09902b17ff0a2223f5876f591d98ef2f |
| 18012743797 | 52204345145 | 194401 | f26b7aba36529f9f6940e2040034eeef64a82d91a842efd2469085bee6b3122a |
| 18012189447 | 52204346586 | 438106 | b54d9676ddf60eec55d75c1307df962b8ad718c9095655b83f8d0a21a5bf4347 |

| Original log archive | Bytes | Drive SHA-256 | GitHub run | Job IDs |
|---|---:|---|---|---|
| logs_141144075647.zip | 71230 | 123affe54a68b2ec84c7a2c50ee0cb99323d849ec2c2504a1a808f1f2b764d5d | 52200464650 | 161420828034 |
| logs_141144075827.zip | 96952 | 0cc84b2d5604bd40398aca9c13f0eabc0984cd21f232ad56ccd6caac49dae66b | 52200464734 | 161420828431 |
| logs_141144075863.zip | 13482 | 08bb2bab63180f56403d55a8a1d76c1e15c701c059890ac63c48aaa8715c6048 | 52200464742 | 161420828027 |
| logs_141144075927.zip | 67496 | 663685204d12523e6b2aa318e0e6c4f1a4644f222d400eda85eb7ec6fc7e2859 | 52200464779 | 161420828194 |
| logs_141150410769.zip | 26988 | 82a3cd177e892fdb5c8f3377762c148fede490bc85e3cee9bda35bb06f2add4b | 52202769530 | 161428184320, 161428342541, 161428342590 |
| logs_141150416322.zip | 97124 | 9f8c1d2049800521867fff225b40cb909448053635d39a7bf56b7e3f34687b25 | 52202771621 | 161428179226 |
| logs_141150416353.zip | 68859 | 8f28b0f7de20c3729596b9f4bf3a309068d517014a8406d855e8c36cc6222960 | 52202771627 | 161428179774 |
| logs_141150416365.zip | 13520 | 9fe14b2a6b6fe7c86a69b6727858c65fd0fed3cc38dc994600eea483ab8eb305 | 52202771629 | 161428179277 |
| logs_141150416767.zip | 71006 | 2e63fddc450643ff2b10bfbb26e9ec7f37db4b19c0813d03b4c79f6224fc8b25 | 52202771790 | 161428179258 |
| logs_141154793517.zip | 26981 | 5b0d75be948f58cd070e2e702589bb2e0b5a360ad59945feadffd2b4999f0a4a | 52204345145 | 161433264012, 161433451021, 161433451112 |
| logs_141154797145.zip | 71109 | ed3a1a42dbb6c53cc70145e9e4713e314a949f8b0b3f4c13a5c19172bab41117 | 52204346586 | 161433262738 |
| logs_141154797207.zip | 97698 | 5a07440893ea4b3b5a5219dba8684119d80291323420802997715689e53a1b0f | 52204346621 | 161433262817 |
| logs_141154797229.zip | 68683 | 1e6649039f181345b5d5b2a3f2ea00cd1db84c89405bd8aad8aa2225a29cf673 | 52204346625 | 161433262986 |
| logs_141154797270.zip | 13464 | 0ec0132a83e98b57a759582f93caf1d112d36bb60de73c236a0932cd63713791 | 52204346640 | 161433262902 |

Prior acceptance recorded independent SHA-256 matching Drive metadata and ZIP/CRC checks 14/14; provenance matched 14 runs and 18 jobs across validation, publication and documentary SHAs. Text comparison used job names, lengths, line counts, endpoint timestamps and FNV-1a after BOM removal. FNV-1a is non-cryptographic; no independent GitHub ZIP SHA-256 manifest was available, so ZIP-to-ZIP cryptographic identity is not certified. These are preserved prior acceptance findings, not new tests.

All restrictions above remain unchanged; SR08-OBS-01 remains OPEN. MNT-09 documentary reconciliation does not authorize software, DEC or 12.11.
