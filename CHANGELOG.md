# Changelog

All notable changes to Easy Kap are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/).

Every release needs a section here before its tag is pushed: the release workflow fails without one, and the section becomes both the GitHub release notes and the notes Sparkle shows in the update window.

## [Unreleased]

## [0.1.11] - 2026-12-09

### Changed

- Easy Kap checks for updates every 2 hours instead of once a day, so new versions show up sooner.

## [0.1.10] - 2026-12-09

### Changed

- After converting, the result shows a preview of the export that you can drag straight into another app, along with its size, length, frame rate and the folder it was saved in. Click the folder to show the file in Finder.
- **Copy** is now the main button after converting (⌘C). It confirms with "Copied" and closes the window. **Show in Finder** has ⌘R, and Esc closes.

### Fixed

- When **Open With** fails to open the export, the result shows a warning instead of a success checkmark.

## [0.1.9] - 2026-11-24

### Added

- ⇧⌘K starts and stops a recording from any app. The screen recording guide shows the shortcut once access is granted, and you can change or clear it there or in Settings → General.
- Usage data also covers how a recording starts and ends, including pauses, picking the area, the permission steps and closing the editor, still without recordings, file names or paths.

## [0.1.8] - 2026-11-02

### Added

- Easy Kap sends anonymous usage data, such as which export formats are used and whether recordings fail, to help find what to improve. It never includes your recordings, file names or paths. Turn it off in Settings → General → Privacy.

## [0.1.7] - 2026-11-02

### Changed

- Settings is split into General, Recording and About tabs, so it fits on small screens.
- Recording without Screen Recording permission first opens a short guide that explains the steps, instead of jumping straight to System Settings. Once access is granted, the guide offers to start recording.

## [0.1.6] - 2026-11-02

### Added

- Simplified Chinese. Easy Kap follows your Mac's language, and Settings has a Language menu to switch between English and 简体中文.
- Settings shows whether Easy Kap may record your screen. Without that permission, Easy Kap opens Settings at launch. **Allow…** opens System Settings at Screen & System Audio Recording, with a panel beside it holding Easy Kap's icon: drag it into the list to allow recording. The panel closes by itself once access is granted.

### Fixed

- Converting a recording to GIF or APNG no longer fails with "Cannot Decode". Recordings skip frames while the screen is still, and the converter couldn't handle the gaps.

### Changed

- The editor exports MP4 by default, and the format menu lists MP4 before GIF. Your last chosen format is still remembered.
- While recording, the screen stays dimmed outside the recorded area, so viewers can see what is being recorded. Clicks still reach the apps below, and the dimming is not part of the recording.

## [0.1.5] - 2026-10-24

### Added

- Settings shows Easy Kap's icon, version and links to the website, the GitHub repository, the release notes and the issue tracker.

### Fixed

- While recording, the menu bar shows only Easy Kap's own icon. macOS used to add a second, white stop button next to it.
- The editor opens in front of other apps after a recording stops. It used to open behind the app you were using.

### Changed

- The menu bar ring has a bolder line, and keeps the same size and line width while recording: red while recording, grey while paused.
- Settings groups recording options into Video and Audio sections.

## [0.1.4] - 2026-10-23

### Fixed

- The menu bar icon's menu opens in full below the icon. It used to open collapsed and had to be scrolled.
- Stopping a recording with both menu bar buttons, Easy Kap's and the system's, no longer shows "Failed due to an invalid parameter".

## [0.1.3] - 2026-10-23

### Added

- Easy Kap is signed with a Developer ID and notarized by Apple, so macOS opens it without asking you to allow it in System Settings.

### Fixed

- Easy Kap 0.1.2 quit as soon as it opened. macOS refused to load the update framework into an ad-hoc signed app running with the hardened runtime.

### Changed

- The disk image window is taller, so the install instructions sit clear of the window's bottom edge.

## [0.1.2] - 2026-10-23

### Added

- Automatic updates. Easy Kap checks for new versions in the background and installs them when you agree. **Check for Updates…** is in the menu bar menu, and Settings has a switch to turn automatic checks off.
- Settings shows the installed version.

## [0.1.1] - 2026-10-23

The first public release of Easy Kap, a native rewrite of Kap.

### Added

- Record any area of a screen with ScreenCaptureKit: drag a selection, lock an aspect ratio, type an exact size, or pick a whole screen or an app's window. The last recorded area is remembered.
- Pause and resume a recording from the menu bar.
- Record system audio, the microphone, or both, and show the cursor and click highlights.
- An editor that loops the recording, with a hover trim bar, frame previews, resizing and frame rate options.
- Export to GIF, MP4 (H.264), MP4 (HEVC) and APNG, and save to disk, copy to the clipboard, or open with another app.
- A universal disk image for Apple Silicon and Intel, built by GitHub Actions. It opens to a window with the app, an Applications shortcut and install instructions.
- While recording, the menu bar shows a red Kap ring and the time recorded. Stopping from the macOS screen recording indicator also saves the recording.

## [0.1.0] - 2026-10-23

Tagged but never released: the build crashed the Swift 6.3 compiler in Xcode 26.6. Version 0.1.1 contains the fix.

[Unreleased]: https://github.com/chen86860/easy-kap/compare/v0.1.11...HEAD
[0.1.11]: https://github.com/chen86860/easy-kap/compare/v0.1.10...v0.1.11
[0.1.10]: https://github.com/chen86860/easy-kap/compare/v0.1.9...v0.1.10
[0.1.9]: https://github.com/chen86860/easy-kap/compare/v0.1.8...v0.1.9
[0.1.8]: https://github.com/chen86860/easy-kap/compare/v0.1.7...v0.1.8
[0.1.7]: https://github.com/chen86860/easy-kap/compare/v0.1.6...v0.1.7
[0.1.6]: https://github.com/chen86860/easy-kap/compare/v0.1.5...v0.1.6
[0.1.5]: https://github.com/chen86860/easy-kap/releases/tag/v0.1.5
[0.1.4]: https://github.com/chen86860/easy-kap/releases/tag/v0.1.4
[0.1.3]: https://github.com/chen86860/easy-kap/releases/tag/v0.1.3
[0.1.2]: https://github.com/chen86860/easy-kap/releases/tag/v0.1.2
[0.1.1]: https://github.com/chen86860/easy-kap/releases/tag/v0.1.1
[0.1.0]: https://github.com/chen86860/easy-kap/tree/v0.1.0
