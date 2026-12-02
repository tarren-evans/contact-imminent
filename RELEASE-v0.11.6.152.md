# Contact Imminent v0.11.6.152

## CONTROLLER EXPERIENCE & PERFORMANCE TELEMETRY

- Studio: Inactive Studios LLC
- Checkpoint date: December 2, 2026
- Previous release: v0.11.6.151
- Android versionName: 0.11.6.152
- Android versionCode: 10
- Application ID: com.inactivestudios.contactimminent
- PWA cache: contact-imminent-v0.11.6.152
- Branch: feature/152-controller-experience
- Status: Feature-complete local development checkpoint

## Controller Experience

- Profile-specific graphical controller schematic.
- RG556 Xbox and Nintendo layout support.
- Standard gamepad profile support.
- Live physical button and analog stick visualization.
- Selectable gameplay assignment directory.
- Press-to-bind physical input capture.
- Automatic assignment conflict swapping.
- Individual factory assignment restoration.
- Neutral-input and held-button protection.
- Capture timeout and interruption handling.
- Existing deadzone and sensitivity configuration preserved.
- Factory menu navigation remains independent of gameplay remapping.
- Advanced controller diagnostics retained in a collapsible section.

## Dynamic Controller Prompts

- Gameplay indicators reflect configured physical button assignments.
- Supported indicators include collection, clearance, interception,
  passive ISR, electronic warfare and supply actions.
- Context-specific prompt isolation prevents unrelated action indicators
  from appearing during specialized targeting and assessment interactions.
- Unsupported gameplay actions do not receive misleading indicators.
- Dynamic controller prompts are independently configurable.
- Default: enabled.

## Contextual Guidance

- Context-sensitive gameplay controller guidance.
- Factory menu navigation guidance.
- Global Operations and mission planning guidance.
- Intelligence selection and specialized support targeting guidance.
- MIRAGE assessment and TEMPEST priority guidance.
- Original training instructions remain independent.
- Contextual guidance is independently configurable.
- Default: enabled.

## Performance Telemetry

- Optional integer FPS counter.
- Supported on the title screen, six campaign operational areas,
  Standard arcade and Retro arcade.
- Training retains its existing instructional presentation.
- Gameplay FPS placement avoids the ISR mode badge.
- Counter hides during pause and restores during active gameplay.
- Uses existing animation scheduling and runtime frame measurements.
- No additional requestAnimationFrame scheduler introduced.
- FPS represents application frame cadence, not GPU presentation telemetry.
- Default: disabled.

## Persistence and Compatibility

- Display preferences use ci.display.preferences.v1.
- Existing controller configuration storage remains unchanged.
- Display preferences remain independent of controller mapping resets.
- No intentional changes to campaign progression storage.
- No intentional changes to aircraft flight mechanics or simulation timing.
- No rendering engine replacement.
- Existing application identity retained for in-place Android upgrades.

## Validation Completed

- Development batches 01 through 05 completed.
- 190 successful automated checks.
- 222 successful native acceptance checks.
- 412 cumulative successful checks, including retests.
- Earlier guidance placement and FPS placement defects corrected.
- Final FPS native acceptance: 26/26 PASS.
- JavaScript syntax validation: 4/4 PASS.
- Animation scheduler count: 17, unchanged.
- Root / PWA / Android source parity: 7/7 PASS.
- Git diff integrity validation: PASS.

These counts represent cumulative successful checks, not necessarily
unique tests or an exhaustive cross-platform qualification.

## Native Android Checkpoint

- RG556 package versionName 0.11.6.152 verified.
- Installed versionCode 10 verified.
- Existing installation updated in place.
- Minimum SDK: 24.
- Target SDK: 36.
- Post-promotion visual persistence checks not separately recorded.

## Local PWA Checkpoint

- Local verification origin: http://127.0.0.1:8152
- Correct release title verified.
- Version-matched service worker activated and controlling the page.
- Cache contact-imminent-v0.11.6.152 verified.
- Previous cache absent.
- Five required core cached assets verified.
- Existing controller configuration record present.
- No saved display preference record observed at verification time.
- Full offline cold-start regression remains deferred.

## Deferred Release Qualification

- Comprehensive RG556 final regression.
- Extended runtime endurance testing.
- Samsung XCover6 Pro touchscreen regression.
- Comprehensive desktop browser and offline PWA regression.
- Physical iOS compatibility testing.
- Additional physical controller hardware qualification.
- Controller-only cancellation and restoration during active capture
  require additional usability qualification.
- Signed Android release bundle generation and verification.
- Google Play versionCode availability verification.
- Hosted PWA upgrade and offline recovery verification.

## Publication Status

- Local Git development checkpoint only.
- No remote push performed.
- No signed Android release bundle generated.
- No Google Play publication performed.
- No production website deployment performed.

## Recovery

Previous committed baseline:

62bc404c2b0e890226d55d3ce20d701d0807924c

Version promotion recovery backup:

backups/152-Step14B-20261202-140919

Historical backups and unrelated Android Studio configuration changes
are intentionally excluded from this release commit.
