# V7 — Consolidated Technical Debt & Maintenance Register (CTDMR)

## F5 scope reconciliation — 2026-12-30

F5 repository baseline `15dd6dbb3b537df738a7720d50d5c1409ee29d4c`; Docs Tree `84ecb4c4ab7452153bbf23bcee5e23758e2dffe6`; Candidate Tree `b5e1558ff8127491339c8b71a948d127cd60e307`. Current strategic direction is Personal Professional Learning Portfolio. RCA-03 OWNER APPROVED — CLOSED; five historical branches retained. PPV-R03 HOLD, P2-07 OPEN, Feature Freeze ACTIVE, PSR-05 SUSPENDED and all historical residual obligations remain in force. V7/MNT-03 acceptances below remain scoped to their original identities. No B/RN status, count, observation, gate or authorization is changed; no live parity acceptance is granted.

## MNT-03 disposition — 2026-12-28

MNT-03 CLOSED for `667adffbe53997f7d9785af34438f2d71401cb37` only; [permanent evidence](MNT_03_PERMANENT_ACCEPTANCE.md). Haas reference publication accepted EN/RO; HTTP 403 remains advisory and full technical verification pending. SR08-OBS-01 remains OPEN for unresolved external availability; no historical B/RN status, counts or other observation changed. Feature Freeze, SIM-01–14 and all formal restrictions remain in force.

Final MNT-03 permanent evidence and documentation closure: 13/13 PASS; four artifacts and fourteen log archives retained, 14 runs and 18 jobs correlated within documented methodological limits. See the [permanent acceptance manifest](MNT_03_PERMANENT_ACCEPTANCE.md). This addendum changes no B/RN status, count, observation, gate or authorization.

## Current disposition — 2026-12-27, after scoped FA-04 acceptance (historical release scope)

This addendum governs the public educational release only. The original strategic register below is an unchanged historical snapshot; historical statuses and proposed/pre-release labels in that snapshot are not current operational instructions. Do not count dependent registers as additional canonical B IDs. See [public release acceptance](V7_PUBLIC_RELEASE_ACCEPTANCE.md) for exact SHA, evidence and RN01–14. Release commit `237af72696c54e56e1d292663704c5b68bdafda1`; Docs Tree `a58f19457dfb5f14551e29a52033b2c18a5111fe`. FA-01–04 SCOPED ACCEPTED, not global gates. SR-07 CLOSED; SR-08 owner acceptance granted, permanent record integration authorized; documentary closure subject to verification of the single approved documentation-only commit and applicable automatic runs. B02/B03 PARTIAL — DEFERRED POST-RELEASE MAINTENANCE, scoped low residual risk accepted for six historical fields only; no assertion that all history is safe. B24 U; B32 PARTIAL; GTH-08 OPEN. B01–41 historical counts 6 R / 18 P / 15 O / 1 U / 1 U-BLOCKED remain unchanged. Mandatory public-release dispositions accepted; conditional private-data, recovery, authentication and historical production gates remain in force. RN08/10/11 PARTIAL; RN13 ACCEPTED LIMITATION (old Pages URL observed 404); RN14 SCOPED ACCEPTED / historical recovery incomplete. Other RN items are scoped PASS as recorded in release report.

| ID | Priority | Status / acceptance criterion |
|---|---|---|
| PC-OBS-01 | P3 | OPEN: tall mobile library cards; targeted usability review before any optional change. |
| PC-OBS-02 | P3 | OPEN: untranslated validation disclaimer in RO references, re-observed live; preserve meaning and verify translation. |
| PC-OBS-03 | P2 | OPEN: anomalous first whole-observation duration; isolate cause before claiming website performance defect. |
| SR08-OBS-01 | P2 | OPEN: eight HTTP 403 external references; availability unconfirmed, prior timeout resolved; verify authoritative destinations; P0 if actual safety-critical misinformation established. |
| SR08-OBS-02 | P3 | OPEN: Node 20 deprecation for upload-artifact@v4; separate dependency change and applicable CI. |
| SR08-OBS-03 | P3 | ACCEPTED LIMITATION / follow-up OPEN: old Pages URL 404; update active external links if needed; no new redirect repository without permission. |
| SR08-OBS-04 | P3 | OPEN: external agent/local configuration and professional profile reference reconciliation; no live profile change without permission. |

DEC PEI-IMP-02–07 SUSPENDED, not complete. ADP-VE-G01–03 OPEN, VR-VE-G05 PARTIAL, RA-10/12 PASS, RA-11 PARTIAL; retain exact diagnostic evidence and strict runtime/derived distinction. No reopening DEC automatically. V7.1.07 remains OPEN; V7.1.08 NOT STARTED; Feature Freeze and SIM-01–14 conserved; 12.10 OPEN, 12.11 NO-GO, historical production NO-GO. No confirmed new P0 identified in scoped SR-08, but any actual security, privacy, data loss or safety defect escalates immediately. Keep original evidence outside this public documentation where appropriate; no archive uploads or private records. Artifact retention is a separate task, not established by links.

## SR-09 proposed execution order — not authorized here

1. Establish one bounded work item at a time; review new P0 reports immediately. MNT-01/02: privacy/history and safe recovery only under appropriate separate authorization; no protected records processing by default. Preserve originals and review artifact retention before expiration.
2. MNT-03/08/09: address concrete reference availability, translation, dependency warnings and active URL/documentation follow-ups in small increments, with source-to-claim review for safety-critical CNC content. Do not redesign functioning surfaces.
3. MNT-05: address measured usability/performance defects only when confirmed. MNT-04: retain DEC suspended until proportionate scope and explicit authorization. MNT-06/07 and protected workflows remain gated; no automatic transition to 12.11.
4. Parallel educational track: resume Lesson 04 only after confirming last learning checkpoint and authentic lesson source; develop EN/RO theory, examples and exercises progressively. No personal performance records in public content; no practical certification. Every content or maintenance change has its own exact allowlist, applicable tests and approval before release.

