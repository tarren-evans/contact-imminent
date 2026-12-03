# Contact Imminent v0.11.6.153

## VISUAL IDENTITY & BRANDING

Release date: December 2, 2026
Developer: Inactive Studios LLC
Release channel: Local development checkpoint
Android application ID: com.inactivestudios.contactimminent
Android versionCode: 11
Android minSdk: 24
Android targetSdk: 36

## 1. Release objective

Establish a unified visual identity across Android launcher
resources, game startup artwork, browser/PWA branding and
home screen legal navigation while preserving existing
gameplay, controller functionality and player progression.

## 2. Visual identity

- Introduced the new Contact Imminent brand artwork.
- Established a tactical cyan, amber, olive and dark
  industrial visual identity.
- Updated Android standard, round and adaptive launcher
  resources across all five supported density groups.
- Preserved the existing Android application identity.
- Deferred dedicated monochrome themed launcher artwork.

## 3. Startup experience

- Replaced legacy loading artwork with the new command
  center composition.
- Preserved the original artwork master outside the repository.
- Optimized runtime artwork using WebP.
- Preserved the existing loading progress mechanism.
- Preserved the Inactive Studios animated studio reveal.
- Added responsive loading artwork presentation.
- Prevented duplicate title presentation.
- Preserved existing startup and audio initialization logic.

## 4. PWA branding

Updated the following assets:

- assets/icons/icon-192.png
- assets/icons/icon-512.png
- assets/icons/icon-maskable-512.png
- assets/icons/apple-touch-icon.png

The existing web manifest was preserved.

The maskable icon incorporates additional safe-area padding.

The command center loading artwork was added to the
service worker core offline asset inventory.

## 5. Legal navigation

Added a responsive home screen TERMS link alongside the
existing PRIVACY POLICY link.

Terms of Service:
https://inactivestudios.com/terms/

Contact Imminent Privacy Policy:
https://inactivestudios.com/privacy/contact-imminent/

Preserved the existing Inactive Studios logo and privacy
policy destination.

Validated touch, mouse, keyboard and RG556 controller
navigation as applicable.

External legal websites require internet connectivity.
The game remains functional offline.

No new legal acceptance tracking, consent mechanism or
advertising privacy management changes were introduced.

## 6. Asset optimization

New runtime loading artwork:

assets/icons/boot-command-center.webp

Original master:
2,370,685 bytes

Optimized runtime WebP:
394,440 bytes

Retired legacy artwork:

assets/icons/icon-master-1024.png

Retired asset size:
1,246,179 bytes

The legacy asset was archived in a local recovery backup
and removed from source, staged and native runtime assets.

## 7. Application size

Previous v0.11.6.152 staged application:
90,324,810 bytes

Current v0.11.6.153 staged application:
89,587,313 bytes

Staged storage reduction:
737,497 bytes

Current staged file count:
272

Previous RG556 installed APK:
101,326,934 bytes

Current installed APK on both Android test devices:
100,646,510 bytes

Installed APK storage reduction:
680,424 bytes

Current installed APK size:
95.98 MiB

These measurements describe local staged assets and
installed development APKs, not Google Play download size.

## 8. Functional preservation

No gameplay mechanics, controller behavior, progression
systems, audio behavior or advertising consent logic were
intentionally changed.

Changes to game.js, controller.js and controller-menu.js
were limited to version metadata.

Existing player progression and saved preferences were
preserved during in-place native installations.

## 9. Manual acceptance results

RG556 native:
45/45 PASS

Samsung XCover6 Pro native:
36/36 PASS

Desktop browser and PWA:
42/42 PASS

Total cumulative manual acceptance:
123/123 PASS

Counts include successive acceptance batches and retests,
not necessarily unique test cases.

No unresolved defects were reported within this test scope.

## 10. Native package verification

RG556:
- versionName: 0.11.6.153
- versionCode: 11
- Installed APK: 100,646,510 bytes
- In-place installation verified

Samsung XCover6 Pro:
- versionName: 0.11.6.153
- versionCode: 11
- Installed APK: 100,646,510 bytes
- In-place installation verified

Native package verification:
2/2 PASS

## 11. PWA upgrade verification

Local test origin:
http://127.0.0.1:8153/

The .153 service worker initially installed successfully
and waited while the .152 worker controlled the page.

Normal browser closure and reopening completed activation.

Final verification:
- Active .153 service worker: PASS
- Page controlled by .153: PASS
- Worker activated: PASS
- No waiting worker: PASS
- New .153 cache present: PASS
- Previous .152 cache retired: PASS

Final lifecycle verification:
6/6 PASS

No manual cache deletion, worker unregistration or
forced skipWaiting operation was required.

Final offline acceptance:
10/10 PASS

## 12. Source integrity

Version promotion:
27 version references updated across six files.

Version promotion recovery:
6/6 backup files verified.

Protected source and asset integrity:
11/11 PASS during version promotion.

JavaScript syntax:
4/4 PASS.

Source/staged/native parity:
12/12 PASS.

Retired artwork exclusion:
PASS.

Git diff whitespace validation:
PASS.

## 13. Recovery checkpoints

Local recovery directories:

- backups/153-Branding-Step2-20261202-190736
- backups/153-Branding-Step4B-20261202-191526
- backups/153-Branding-Step4D-20261202-191757
- backups/153-Branding-Step5A-20261202-192230
- backups/153-Branding-Step8B-20261202-193317
- backups/153-Branding-Step9A-20261202-193444
- backups/153-Branding-Step10B-20261202-194351

Recovery directories remain local and are not intended
for inclusion in the release commit.

## 14. Git lineage

Branch:
feature/153-visual-identity

Previous release:
v0.11.6.152

Parent baseline:
a151fee455f1e748c242bab2bd19b589445a0e0e

## 15. Outstanding validation and distribution

The following remain outside this local release checkpoint:

- Physical iOS device validation.
- Installed desktop PWA launcher appearance.
- Dedicated monochrome themed Android launcher artwork.
- Comprehensive extended gameplay regression testing.
- Production-hosted PWA upgrade verification.
- Signed Android App Bundle generation.
- Google Play versionCode availability confirmation.
- Google Play publication.
- Independent legal and regulatory compliance review.

No remote push or production publication is authorized
as part of this local release checkpoint.

## 16. Release conclusion

The visual identity refresh, startup artwork, Android
launcher resources, PWA branding, legal navigation and
local offline upgrade behavior have been validated within
the documented acceptance scope.

The release is ready for the local Git checkpoint.
