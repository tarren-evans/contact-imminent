# CONTACT IMMINENT - v0.11.6.157 DEVELOPMENT ROADMAP

## GAMEPLAY INTEGRITY & OPERATIONAL REFINEMENT

Status: DEVELOPMENT INITIALIZATION

## Accepted baseline

Production version: 0.11.6.156
Android versionCode: 14
Target release: 0.11.6.157
Planned Android versionCode: 15

Development branch:
feature/157-gameplay-integrity

Baseline commit:
c9d9c67248e9a312ae84b7f1a76d6ccd407acc6a

Previous production rollback:
backup/pwa-production-155-20261205-235623

Permanent baseline archive:
backups/156-FINAL-RELEASE-20261206-000231

## Development constraints

- Preserve the accepted .156 production release.
- Prioritize native RG556 Android gameplay.
- Preserve progression, unlocks and commendations.
- Preserve touchscreen and controller functionality.
- Establish root causes before applying corrections.
- Create verified recovery snapshots before source changes.
- Use targeted automated and native acceptance testing.
- Do not publish incomplete development work.
- Do not include unrelated IDE files or backup artifacts.
- Keep Google Play publication on hold.
- Increment release identity only during release preparation.

## Batch 01 - Campaign mechanics

Status: PENDING

CAM001 - TEMPEST sustained coverage discrepancy.

Objectives:
- Audit existing sustained ISR coverage calculations.
- Reproduce the reported discrepancy.
- Inspect maritime observation progress and interruption.
- Determine whether environmental modifiers contribute.
- Correct the confirmed cause without unrelated changes.

Acceptance:
- Intended sustained coverage behavior verified.
- Coverage interruption and reacquisition verified.
- Objective progress and completion remain correct.
- Environmental ISR integration remains functional.
- Other operational areas retain existing behavior.
- Native RG556 acceptance completed.

## Batch 02 - Arcade gameplay integrity

Status: PENDING

ARC001 - Active versus passive survival behavior.
ARC002 - Passive commendation eligibility.
ARC003 - Zero-decision accuracy reporting.
ARC004 - Integrity failure threshold review.

Objectives:
- Reproduce active versus idle survival discrepancy.
- Audit spawning, threat pressure and scoring.
- Distinguish legitimate waiting from passive exploitation.
- Review commendation eligibility requirements.
- Correct misleading accuracy reporting.
- Establish meaningful integrity depletion behavior.

Acceptance:
- Active and passive survival comparisons documented.
- Legitimate tactical waiting remains viable.
- Passive play cannot improperly earn commendations.
- Zero-decision accuracy is represented accurately.
- Integrity failure behavior matches approved design.
- Standard and Retro Arcade validated independently.
- Campaign and Training remain unaffected.

## Batch 03 - Runtime optimization

Status: PENDING

PERF005 - Long-session performance and runtime lifecycle.

Objectives:
- Establish repeatable native performance measurements.
- Investigate reported title-screen FPS degradation.
- Audit animation, timer and event-listener ownership.
- Audit retained rendering layers and runtime resources.
- Correct confirmed lifecycle or performance problems.

Acceptance:
- Cold-start and repeated-session measurements recorded.
- Menu, gameplay and AAR transitions remain functional.
- No confirmed accumulating runtime resources.
- Performance changes assessed against .156 baseline.
- Touchscreen and controller behavior preserved.
- No speculative optimization without supporting evidence.

## Batch 04 - Environmental graphics settings

Status: PENDING

ENV005 - Configurable environmental graphics quality.

Objectives:
- Implement Off, Reduced and Full visual settings.
- Integrate with existing persistent settings.
- Preserve environmental mechanics independently of visuals.
- Respect reduced-motion accessibility behavior.

Acceptance:
- All three graphics settings operate correctly.
- Settings persist across application restarts.
- Weather severity and ISR modifiers remain unchanged.
- Campaign-only environmental exclusions remain intact.
- Performance impact measured on RG556.

## Batch 05 - Environmental audio

Status: PENDING

ENV006 - Regional environmental audio integration.

Objectives:
- Establish suitable regional ambient audio assets.
- Verify asset licensing and offline availability.
- Integrate severity-dependent ambient intensity.
- Evaluate TEMPEST lightning-associated thunder.
- Integrate existing global audio controls.

Acceptance:
- Regional environmental audio functions as intended.
- Existing music and SFX behavior preserved.
- Audio mute settings are respected.
- No duplicate or orphaned ambient playback.
- Pause, resume, redeployment and menu cleanup verified.
- Arcade and Training environmental exclusions retained.

## Batch 06 - Environmental AAR integration

Status: PENDING

ENV010 - Environmental after-action reporting.

Objectives:
- Record initial and peak weather severity.
- Record significant environmental transitions.
- Represent operational ISR effectiveness accurately.
- Integrate environmental context into Campaign AAR.
- Preserve existing AAR metrics and presentation.

Acceptance:
- Environmental reporting reflects actual mission state.
- Redeployment resets previous mission weather history.
- Campaign AAR remains readable on RG556.
- Standard and Retro Arcade AAR remain unaffected.
- Controller scrolling and menu navigation preserved.

## Batch 07 - Integrated acceptance

Status: PENDING

QA001 - Integrated environmental gameplay validation.
QA002 - Full campaign outcome validation.

Objectives:
- Validate combined environmental and gameplay mechanics.
- Review all 30 campaign missions.
- Validate applicable mission success and failure outcomes.
- Verify progression, unlocks and commendations.
- Verify Arcade and Training isolation.
- Conduct extended native gameplay sessions.

Acceptance:
- Automated and native results recorded separately.
- All applicable outstanding gameplay outcomes addressed.
- No unresolved release-blocking regression.
- Any deferred validation explicitly documented.
- No untested behavior represented as passed.

## Batch 08 - Release preparation and publication

Status: PENDING

Objectives:
- Confirm accepted development scope.
- Increment runtime and release identity to .157.
- Increment Android versionCode to 15.
- Create release documentation.
- Synchronize Android assets.
- Verify native RG556 installation.
- Selectively commit intended release files.
- Publish development branch.
- Preserve .156 production rollback branch.
- Promote accepted release to production main.
- Verify GitHub Pages deployment.
- Verify exact public PWA committed source parity.
- Establish permanent release continuity archive.

Acceptance:
- All approved release gates satisfied.
- Native installation and release identity verified.
- Local, committed and public source parity verified.
- Previous production baseline recoverable.
- Google Play remains untouched without explicit approval.

## Deferred outside current scope

- Desktop-specific viewport and HUD optimization.
- Google Play production publication.
- New operational areas or major gameplay systems.

## Development tracking

Batch 01: PENDING
Batch 02: PENDING
Batch 03: PENDING
Batch 04: PENDING
Batch 05: PENDING
Batch 06: PENDING
Batch 07: PENDING
Batch 08: PENDING

Completed batches: 0/8

Initialization:
1A.1 - Accepted baseline verification: PASS
1A.2 - Isolated development branch: PASS
1A.3 - Development roadmap establishment

Next:
1B.1 - CAM001 read-only TEMPEST source audit