---

## Historical strategic register — immutable source snapshot

The following original text is retained verbatim for traceability. Its dated proposals and HOLD/NOT GRANTED labels describe the earlier baseline and are superseded **only for the limited public-release dispositions above**. No historical blocker status is erased.

# V7 — Consolidated Technical Debt & Maintenance Register (CTDMR)

**2026-12-27 | Propunere pentru aprobarea proprietarului | READ-ONLY strategic rebaseline**

## 1. Identitatea și regula de decizie

- Repository: `ovidiudeica/cnc-machining-portfolio`.
- Baseline documentar și HEAD candidat observat: `9256d2dcda24cde630eaf78a111a1e45b92e13f1`; root tree `30c7b56a9c4c8bef60687b29482857bf98d40026`; candidate tree `4f2ba1f25e77302aa2e23087dca8ce51061efe84`.
- `architecture-v7`: `dd69469685f2aee10cc7d6ff2362867086f77e88`; `diagnostic/adp-g02`: `ee25e2b944076eeefc09c89d0cb758ad00bbabba`; `main`: `1916bb774de4e5472e1a09e6f5971745bf7b0220` (observate read-only în această operațiune).
- Main docs tree `d1e643a05c143ccafc0fc99ece82b22aad80024b` și fișierul public intro.json au blobul corectat `60480df53b86be5c52083aa65fb681e530ef983c`, identic cu candidatul. Aceasta confirmă corecția în Git, NU deployment-ul live, lipsa expunerii istorice sau clearance semantic. Nu s-au accesat datele mixte ori istoricul sensibil.
- PEI-IMP-01 PASS istoric; PEI-IMP-02–07 suspendate în planul de lucru, nu finalizate. Nu se reia implementarea fără o nouă decizie. Contractul DEC-PEI-01–24 și pilotul rămân referințe.
- Statuturile originale B: R=rezolvat în scopul documentat; P=parțial; O=deschis; U=neconfirmat; U/B=neconfirmat/blocat. Prioritatea propusă nu modifică statutul istoric. Total original: 6 R / 18 P / 15 O / 1 U / 1 U-BLOCKED.
- P0 = obligatoriu înainte de release (sau înainte de acțiunea condiționată); P1 = risc important, verificare minimă înainte de release sau limitare explicită aprobată; P2 = mentenanță tehnică eligibilă pentru amânare; P3 = optimizare/curățare. Când un subelement are risc mai mare decât categoria, riscul superior prevalează.
- RLS = cerința minimă înainte de release; COND = numai dacă se activează domeniul respectiv, altfel suspendare cu justificare; MNT = eligibil pentru post-release după aprobare; KEEP = conservă regresia/scopul deja validat. Niciun MNT nu este declarat CLOSED. Orice defect concret de securitate, confidențialitate, pierdere de date sau siguranță CNC revine automat la P0.

## 2. Registrul canonic B01–B41

