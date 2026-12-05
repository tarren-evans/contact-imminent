# Contact Imminent v0.11.6.155

## Development Roadmap and Requirements Ledger

Updated: 2026-12-05 01:18:41

Branch: feature/155-quality-of-life
Base release: v0.11.6.154
Current displayed version: v0.11.6.154
Target release: v0.11.6.155
Android versionCode: 12
Git checkpoint: 339062a71c6e0cba19b64ab5cb0fbbc224d94ebe

## Development rules

- Preserve validated production functionality.
- Complete one development step at a time.
- Verify source protection and native asset parity.
- Maintain recovery checkpoints.
- Do not repeat full regression after individual changes.
- Do not promote the version before Batch12.
- Record newly discovered issues separately.
- Update this ledger at each batch closure.

## Batch status

| Batch | Scope | Status |
| --- | --- | --- |
| 01 | Development baseline protection | COMPLETE |
| 02 | EWO performance optimization | COMPLETE - 21/21 PASS |
| 03 | Controller mission-action prompts | COMPLETE - 12/12 PASS |
| 04 | MIRAGE assessment and popup standardization | COMPLETE - Controller 12/12, visual 5/5 |
| 05 | Command Orientation redesign | COMPLETE - 10/10 native PASS |
| 06 | Campaign objective HUD | COMPLETE - 6/6 corrective PASS |
| 07 | Simplified Mission Execution Guidance | COMPLETE - 30/30 revised, 8/8 native PASS |
| 08 | Operational Reference and contextual assistance | COMPLETE - 32/32 native PASS |
| 09 | Success and Failure AAR redesign | COMPLETE - Representative native acceptance |
| 10 | Deferred functional and performance validation | PENDING |
| 11 | Integrated cross-platform and Campaign regression | PENDING |
| 12 | Version promotion and release preparation | PENDING |

Completion of implementation batches does not waive
deferred integrated regression requirements.

## Batch01-06

Committed and pushed at 339062a.

- Development baseline protected.
- EWO rendering optimized.
- Missing controller prompts completed.
- MIRAGE assessment standardized.
- Command Orientation redesigned with six instructional cards.
- Existing 11-stage live training preserved.
- Five reported Campaign HUD defects corrected.
- All six operational areas included in objective reconciliation.
- Representative RG556 acceptance passed.

## Batch07

- Campaign execution guidance revised: 30/30.
- Final accuracy corrections: 12/12 PASS.
- Representative RG556 briefing acceptance: 8/8 PASS.
- Full Campaign completion regression deferred.

## Batch08

- Pause-menu Operational Reference.
- Mission-specific reference content for 30 missions.
- Six OA-specific illustrations.
- Arcade, Retro and Command Orientation references.
- Controller and touchscreen navigation.
- Contextual assistance after 35 seconds without tracked progress.
- Contextual hints preference respected.
- Legacy VANTAGE assistance notifications removed.
- Established gold heading palette restored.
- Pause-menu button alignment standardized.
- Completed Campaign objective values use established green.
- Warning and danger states preserved.
- Mission completion thresholds unchanged.
- Native acceptance: 32/32 PASS.

## Batch09

See BATCH09-AAR-ACCEPTANCE.md.

Campaign, Standard Arcade and Retro AAR implementation
and representative native acceptance completed.

## Original outstanding requirements

| ID | Requirement | Target | Status |
| --- | --- | --- | --- |
| D01 | Final live MIRAGE assessment regression | Batch10 | PENDING |
| D02 | Desktop assessment popup dimensions | Batch10 | PENDING |
| D03 | Full 11-stage live training sequence | Batch10 | PENDING |
| D04 | Command Orientation cross-platform regression | Batch10 | PENDING |
| D05 | Cumulative FPS and performance degradation investigation | Batch10 | PENDING |
| D06 | Samsung native Android acceptance | Batch10-11 | PENDING |
| D07 | Desktop/browser acceptance | Batch10-11 | PENDING |
| D08 | Full 30-mission Campaign completion regression | Batch11 | PENDING |
| D09 | Integrated cross-platform regression | Batch11 | PENDING |
| D10 | Version promotion and release preparation | Batch12 | PENDING |

Earlier recovery documents assign some cross-platform
acceptance to Batch10. The Batch08 checkpoint assigns
consolidated cross-platform regression to Batch11.

