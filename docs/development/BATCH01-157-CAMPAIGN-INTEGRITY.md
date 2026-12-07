# Contact Imminent v0.11.6.157
## Batch 01 - Campaign Gameplay Integrity

Date: December 6, 2026
Branch: feature/157-gameplay-integrity
Baseline: c9d9c67248e9a312ae84b7f1a76d6ccd407acc6a

Status: IMPLEMENTED AND TARGETED NATIVE ACCEPTANCE PASSED

## CAM001 - TEMPEST sustained ISR coverage

### Original defect

Mission 05-05 accumulated sustained priority time after
three priorities were established, regardless of whether
an unresolved prioritized vessel remained under ISR coverage.

### Correction

- Require three historically established supported priorities.
- Require at least one unresolved prioritized maritime contact
  within the effective ISR radius.
- Accumulate coverage cumulatively.
- Pause accumulation when coverage is lost.
- Resume accumulation upon reacquisition.
- Cap accumulation at 45 seconds.
- Preserve completed coverage credit.
- Reset priority and coverage counters on redeployment.
- Use the existing mission scheduler.
- Preserve existing objective thresholds and progression.

### Guidance

Mission briefing, objective tooltip and AAR guidance explain
the cumulative coverage requirement and the need to complete
the hold before resolving every prioritized vessel.

### Validation

- Original defect reproduction: 8/8.
- Corrected production logic regression: 24/24.
- Native mission mechanics validated on RG556.
- Native priority and sustained coverage reset: 2/2.
- Replacement-contact profile eligibility audited.
- Live replacement-contact recoverability remains deferred.

## Campaign AAR touchscreen correction

### Original defect

Campaign AAR content could be scrolled using the controller,
but physical touchscreen gestures did not scroll the report.

### Investigation

- Confirmed the outer .ci-results-body scroll container.
- Confirmed available vertical overflow.
- Initial CSS pan-y correction did not resolve the defect.
- Temporary global touch-action override did not resolve it.
- Native event tracing confirmed touch movement without
  corresponding scroll-position changes.
- The underlying browser gesture ownership mechanism was
  not conclusively established.

### Correction

- Isolated direct touch scrolling within campaignResult.
- Use the existing .ci-results-body scroll container.
- Register touch listeners once.
- Track individual touch identifiers.
- Reset on release, cancellation and multitouch.
- Reject invalid coordinates and unavailable content.
- Scope touch-action:none to the campaign scroll container.
- Remove the unsuccessful CSS correction.
- Preserve existing controller and button behavior.
- Introduce no additional scheduler or timer.

### Validation

- Temporary native proof of concept: 4/4.
- Permanent production module regression: 26/26.
- Repeated AAR lifecycle simulation: 100 cycles.
- Final physical RG556 acceptance: 8/8.
- Bidirectional touchscreen scrolling confirmed.
- Entire report accessible.
- Controller scrolling preserved.
- Touchscreen and controller CONTINUE activation confirmed.
- Normal gameplay input and progression preserved.

Standard Arcade, Retro Arcade and Training were intentionally
excluded from this correction. Their touch-scroll behavior
was not independently revalidated during this batch.

## Accepted source hashes

game.js:
C888EF8B07D7DF89FC01F4C0AD9EE2C606616AD6849605696AE7AD0368E25B49

styles.css:
3659B799B5EFFFC5990B0C43875EB3F9B59426B7B89398944817756154A03420

## Release protection

- Root / WWW / Android asset parity: 7/7.
- Android versionCode: 14.
- Runtime release identity: 0.11.6.156.
- Development target: 0.11.6.157.
- No production publication.
- No Google Play submission.
- No Git commit or push during Batch 01.

## Deferred validation

- Live replacement-contact recoverability.
- Broader campaign gameplay and outcome coverage.
- Integrated environmental gameplay validation.
- Desktop-specific validation.
- Arcade AAR touchscreen regression, if warranted.

These items are not represented as passed.

## Next development batch

Batch 02 - Arcade Gameplay Integrity

- ARC001: Active versus passive survival balance.
- ARC002: Passive commendation eligibility.
- ARC003: Zero-decision accuracy.
- ARC004: Arcade integrity failure threshold.

Investigate and reproduce each issue before modifying
production gameplay logic.