Sursa fiecărui statut istoric: [ADR-001, registrul B01–41, liniile 78–120](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_ADR_001_AND_BLOCKER_RECONCILIATION.md#L78-L120). Aplicabilitate SIM din addendumul aceluiași document, liniile 183–189. Dovezile și criteriile de mai jos sunt o reconciliere documentară, nu retestare.

| ID | Istoric | Prioritate propusă | Dispoziție propusă | Impact / condiția de release și criteriul de închidere restant |
|---|---|---|---|---|
| B01 | O | P0 | RLS + COND | Clasificarea datelor: exact payload public fără valori private/neclasificate; inventarul real complet numai în mediu protejat. Închidere istorică: dispoziție record/field D01–07 verificată. |
| B02 | P | P0 | RLS + MNT | Istoric Git: suspiciunea TE-PR necesită evaluare și decizie de limitare înainte de release; auditul extins al istoricului poate continua ulterior numai dacă riscul curent a fost gestionat. Codex/mediu autorizat. |
| B03 | P | P0 | RLS + MNT | Artefacte/loguri/deployment vechi: evaluarea expunerii suspectate și oprirea expunerii confirmate sunt obligatorii; inventarul integral de arhive ulterior numai după dispoziție sigură. |
| B04 | O | P0 | RLS + MNT | Backup: acceptarea existenței copiei locale nu este dovadă de restore. Stabilire checkpoint sigur, manifest și metodă proporționată de recuperare; backup independent complet rămâne restant. Nu repeta inspecția laptopului. |
| B05 | R | P2 | KEEP | TTY/CLI validat prin raportul owner; retest doar dacă mediul se schimbă. |
| B06 | U/B | P0 condițional | COND | Protecția plaintext, ACL, sync, temp/paging. Nicio procesare privată fără mediu validat; decizie de neaplicabilitate doar pentru release fără date reale, nu închidere istorică. |
| B07 | P | P1 | COND + MNT | Backup browser, schema1, import/restore real și reconciliere. Nu migra sau suprascrie în release; verifică non-distructiv dacă funcția este folosită. |
| B08 | R | P2 | KEEP | Cititori arhive canonice/legacy; păstrare compatibilitate. |
| B09 | R | P0 condițional | KEEP + COND | Restore independent validat sintetic, nu actual. Restore real obligatoriu pentru migrare/distrugere, legat de B04/B39. |
| B10 | R | P2 | KEEP | Integritate set și fault tests sintetice; fără afirmație de rezistență la power loss. |
| B11 | P | P0 condițional | COND + MNT | Output incomplet: fail-closed pentru date reale; mecanisme avansate și recuperare ulterioară fără procesare sensibilă în release. |
| B12 | O | P1 | COND + MNT | Mapare istorică: nu importa automat sau inventa rezultate; păstrează originale; verifică maparea doar când este autorizată. |
| B13 | R | P1 | KEEP | Shell/rute: regresie și smoke pentru candidatul final, inclusiv noul base path. |
| B14 | P | P0 condițional | RLS + COND | Owner Mode/private session: publicul nu primește înregistrări private; nu activa flux real de date; contractele lock/import/export protejate rămân condiționate. |
| B15 | P | P1 | RLS + MNT | Motoare interactive/adaptive/simulări: funcțiile publice esențiale valide; fără regresii sau afirmații nesigure. Echivalența legacy exhaustivă ulterior. |
| B16 | P | P1 | RLS + MNT | Proiecție lecții: acces la 192 lecții/16 amplasări/52 carduri; starea rezumat/dezvoltat explicită; vizual reprezentativ. Paritatea exhaustivă istorică ulterior; public Print retras conform ULI. |
| B17 | P | P1 | RLS + MNT | EX-004–050 / PRJ-003–010: dispoziția diferențelor relevante și fără metadate inventate; completarea exhaustivă din surse autorizate ulterior. |
| B18 | P | P1 | RLS + MNT | Search/Library IDs: rute și rezultate publice coerente, fără date excluse; CFP12 615 intrări sintetic, fără materializare autentică. Restul ulterior. |
| B19 | P | P1 | RLS + MNT | Deep links și aliases: smoke rute relevante, inclusiv vechi/nou; întreaga matrice legacy ulterior. |
| B20 | R | P0 | KEEP | Privacy route regression: conservă testele, orice leak concret blochează release. |
| B21 | P | P0 | RLS + MNT | Allowlist/URL/History API: fără date private în rute, query, rețea sau storage; scenarii reziduale necritice ulterior. |
| B22 | P | P1 | RLS + MNT | Responsive grids: verificare reprezentativă și controale utilizabile; matrice dispozitive/zoom exhaustivă ulterior. |
| B23 | O | P0 condițional | RLS + COND | Notes/Mistakes: fără eliminare distructivă sau pierdere de date; înlocuitori și recuperare înaintea oricărei eliminări. |
| B24 | U | P0/P1 | RLS + MNT | Referințe CNC: verifică afirmațiile restante cu impact de siguranță și aplicabilitatea; exclude/etichetează afirmațiile neverificate. Revizuirea externă/exhaustivă ulterior, fără certificare. |
| B25 | P | P2 | MNT | Mastery truth table; criterii ierarhice și best/latest. Nu promova mastery automat. |
| B26 | O | P2 | MNT | Official mastery: 22 skill definitions/mapare/proveniență; fără certificare ori rezultate oficiale în release. |
| B27 | P | P1 | RLS + COND | Records/journal/certificates: păstrare originale și câmpuri minime aprobate; reconcilierea efectivă protejată ulterior, fără atribuirea de rezultate reale. |
| B28 | P | P2 | MNT | Retention/performance: politici și volum mare, limite, îmbunătățiri. Nu promova rezultate neverificate. |
| B29 | O | P0/P2 | RLS + MNT | Aprobare owner exact SHA/diff/payload înainte de publicare; advanced authenticated workflow distinct, eligibil numai în afara scope-ului public educațional, nu simulate auth. |
| B30 | O | P1 | RLS + MNT | Renderer/index: versiunea publică coerentă și fără synthetic demo; materializare revizie privată autentificată ulterior. |
| B31 | P | P2 | MNT | Staging/reimport/handover real: fără activarea fluxului privat până la validare. |
| B32 | P | P0/P2 | RLS + MNT | Release integrity și recuperare sigură obligatorii; CAS durabil/interproces, crash recovery și automatizare avansată ulterior. |
| B33 | O | P2 | MNT | Lifecycle avansat, provenance, policy/version, independent de rezultate; nu publica rezultate/mapping neautorizat. |
| B34 | O | P0 | RLS | Privacy publicare: verificare semantică exact payload, allowlist, fără D06/D07 sau material privat în Git/CI/Pages, autorizare exactă; niciodată amânare a unei scurgeri. |
| B35 | P | P1 | RLS + MNT | Regresie aplicabilă pentru release exact; CI anterior păstrat; istoric și cross-product complet ulterior. |
| B36 | O | P1 | RLS + MNT | Compatibilitate browser/device: smoke EN/RO, desktop/mobil și browsere reprezentative; acoperire exhaustivă ulterior. |
| B37 | O | P1 | RLS + MNT | Accesibilitate/performance: keyboard, focus, contrast/reflow și funcții esențiale; audit complet WCAG/AT/real-device ulterior, fără certificare. |
| B38 | O | P0 | RLS | Exact release candidate, inventar, SHA, checks aplicabile, limitări și aprobare explicită; orice schimbare invalidează acceptarea exactă. |
| B39 | O | P0 | RLS | Recovery manifest sigur, procedură de revenire, verificare bytes/Pages și smoke; vechiul V6.2.3 nu este implicit sigur. Restore efectiv/independent neconfirmat. |
| B40 | O | P3 | MNT | Warning runtime/dep, lock/transitive dependencies: dispoziție noncritică; securitatea critică P0. |
| B41 | O | P3 | MNT | Curățare ramuri/artefacte și documentație numai după release stabil, copii și aprobare separată. Rename pre-release separat de cleanup. |

## 3. Registre istorice dependente (nu sunt blocaje noi numărate dublu)

Sursa: [Final Integration Audit, P/DP/PB/OL](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_FINAL_INTEGRATION_AUDIT.md#L5-L65). Stările sunt istorice, înregistrate înaintea SIM, și nu sunt actualizate automat. P01–10 de aici sunt obiectivele de integrare, nu P01–08 publication aliases.

| ID | Istoric | Prioritate/decizie propusă | Mapare/condiție |
|---|---|---|---|
| P01 | PARTIAL | P1 RLS/MNT | B13–19,22,27: paritate secțiuni/rute/conținut/records |
| P02 | PARTIAL | P1 RLS/MNT | B22,36,37: responsive/zoom/devices |
| P03 | PARTIAL | P0 RLS/COND | B01–12,14,29,34: privacy, clasificare, backup și autoritate |
| P04 | PARTIAL | P0 COND | B01,07,12,23,27: conservare înainte de eliminare |
| P05 | PARTIAL | P2 MNT | B25–28,33: mastery/hierarchy |
| P06 | PARTIAL | P1 RLS/MNT | B19,22,37: accesibilitate/focus |
| P07 | PARTIAL | P2 COND/MNT | B14,31: handover privat numai după validare |
| P08 | PARTIAL | P0 RLS + P2 MNT | B29–34,39: autorizare/recuperare vs automatizare |
| P09 | PARTIAL | P1 COND/MNT | B07–12,18,27: mapare istorică |
| P10 | PARTIAL | P1 RLS/MNT | B18–21,30: search aprobat |

| ID | Istoric | Prioritate/decizie propusă | Restant / criteriu |
|---|---|---|---|
| DP-01 | S | P0 RLS/COND | Clasificarea celor 33 categorii, actual review doar dacă este autorizat |
| DP-02 | S | P1 KEEP | Scheme acceptate și respingere unsupported |
| DP-03 | P | P1 RLS/MNT | Politică profil extern, duplicare |
| DP-04 | O | P0 RLS + P2 MNT | Aprobare owner obligatorie; auth avansat separat |
| DP-05 | P | P0 RLS | Audit artefact Pages final |
| DP-06 | P | P1 RLS/MNT | Search izolat/materializare aprobată |
| DP-07 | P | P0 COND | Originalele excluse, actual review protejat |
| DP-08 | P | P2 MNT | Credential contract complet, fără pretenții noi |
| DP-09 | P | P2 MNT | Progress mapping global |
| DP-10 | S | P1 KEEP | Fără official mastery neverificat |
| DP-11 | O | P1 COND/MNT | History/records reconciliation |
| DP-12 | C | P0 COND | Encrypted destination dacă necesar |
| DP-13 | S | P2 KEEP | v2/v5/schema1 readers |
| DP-14 | P | P0 RLS + P2 MNT | Exact digest, auth separat |
| DP-15 | S | P2 KEEP | QA synthetic-only |
| DP-16 | S | P3 KEEP | Drive nu este obligatoriu în increment |
| PB-01 | P | P0 RLS/COND | Clasificare/dispoziție exactă |
| PB-02 | O | P0 RLS | Review semantic/owner |
| PB-03 | P | P0 RLS | D06/D07 deny + expunere suspectată |
| PB-04 | S | P2 KEEP | IDs/criterii/proveniență |
| PB-05 | O | P0 RLS/MNT | Backup/restore proporționat; independent complet separat |
| PB-06 | C | P0 COND | Encrypted restricted set |
| PB-07 | C | P0 COND | Plaintext environment |
| PB-08 | S | P1 KEEP | Owner Mode opțional |
| PB-09 | S | P2 KEEP | Compatibilitate v2/v5 |
| PB-10 | S | P2 KEEP | Schema1 |
| PB-11 | P | P0 RLS/COND | Recover actual, nu doar sintetic |
| PB-12 | P | P0 COND/MNT | Fault handling/plaintext/power loss |
| PB-13 | O | P0 RLS + MNT | Historical exposure (B02/03) |
| PB-14 | S | P3 KEEP | Fără Drive/VeraCrypt obligatoriu |
| PB-15 | P | P0 RLS | Fără credentials, audit final |
| PB-16 | S | P0 KEEP | Fără acțiuni distructive |
| OL-01 | PASS | P2 KEEP | TTY/raw mode |
| OL-02 | PASS | P2 KEEP | Hidden input |
| OL-03 | PASS | P2 KEEP | Unicode |
| OL-04 | PASS | P2 KEEP | Cancel/mismatch |
| OL-05 | BLOCKED | P0 COND | Protected encrypted storage |
| OL-06 | BLOCKED | P0 COND | ACL/temp/paging/sync |
| OL-07 | BLOCKED | P1 COND | Migrare reală doar autorizată |
| OL-08 | BLOCKED | P0 COND/RLS | Independent recovery; minimul B04/39 la release |
| OL-09 | BLOCKED | P0 COND/RLS | Restore real; minimul B04/39 la release |
| OL-10 | BLOCKED | P0 COND | Incomplete outputs, no plaintext exposure |

### Aliasurile istorice conservate
I01–13 mapate, în ordine, la B13; B14; B15; B16; B18; B25/26; B29–33; B19–21; B01–12/34; B35; B36; B37; B38/39. Publication P01–08: B29; B30; B34; B31; B32; B33/26; B36–39; B40. Content C01–07: B15–17; B18/19; B01/21; B17/18/26; B35–37; B04/07/12/27; B29–34/38/39. A/R mai vechi rămân prin sursa canonică, fără închidere separată inventată. AD-01–15/D01–07/SIM-01–14 sunt contracte normative, nu defecte numărate suplimentar. S = scoped, C = conditional, conform sursei DP/PB.

## 4. Restanțe de integrare, governance și content parity

| ID | Stare conservată | Prioritate și decizie | Criteriu restant |
|---|---|---|---|
| FA-01 | HOLD | P0 RLS | Exact payload semantic review; TE-PR, B01/B34 și B02/B03 dispoziție |
| FA-02 | PARTIAL/HOLD | P0/P1 RLS | Technical claims CNC/safety relevante; limitare explicită pentru conținut neverificat, B24 |
| FA-03 | PARTIAL/HOLD | P0 RLS | Checkpoint recuperabil privacy-safe, bytes, backup/restore scope și procedură, B04/B38/B39 |
| FA-04 | NOT GRANTED | P0 RLS | Decizie explicită de acceptare pe scope/SHA, nu acordată de acest registru |
| TE-PR-01 | Corectat în Git; expunere/deployment neconfirmate | P0 RLS | Verifică doar distribuția publică efectiv servită și dispoziția incidentului suspectat |
| TE-PR-02 | Corectat în Git; expunere/deployment neconfirmate | P0 RLS | Aceeași verificare; fără citarea textului sensibil |
| GTH-08 | OPEN | P2 MNT, P0 dacă se activează auth | Trusted provider și authority reală, fail closed; nu se activează în scope educațional fără decizie |
| AGR03 | PARTIAL | P2 MNT | checkout/tree/manifest binding complet |
| AGR-G13 | UNAVAILABLE | P2 MNT | Evidență autentică indisponibilă; fără simulare de succes |
| AGR-G20 | Equivalence unresolved | P2 MNT | Reconciliere specificație istorică cu REC/AGRI36–45 |
| AGR-G21 | Equivalence unresolved | P2 MNT | Idem |
| AGR-G22 | Equivalence unresolved | P2 MNT | Idem |
| AGR-G23 | Equivalence unresolved | P2 MNT | Idem |
| AGR-G24 | Equivalence unresolved | P2 MNT | Idem |
| AGR-G25 | Equivalence unresolved | P2 MNT | Idem |
| EXP-G06 | OPEN | P2 MNT | Atomic replay/concurrency CAS; autoritate reală neactivată |
| EXP-G07 | OPEN | P2 MNT | Replay/TOCTOU/transfer, fără garanție de atomicitate |
| AGR05–08 | Provider boundary unchanged | P2 MNT / COND | Identitate, autorizare, independență și revocare, fără self-auth simulat |
| AGR09 | Residual | P2 MNT | Effective governance/inherited rules/plan/bypass |
| AGR10 | Residual | P2 MNT | Check identities/head/merge binding și enforcement |
| AGR11 | Residual | P2 MNT | Protecții, recovery, lockout și verificare |
| AGR12–14 | Partial/requirements retained | P0 RLS + P2 MNT | Exact-byte pre-exposure pentru conținut public; advanced auth/transfer ulterior |
| AGR15–16 | Scoped synthetic | P2 KEEP | Conservă QA, nu promova authority |
| GOV07 | NOT STARTED | P2 MNT | Ruleset 30521875 consemnat disabled; activation/recovery enforcement separat |
| RIR01 | Scoped | P0 RLS/COND | Reconciliere metadata/classificare/backup, numai gap-uri aplicabile |
| RIR02 | Scoped | P1 RLS/MNT | Paritate diferențe relevante, nu echivalență istorică |
| RIR03 | Scoped technical PASS | P1 RLS/MNT | CFP12 synthetic index, nu production materialization |
| RIR04 | PARTIAL | P1 COND/MNT | Destinații conservare și achievement contracts reale |
| RIR05 | PARTIAL | P2 MNT | 22 skill definitions și mapping real autorizat |
| RIR06 | Scoped synthetic PASS | P2 KEEP/MNT | Hardlink/TOCTOU/reimport, fără dovadă de securitate filesystem universală |
| RIR07 | Gated/PARTIAL | P2 MNT / COND | Trusted provider/exact pre-exposure authority |
| RIR08 | HOLD | P0 governance decision | Parent acceptance, păstrează legacy NO-GO; scope F01–05 distinct |
| SK01–08 | BLOCKED | P2 COND/MNT | Protected definition-only extraction și mapare 22 skills; nu citi mixed source fără autorizare |
| OD-01 | CLOSED | P2 KEEP | Original archives retained |
| OD-02/03 | OWNER ACCEPTED (selection) | P0 COND | Alegerea mediului nu demonstrează protecția |
| OD-04 Phase A | Scoped metadata PASS | P2 KEEP | Conservă raportul |
| OD-04 Phase B | PREPARED/HOLD; suspended by SIM | P0 COND/MNT | Protected inventory/backup/restore real separat |
| RET-G05 | PARTIAL | P2 MNT | Peak/leaks |
| RET-G06 | PARTIAL | P2 MNT | Max capacity |
| RET-G07 | PARTIAL | P2 MNT | End-to-end performance |
| RET-G08 | PARTIAL | P2 MNT | Direct retention digest binding |
| CFP12 | Scoped technical PASS | P1 RLS/MNT | 615 index entries scoped synthetic; validate public destinations and defer authenticated production graph |
| UPM48 | Scoped technical PASS | P0 RLS | Physical exclusion of synthetic demo/fixtures/tools/tests from exact public payload; smoke no activation |
| FF01/02 | Formal residuals retained | P1 RLS/MNT | Conservă software closure scoped, reconcile applicable residuals; no new feature |
| CIM07/08 | Scoped evidence | P2 KEEP/MNT | Synthetic assertions and coverage; browser/device exhaustive later |
| CIM10 | COMPLETE | P2 KEEP | Original CI evidence retained; no rearchive of verified originals |
| B40 maintenance disposition | OPEN | P3 MNT | Document risk of noncritical dependency warnings; critical fixes P0 |
| BA01–10 / BK01–04 | Proposed/conditional | P0 COND | Protected backup scope, verified copy and recovery before actual migration/destructive work; no repeat laptop audit |

CFP-01–15 (historical accepted remediation requirements, not a claim each remains defective): 01 historic diagram/illustration mapping P2; 02 stable visual IDs/labels P1; 03 revision card parity P2; 04 quiz feedback P1; 05 session randomization P2; 06 adaptive transient/no mastery P1; 07 3 tools/10 simulations P1; 08 exercise metadata P1; 09 project references P1; 10 stable topic IDs/aliases P1; 11 stable document IDs P1; 12 plan search P1; 13 technical references P0/P1; 14 public Print withdrawn under ULI, P2 historical only, isolated review protected; 15 distinguish reference summaries P1. Reuse accepted scoped evidence; only remaining applicable defects or gaps require work. Source: V7_HISTORICAL_EXPOSURE_AND_CONTENT_PARITY_AUDITS.md. Other historical subcriteria remain linked to their B parent; do not re-open resolved tests.

## 5. V7.1 design/visual residuals

| ID | Stare conservată | Prioritate/decizie propusă | Criteriu restant |
|---|---|---|---|
| O15 | Technical PASS / visual pending | P1 RLS | Verificare vizuală reprezentativă pe versiunea ADP actuală + owner scoped approval |
| O19 | VISUAL PASS | P1 KEEP | Păstrează dovada și verifică doar regresii noi |
| ADP-VE-G01 | Dimensional correction verified scoped / formally OPEN | P2 MNT | PEI complete matrix physical PNG dimensions |
| ADP-VE-G02 | Global Header cause identified 5/5 / OPEN | P2 MNT | FullPage −42px capture recovery; no claim of runtime repair; if independently observed normal-use defect, reprioritize |
| ADP-VE-G03 | OPEN | P2 MNT | Scroll-dependent RGBA inconsistency; pilot DEC separates evidence, no false runtime equivalence |
| ADP-DIAG-G01 | Targeted reporting validated | P2 KEEP/MNT | Preserve observed gate/manifest validation; permanent DEC lifecycle not yet integrated |
| RA-10 | PASS | P2 KEEP | PNG integration historical |
| RA-11 | PARTIAL | P2 MNT | Permanent DEC recovery/experimental scope not fully closed |
| RA-12 | PASS | P2 KEEP | Diagnostic evidence recovery |
| PEI-IMP-01 | PASS historical | P2 KEEP | Guard, recheck immediately before future mutation |
| PEI-IMP-02 | INCOMPLETE / suspended | P2 MNT | Integrate workflow using validated DEC pilot |
| PEI-IMP-03 | PENDING / suspended | P2 MNT | Permanent documentation with exact classifications |
| PEI-IMP-04 | NOT EXECUTED / suspended | P2 MNT | New integration tests only |
| PEI-IMP-05 | NOT EXECUTED / suspended | P2 MNT | One controlled commit/CAS |
| PEI-IMP-06 | NOT EXECUTED / suspended | P2 MNT | 320 configs, 24 general, performance 2/2 |
| PEI-IMP-07 | PENDING / suspended | P2 MNT | Independent artifact validation |
| DEC-PEI-01–24 | Authorized contract, implementation pending | P2 MNT | Preserve contract, no relaxation, no assumed PASS |
| ADP-HR-01–06 | NOT EXECUTED | P3 KEEP | Fallback unnecessary for proven trigger; no activation |
| VR-VE-G01–03 | RESOLVED historical | P2 KEEP | Retain earlier comparative capture recovery |
| VR-VE-G04 | Historical inspection complete 116/116 | P2 KEEP | No extrapolation to ADP current |
| VR-VE-G05 | PARTIAL | P1 RLS + P2 MNT | New scoped visual acceptance separate; exhaustive coverage still pending |
| VR-VE-G06 | SCOPED LIMITATION | P2 MNT | Native zoom/physical swipe and detailed visual limits |
| VR-VIS-G01–08 | Historical visual findings | P1 RLS/MNT | Initial crop/context, text edges/wrap, hint, whitespace, intermediate/Fit coverage. Verify representative current ADP; exhaustive maintenance |
| ULI-QA-G01–03 | RESOLVED historical | P2 KEEP | Legacy selector and technical acceptance |
| ULI-QA-G04 | Scoped accessibility | P1 RLS/MNT | Essential keyboard/focus/reflow, advanced accessibility later |
| ULI-QA-G05 | Scoped performance | P2 MNT | Keep prior 2/2 scope; future DEC comparator |
| ULI-QA-G06 | Visual scoped/pending current acceptance | P1 RLS | Representative current lesson review |
| LIR-VE-G03 | PARTIAL historical | P2 MNT | Failure manifest/upload coverage history, no new public Print |
| LIR-VE-G04 | CLOSED cumulative coverage only | P2 KEEP | Boundary/traceability caveat retained |
| LIR-PDF-G01–03 | Fixture-only defects, not FIXED | P2 historical/scope withdrawn | Record retirement of public Print explicitly upon scoped acceptance; no claim corrected; isolated review protected |
| LIR-PDF-G04 | Intended repetition historical | P3 KEEP | No defect fix claim |
| Authentic Print Runtime / PRC/PRR/APV/PGT | Historical BLOCKED/specifications retained | P2 scope decision | Public feature withdrawn, no browser/PDF rerun for retired feature; don't waive private isolated review |
| V7.1.05 VE-G02 | Owner accepted native English file chooser limit | P3 KEEP | Optional localization only if feasible |
| V7.1.06 TCR-G01–05 | Scoped acceptance recorded | P2 KEEP | Preserve symptom/cause and representative/contrast limits; Stage 02/04 single-column compromise accepted |
| V7.1.01–06 / GS/HP/AMR/TCR | CLOSED / permanent scoped acceptance | P2 KEEP | Do not reopen passed stages absent demonstrated regression |

Evidence: Candidate Playwright 344/344, ADPQ20/20, VRQ32/32, ULR84/84, Node31/31, VRC5/5, Privacy434/434, Maintenance12/12, Distribution2/2, Browser53/53. DEC pilot: 115/115 runtime captures stable, 10/10 masters, 105/105 derived crops, 185/185 exact overlaps, 2,946,280 common pixel comparisons; runtime/derived equal 0/105, NOT_COMPARABLE_CLIPPING 105/105. Keep RUNTIME_SCREENSHOT versus DERIVED_SVG_RASTER — NOT_RUNTIME_SCREENSHOT. No false equivalence. Historical partial ADP 176/320, 577 validated ADP captures, 578/578 dimensions, 289 geometric overlaps, 24 general. These are prior results, not new tests.

## 6. Rename gates RN01–14 — propose separate authorization, before final URL cutover

All historical RN states retained; this is a proposed release-path change to SIM, not permission to rename. Recommended: prepare/test candidate at both base paths first, privacy and recovery gate first; one coordinated rename/cutover window with owner-approved fallback. If rename risk prevents a safe release, publish corrected version under existing name first (separate authorization) and schedule rename separately. Never rely on a Pages redirect. Same-origin storage does not prove safe migration.

| ID | Historic | Priority/phase | Acceptance criterion |
|---|---|---|---|
| RN01 | Gated | P1 pre-rename | Name availability cnc; confirm owner/access and no collision |
| RN02 | PARTIAL | P1 pre-rename | Complete applicable hardcoded URLs/config/code/docs inventory, including old path, 20 previous matches; do not rescan already reconciled files without reason |
| RN03 | PARTIAL | P0 pre-rename | Old/new base-path functional tests, assets and route integrity |
| RN04 | Gated | P0 pre-rename | Confirm current Pages source main /docs and HTTPS, plan configuration; separate authorized change only if needed |
| RN05 | Scoped | P1 pre-rename | Rename-specific Actions URLs/triggers and required checks |
| RN06 | PARTIAL | P1 pre/post | Canonical/sitemap/robots/noindex policy per approved release scope |
| RN07 | Scoped | P1 pre/post | Search, deep links, anchors and EN/RO |
| RN08 | PARTIAL | P0 pre-rename | Browser storage keys/collision/embedded paths; no automatic migration or loss; protected backup if actual data affected |
| RN09 | Scoped | P1 pre-rename | Local-origin and hosted path behavior, supported loopback tests |
| RN10 | PARTIAL | P1 pre/post | Agent/external configs, no assumed external update |
| RN11 | Gated | P1 post | Owner-approved update of LinkedIn/CV links and other published references |
| RN12 | PARTIAL | P0 release | Verify actual Pages SHA, exact manifest/bytes and smoke at new URL |
| RN13 | PARTIAL | P1 pre/post | Explicit old-link continuity strategy; verify not assume redirect; owner-approved if old URL cannot be maintained |
| RN14 | PARTIAL | P0 pre-rename | Feasible privacy-safe rollback/cutover fallback; name reversal not assumed |

## 7. Proposed streamlined release sequence

SR-01 (current): CTDMR proposal and DEC suspension; no repo changes. SR-02: owner approval of scoped deferrals and updated SIM rename sequencing; focused P0 dispositions only (FA-01/B02/03 exposure, FA-02 relevant CNC safety/technical claims, FA-03 recovery, no further historical full audit). Source correction present in Git; verify deployed corrected bytes/readback. If live exposure suspected/confirmed, prioritize remediation separately even before general release. Never release protected information. SR-03: representative Lesson Interface/ADP visual check against exact candidate with owner approval, without DEC implementation; no automatic closure of exhaustive gate. SR-04: exact release candidate review; retain completed V7.1.01–06; inventory only genuinely unfinished user-facing work against Master Plan, no new features under Feature Freeze; preserve F03 lesson 04 in-progress scope. SR-05: RN applicable readiness on both paths, privacy-safe rollback candidate and approved continuity. SR-06: exact diff, allowlisted package (133 current candidate files; any changed set needs explicit authorization and new manifest), exclude demo/QA/private records, applicable CI and owner decision bound to final source/payload; separate permission to integrate/deploy. SR-07: controlled rename and publication, ideally coordinated after readiness; source main/docs only as approved. Do not assume safe old branch restore. SR-08: actual Pages deployment/readback, smoke EN/RO and owner visual acceptance, scope-specific final documentation, stop/rollback if critical defect. SR-09: maintenance program on stable release, bounded work and tests per package.

### Proposed representative visual gate (RVS, not a substitute for exhaustive historical evidence)

- 16 placements in 12 lessons: intro-intro machine-types/control-chain; intro-02 digital-chain/dimensional-limits; intro-03 machine-types/turning-axes/origins; intro-06 digital-chain; coordinates-02 positions; coordinates-04 cartesian; coordinates-08 geometry; drawings-02 orthographic; drawings-03 tolerance; metrology-07 uncertainty; tools-05 overhang; workholding-02 location.
- 16 × EN/RO × two representative widths 390/1440 at 100% = 64 placement observations, grouped by lesson; compare Fit initial, explicit Readable and left/right scroll when applicable. Additional four difficult placements (machine-types, turning-axes, positions, location) × EN/RO × 320 at 200% = 8 stress observations. 768/1024 threshold transitions sampled on same four in one language each, with targeted check if failure. No exhaustive 320 claim. Use authentic viewport screenshots/manual observation, not derived raster as runtime. No stitch/equality assertion across independent runtime scroll captures. Record any defects; if serious, resolve before release. Reuse 24 historic general screenshots if exact candidate coverage documented, review representative 6 sections in both languages/mobile/desktop where not already accepted. Confirm O19 no regression and keyboard/focus/controls. Owner scope approval essential; RVS does not mark VR-VE-G05 RESOLVED. Plan may be reduced further with explicit rationale, never claim missing coverage.

### MNT packages (single backlog, separate increments)

MNT-01 privacy/history (B01–03/34 residual only after mandatory disposition); MNT-02 recovery and historical records (B04/06/07/11/12/14/23/27, OL, OD, SK); MNT-03 content/functional parity and CNC references (B15–19/24/30, CFP); MNT-04 visual evidence and DEC (ADP/VR/ULI/LIR, PEI); MNT-05 responsive/accessibility/performance (B22/28/36/37, RET); MNT-06 mastery/lifecycle (B25/26/33); MNT-07 authenticated materialization/governance (B29/31/32, AGR/EXP/GTH/GOV/RIR); MNT-08 QA/dependencies (B35/40/CIM); MNT-09 documentation/cleanup/link continuity (B41/RN residual). No maintenance activation before approval; each issue requires source, owner, scope, exact SHA, tests/acceptance and safe rollback. New P0 defects interrupt feature work immediately.

## 8. Governance and evidence protection

Feature Freeze ACTIVE; SIM-01–14 current scope retained until explicit documentary amendment; SOG-01 only software integration, not protected publication authority. Historical 12.10 OPEN, 12.11 NO-GO, historical production NO-GO; revised educational F01–05 route already documented but no new authorization. FA-01/02/03 HOLD; FA-04 NOT GRANTED; B32 PARTIAL; GTH-08 OPEN; GOV07 NOT STARTED; V7.1.07 OPEN, V7.1.08 not started. Existing accepted V7.1.01–06 unchanged. Plan may authorize future scoped educational release distinct from historical unconditional release; do not grant historical gates to fit timeline. No PR merge, publication, rename, settings, CI, branch deletion, protected data processing or history rewrite now.

Preserve diagnostic branch and all four artifacts 17947671440, 17966225687, 17968282863, 17970262847 plus earlier 17928524411, 17932425127, 17932108639, 17946574761, original QA/logs and historic private evidence. Current DEC pilot artifact was reported expiring 10 Jan 2027; previous artifacts may expire sooner. Verify retention dates and preserve authorized private copies before expiry, separately from software work. Links/IDs alone do not ensure durable retention. No new archive copying performed here.

## 9. Authentic sources and limitations

All repository documents below were consulted read-only at the same immutable baseline, except main metadata described above. No CI reruns or source payload semantic audits. Links are direct GitHub file references. This is an exhaustive reconciliation of the **41 canonical historical blocker IDs** and the retrieved named residual families, not certification that every auxiliary report, all Drive evidence, all conversation-specific proposed IDs or every individual subcriterion has been independently inspected. Where original leaf specifications are unavailable or grouped (e.g. AGR-G20–25, SK01–08, VR-VIS, DEC-PEI), preserve parent and ID range, and retrieve original contract only when that work is activated. Prior post-baseline DEC results and accepted design closures are from conversation evidence, not yet integrated into the permanent repo report. No historical status changed. Priority assignments and proposed scope boundaries are consultant recommendations for approval.

- [V7_ADR_001_AND_BLOCKER_RECONCILIATION.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_ADR_001_AND_BLOCKER_RECONCILIATION.md)
- [V7_FORMAL_ACCEPTANCE_READINESS.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_FORMAL_ACCEPTANCE_READINESS.md)
- [V7_FINAL_INTEGRATION_AUDIT.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_FINAL_INTEGRATION_AUDIT.md)
- [V7_INTEGRATION_READINESS_REMEDIATION.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_INTEGRATION_READINESS_REMEDIATION.md)
- [V7_IMPLEMENTATION_CHECKPOINT.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_IMPLEMENTATION_CHECKPOINT.md)
- [V7_MASTER_PLAN.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_MASTER_PLAN.md)
- [V7_FEATURE_FREEZE_CLOSURE_AUDIT.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_FEATURE_FREEZE_CLOSURE_AUDIT.md)
- [V7_AUTHENTICATED_REVIEW_GOVERNANCE_AUDIT.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_AUTHENTICATED_REVIEW_GOVERNANCE_AUDIT.md)
- [V7_GOVERNANCE_CONTROL_DESIGN.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_GOVERNANCE_CONTROL_DESIGN.md)
- [V7_REPOSITORY_GOVERNANCE_READINESS.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_REPOSITORY_GOVERNANCE_READINESS.md)
- [V7_UNIFIED_MATERIALIZATION_CONTRACT_AUDIT.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_UNIFIED_MATERIALIZATION_CONTRACT_AUDIT.md)
- [V7_HISTORICAL_EXPOSURE_AND_CONTENT_PARITY_AUDITS.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_HISTORICAL_EXPOSURE_AND_CONTENT_PARITY_AUDITS.md)
- [V7_MASTERY_RETENTION_CONTRACT_AUDIT.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_MASTERY_RETENTION_CONTRACT_AUDIT.md)
- [V7_VISUAL_REVISION_RECONCILIATION.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_VISUAL_REVISION_RECONCILIATION.md)
- [V7_1_07_LESSON_INTERFACE.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/V7_1_07_LESSON_INTERFACE.md)
- [MAINTENANCE.md](https://github.com/ovidiudeica/cnc-machining-portfolio/blob/9256d2dcda24cde630eaf78a111a1e45b92e13f1/MAINTENANCE.md)
