# Contact Imminent v0.11.6.156

## ENVIRONMENTAL DYNAMICS & OPERATIONAL AWARENESS

Previous release: v0.11.6.155
Android versionName: 0.11.6.156
Android versionCode: 14
Release status: Candidate - promotion pending

## Release highlights

### Regional environmental effects

- KESTREL atmospheric mist.
- VANTAGE fog.
- VERDANT rainfall.
- MIRAGE blowing sand.
- TEMPEST storm rainfall and lightning.
- POLARIS snowfall.
- Regional weather effects remain exclusive to Campaign.

### Dynamic operational weather

- Four environmental severity levels.
- Independent weather selection per deployment.
- Favorable, degraded, adverse and severe conditions.
- Dynamic weather reassessment during active gameplay.
- Gradual eight-second environmental transitions.
- Weather progression respects pause and background states.

### Environmental ISR integration

- Weather-dependent active ISR coverage.
- Platform-specific environmental resilience.
- WRAITH environmental immunity.
- Gradual ISR effectiveness transitions.
- Regional collection integration.
- Existing passive ISR and NAI behavior preserved.
- Arcade and Training environmental exclusions.

### Live weather HUD

- Dedicated LIVE WX campaign header.
- Regional weather icons.
- Live severity and environmental ISR effectiveness.
- Severity-colored effectiveness meter.
- Improving, stable and deteriorating indications.
- Localized weather transition alerts.
- Corrected VERDANT sensor banner flicker.

### Performance optimization

- Reduced redundant VERDANT rendering and UI work.
- Preserved collection, roadway discovery and traffic behavior.
- Weather rendering integrated into the existing runtime.
- Temporary profiling and QA instrumentation removed.
- Native touchscreen and controller functionality retained.

## Acceptance evidence

- Regional visual acceptance: PASS.
- VERDANT performance regression acceptance: PASS.
- Automated RG556 campaign layouts: 30/30 PASS.
- Non-campaign exclusion deployments: 8/8 PASS.
- Non-campaign acceptance checks: 80/80 PASS.
- Native Weather HUD acceptance: 13/13 PASS.
- Native touchscreen and controller checks: PASS.
- Pre-version-increment Android source parity: 7/7 PASS.
- Release identity validation: 14/14 PASS.
- Version-only source transformation: 6/6 PASS.

The complete campaign gameplay outcome matrix was not
repeated. Remaining integrated gameplay validation is
deferred and must not be represented as completed.

## Deferred development

- ENV005: configurable weather graphics quality.
- ENV006: environmental audio.
- ENV010: environmental AAR integration.
- Remaining integrated environmental gameplay acceptance.
- Desktop-specific HUD and viewport optimization.
- CAM001: TEMPEST sustained coverage discrepancy.
- ARC001: active versus passive survival behavior.
- ARC002: passive commendation eligibility.
- ARC003: zero-decision accuracy reporting.
- ARC004: integrity failure threshold review.

Desktop layout acceptance was 26/30. Four objective
containment failures remain deferred because desktop
gameplay is not the current deployment priority.

## Release targets

- Local Android development installation.
- GitHub development branch.
- GitHub production main.
- GitHub Pages PWA.

Google Play publication remains explicitly on hold.

## Release protection

The previous production release must be preserved through
a rollback branch before production promotion.

Final Android synchronization, native version confirmation,
Git publication and live PWA parity verification remain
pending at the time this release candidate is documented.