Agreed sequencing: targeted functional validation in
Batch10, consolidated platform acceptance in Batch11.
Avoid unnecessary duplication.

## Newly discovered issues

| ID | Issue | Status |
| --- | --- | --- |
| N01 | Standard Arcade integrity denominator /0 | RESOLVED |
| N02 | Retro AAR overlapping tactical map elements | RESOLVED |
| N03 | Retro AAR controller focus and scrolling | RESOLVED |
| N04 | Retro controller Redeploy activation | RESOLVED |
| N05 | Retro gameplay controller restoration | RESOLVED |
| N06 | Active versus idle Arcade survival imbalance | INVESTIGATION PENDING |
| N07 | Potential passive survival commendation exploitation | INVESTIGATION PENDING |

N06 and N07 require investigation before approval of
any gameplay or commendation changes.

Investigate after the original Batch10 deferred work.
Determine release disposition before Batch11 closure.

## Known limitations and future work

- TEMPEST sustained coverage mechanical discrepancy:
  intentionally deferred to v0.11.6.156.
- Contextual assistance uses tracked HUD progress rather
  than individual unmet-objective diagnosis.
- Representative native acceptance does not establish
  full Campaign or cross-platform regression.
- Retro touchscreen Redeploy was not independently
  confirmed during final controller acceptance.

## Recovery evidence

- Batch01: 155-Step2-20261203-224013
- Batch04: 155-Step5U-Batch04-20261204-004919
- Batch05: 155-Step6F-Batch05-20261204-005756
- Batch06: 155-Step7G-Batch06-20261204-022224
- Batch07: 155-Step8G-Batch07-20261204-085726
- Batch08: 155-Step9H-Batch08-20261204-093324
- Batch09: backups\155-Step10D6-Batch09-20261205-011841

## Next action

Batch10 - Deferred functional and performance validation.

Begin with D01: final live MIRAGE assessment regression.

No version promotion, Git merge, release tag or Play Store
upload until Batch12.
---

## BATCH10 FORMAL CLOSURE

Status: COMPLETE

- D01: PASS - RG556 live MIRAGE assessment, 10/10.
- D02: WAIVED - Desktop assessment dimensions.
- D03: PASS - RG556 full live training, 10/10.
- D04: WAIVED - Command Orientation cross-platform.
- D05: NOT REPRODUCED - Post-gameplay and fresh-launch
  performance both stabilized at 60 FPS.
- D06: WAIVED - Samsung native acceptance.
- D07: WAIVED - Desktop/browser acceptance.

### Revised Release Acceptance Scope

RG556 native touchscreen and controller acceptance
is the primary v0.11.6.155 release gate.
Samsung and desktop/browser tests are waived by user
direction, not marked as passed.

D08 remains required: Full 30-mission Campaign completion.
D09 revised: Integrated RG556 native touchscreen and
controller regression.

### Deferred Arcade Findings

- N06: Active/passive survival imbalance - DEFERRED.
- N07: Passive endurance eligibility - DEFERRED.
- N08: Zero-decision AAR accuracy - DEFERRED.
- N09: Intelligence failure threshold - DEFERRED.

Arcade gameplay testing and corrective implementation
deferred at user direction. Recommended target: .156.

No gameplay modifications performed.

See BATCH10-ACCEPTANCE.md for detailed findings and
acceptance limitations.

### Current Development Position

Batches 01-10: COMPLETE.
Batch11: NEXT - Integrated RG556 native regression.
Batch12: PENDING - Version promotion and release.

Version remains v0.11.6.154 / Android versionCode 12
until authorized Batch12 promotion.

## VERSION PROMOTION CHECKPOINT

- Application version: 0.11.6.155
- Android versionCode: 13
- Release title: QUALITY OF LIFE & OPERATIONAL REFINEMENT
- Batches 01-10: COMPLETE
- Batch11: DEFERRED TO INDEPENDENT USER VALIDATION
- Batch12: Development promotion and installation complete
- RG556 installation acceptance: 6/6 PASS
- Source integrity: 8/8 PASS
- Root/www/native parity: 7/7 PASS
- Detailed record: RELEASE-v0.11.6.155.md

Public release remains pending.
No outstanding gameplay requirement is represented as passed.
