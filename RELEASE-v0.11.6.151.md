# Contact Imminent v0.11.6.151

## CONTROLLER SUPPORT

Developer: Inactive Studios LLC
Android application ID: com.inactivestudios.contactimminent
Android versionCode: 9
Android versionName: 0.11.6.151
Status: Accepted local release candidate

## Release foundation

Stable baseline:
6f3f412f943077b8f64c4a2a5c0436c3b3fc9f55

Controller development checkpoint:
8e51d4aa81681099f2db35891527e5cf27179cba

Development branch:
feature/151-controller-support

## New capabilities

- Native Android gamepad input support.
- Direct proportional analog ISR flight.
- Automatic loiter upon release of the flight stick.
- Independent right-stick geographic targeting cursor.
- Simultaneous aircraft movement and targeting.
- Physical track selection, cycling, collection and disposition.
- Passive sensor deployment and EWO targeting.
- Supply targeting and BLUFOR reconstitution.
- Context-sensitive campaign and training controls.
- Manual and autonomous ISR control switching.
- Controller-driven pause and resume.
- Controller menu navigation and settings interaction.
- Global Operations globe rotation, zoom and OA selection.
- Controller-driven collection planning.
- Persistent controller profiles.
- Independent stick deadzone and sensitivity configuration.
- Gameplay-only button remapping.
- Factory menu navigation retained during gameplay remapping.
- Live controller diagnostics and default restoration.
- Neutral input rearming and disconnect handling.
- Touchscreen and mouse input coexistence.

## Defect correction

Removed an obsolete tutorialFinish callback reference
from successful Training disposition handling.

The defect existed in the .150 baseline.
Existing tutorial progression remains intact.

## Final acceptance

User-confirmed physical and browser acceptance:

| Platform | Capability groups | Result |
|---|---:|---|
| Anbernic RG556 | 12 | PASS |
| Samsung XCover6 Pro | 10 | PASS |
| Local desktop browser/PWA | 9 | PASS |
| Total | 31 | PASS |

Additional release validation:

- JavaScript syntax: PASS.
- Root/staged/native source parity: 7/7 PASS.
- Production version metadata: PASS.
- Android synchronization: PASS.
- Local browser service worker activation: PASS.
- Local browser offline operation: PASS.
- Protected application configuration: PASS.

## Compatibility

Primary physically validated controller device:
Anbernic RG556 in Xbox controller mode.

Touchscreen regression device:
Samsung XCover6 Pro.

Controller configuration includes RG556 Xbox,
RG556 Nintendo and standard gamepad profiles.

Automatic detection cannot distinguish RG556 Xbox
and Nintendo modes when device identifiers are identical.
Use the appropriate explicit profile when necessary.

Other controller hardware has not received physical
release acceptance.

Some native system dialogs, developer text entry and
individual planning vertex editing may require touch
or mouse input.

## Release preservation

Application identity, permissions, dependency configuration,
existing progression storage and signing configuration
are preserved.

Production service worker cache:
contact-imminent-v0.11.6.151

Controller configuration storage:
ci.controller.config.v1

## Remaining publication verification

- Generate and validate signed Android release package.
- Confirm Google Play versionCode availability.
- Google Play closed testing publication.
- Hosted browser deployment and verification.
- Hosted upgrade and failed-update recovery testing.
- Physical iPhone compatibility testing.
- Extended endurance validation beyond local acceptance.

No production publication is implied by this checkpoint.