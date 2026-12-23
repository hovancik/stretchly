# Stretchly [![Stretchly is listed in Delightful Humane Design](https://codeberg.org/delightful-commons/delightful-humane-design/raw/branch/main/humane-tech-badge.svg)](https://codeberg.org/delightful-commons/delightful-humane-design) [![Test status on trunk](https://img.shields.io/github/actions/workflow/status/hovancik/stretchly/tests.yml?branch=trunk&label=tests)](https://github.com/hovancik/stretchly/actions/workflows/tests.yml?query=branch%3Atrunk) [![JavaScript Standard Style](https://img.shields.io/badge/code%20style-standard-brightgreen.svg)](https://standardjs.com/) [![Code coverage on trunk](https://img.shields.io/codecov/c/github/hovancik/stretchly/trunk)](https://app.codecov.io/gh/hovancik/stretchly/tree/trunk) [![Project translation progress on Weblate](https://img.shields.io/weblate/progress/stretchly)](https://hosted.weblate.org/engage/stretchly/)

<img src="stretchly_128x128.png" align="right" alt="Stretchly logo">

> **The break time reminder app**

*Stretchly* is a cross-platform [Electron](https://www.electronjs.org/) app that reminds you to take breaks when working on your computer.

[![Become a Sponsor!](https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=GitHub&color=success)](https://github.com/sponsors/hovancik) [![Become a Patron!](https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=Patreon&color=success)](https://www.patreon.com/hovancik)

<img src="break-preview.png" width="100%" alt="Stretchly Mini break with the reminder “Close your eyes and relax.”">

## Table of contents

- [Install](#install--)
- [Default behavior](#default-behavior)
- [Preferences](#preferences)
  - [Advanced Preferences](#advanced-preferences)
  - [Sync Preferences](#sync-preferences)
- [Configuration file](#configuration-file)
- [Support Stretchly](#support-stretchly)
- [Getting help](#getting-help)
- [Development](#development)
- [Known issues](#known-issues)
- [Contributors](#contributors)
- [Humans and Tools](#humans-and-tools)
- [License](#license)

## Install [![GitHub All Releases](https://img.shields.io/github/downloads/hovancik/stretchly/total)](https://github.com/hovancik/stretchly/releases) [![Repository families packaging Stretchly on Repology](https://img.shields.io/repology/repositories/stretchly?label=repository%20families)](https://repology.org/project/stretchly/versions)

Visit the [official Stretchly releases](https://github.com/hovancik/stretchly/releases) to download Stretchly for macOS, Windows or Linux. Choose an installation package or a portable version for your system. For supported OS versions, see [Electron's platform support](https://github.com/electron/electron/blob/main/README.md#platform-support).

### macOS

Requires macOS Ventura (13) or later.

It is recommended to install *Stretchly* with [Homebrew tap](https://github.com/hovancik/homebrew-stretchly) by running the following command.
See [Application Signing](#application-signing) for details.
```zsh
brew install --cask hovancik/stretchly/stretchly
```

> Note for macOS users: Homebrew recently disabled the `--no-quarantine` flag. As a result, macOS Gatekeeper may block the app on its first launch, showing an "unidentified developer" warning. To bypass this, go to `System Settings > Privacy & Security`, scroll down, and click Open Anyway next to the Stretchly alert. Alternatively, locate the app in Finder, Control-click (or Right-click) its icon, and select Open.

When upgrading, run the following command.
Don't forget to Quit Stretchly, first.
```zsh
brew upgrade --cask hovancik/stretchly/stretchly
```

To uninstall:
```zsh
brew uninstall --cask hovancik/stretchly/stretchly
brew untap hovancik/stretchly
```

> **Note:** A `stretchly` cask also exists in the default `homebrew/cask` tap. It is deprecated and [scheduled to be disabled on September 1, 2026](https://github.com/Homebrew/homebrew-cask/blob/main/Casks/s/stretchly.rb) because the app is unsigned and fails Homebrew's Gatekeeper check. Until then, the bare name `stretchly` is ambiguous — always use the fully qualified `hovancik/stretchly/stretchly` to get this tap's version.

If you're using [Alfred](https://www.alfredapp.com) or [Raycast](https://www.raycast.com/) on macOS you can use this [Alfred Workflow](https://github.com/KingOfSpades/stretchFred) or [Raycast Extension](https://www.raycast.com/u-ran/stretchly) to interact with Stretchly.

#### Application Signing

*Stretchly* is only ad-hoc signed (due to its costs and me not owning supported Apple device) so you will need to use a workaround for the first run. The workaround
depends on if you're running an Intel or Apple Silicon chip.

- **Intel Chips**: [Open a Mac app from an unidentified developer](https://support.apple.com/guide/mac-help/open-a-mac-app-from-an-unidentified-developer-mh40616/mac).
- **Apple Chips**: Open a terminal and run this command:

```bash
sudo xattr -r -d com.apple.quarantine /Applications/Stretchly.app
```

Not sure which chip your computer has? [Here's how to tell](https://support.apple.com/en-us/HT211814).

### Windows

To download Stretchly for Windows, open the [Stretchly releases page](https://github.com/hovancik/stretchly/releases) and choose the `.exe` file whose name starts with `Stretchly-Setup-` in the latest release. If your PC has an ARM processor, such as Snapdragon, choose the one ending in `-arm64.exe`. Open the downloaded file to install Stretchly.

You can also install *Stretchly* with [Chocolatey](https://chocolatey.org) by running the following command from the command line or from PowerShell:
```powershell
choco install stretchly
```

To update:
```powershell
choco upgrade stretchly
```

Stretchly is also available in Microsoft's [winget](https://docs.microsoft.com/en-us/windows/package-manager/winget/).
You can install it by running:
```powershell
winget install -e --id Stretchly.Stretchly
```

[Get Stretchly from the Microsoft Store](https://apps.microsoft.com/store/detail/stretchly/9PP2B76LQQBN?hl=en-us&gl=us).

To install Stretchly silently for all users, open Command Prompt as administrator in the download folder. Replace `installer.exe` in this command with the name of the Stretchly setup file you downloaded:
```cmd
installer.exe /S /allusers
```

### Linux / Portable

Choose a Linux package or a portable version of Stretchly from the [official Stretchly releases](https://github.com/hovancik/stretchly/releases).

You can also get [Stretchly on Flathub](https://flathub.org/apps/details/net.hovancik.Stretchly) or [Stretchly on the Snap Store](https://snapcraft.io/stretchly).

For Debian/Ubuntu and derivates you could also try this `apt` repository: `deb [trusted=yes] https://apt.fury.io/hovancik/ /`.

#### Linux note

Please see [http://electron.atom.io/docs/api/tray/](http://electron.atom.io/docs/api/tray/) for Electron's Tray Linux specifics.

For Natural breaks, you might need some packages too (`libxss-dev`).

If *Stretchly* is not starting, you might need to run:
```sh
sudo sysctl kernel.unprivileged_userns_clone=1
sudo sysctl -w kernel.apparmor_restrict_unprivileged_userns=0
```
Read more [here](https://github.com/electron/electron/issues/17972). Depending on your distro, you probably want to do something similar to this, so the preferences are kept after reboot: Add `kernel.unprivileged_userns_clone=1` and `kernel.apparmor_restrict_unprivileged_userns=0` to `/etc/sysctl.d/00-local-userns.conf` and reboot.

If you're on Wayland and you would like to be able to monitor idle time, you'll need to add your user to `input` group, with `sudo gpasswd --add $USER input` (depending on your distro) and logout/login to take an effect.

### Running from source

To run *Stretchly* from source you will need [Node.js](https://nodejs.org/), ideally the one specified in `package.json`. Clone the repo, run `npm install` and then simply run `npm start` to start *Stretchly*.

### Custom installer

You can create a custom Stretchly installer by running `npm run pack` or `npm run dist` after `npm install --no-save`.

## Default behavior

When you run *Stretchly* for the first time, you are presented with a Welcome window that allows you to change the language, review the preferences, view the online tutorial or simply continue with the default preferences.

<img src="welcome.png" width="900" alt="Welcome window with English selected in the language list">

*Stretchly* runs in the background, displaying a reminder window from time to time with an idea for a break.

<img src="minibreak.png" width="960" alt="Mini break with a countdown and the reminder “Stand from your chair and stretch.”">

By default, there is a 20 second Mini break every 10 minutes and a 5 minute Long break every 30 minutes (after 2 Mini breaks).

<img src="longbreak.png" width="960" alt="Coffee break reminder suggesting a five-minute walk">

You'll be notified 10 seconds before a Mini break (and 30 seconds before a Long break) so that you can prepare to pause your work.

<img src="notification.png" width="420" alt="Stretchly notification reading “Mini break in 10 seconds”">

When a break starts, you can postpone it once for 2 minutes (Mini breaks) or 5 minutes (Long breaks). Then, after a specific time interval passes, you can skip the break. Both actions are available by clicking on the link at the bottom of the window or by using the `Ctrl/Cmd + X` keyboard shortcut.

<img src="skip.png" width="960" alt="Mini break with the option “Skip this break” below the countdown">

Where supported, hover over the *Stretchly* icon in your system tray or menu bar to see when your next breaks are due.

<img src="tray-tooltip.png" width="400" alt="Next Mini break in about 1 minute and next Long break after 1 Mini break">

Clicking the *Stretchly* icon in your system tray or menu bar will display the current status of breaks, provide menu items with extra functionality, and link to the Preferences.

Choose **Pause breaks** from the tray or menu bar to pause breaks for a set time, until morning or indefinitely.

<img src="tray.png" width="346" alt="Stretchly menu with upcoming breaks, Skip to the next, Pause breaks, Reset breaks and Preferences"> <img src="pause-breaks.png" width="416" alt="Pause breaks menu with timed options, Until morning and Indefinitely">

*Stretchly* is monitoring your idle time, so when you are idle for 5 minutes, breaks will be paused until you return.

*Stretchly* also monitors Do Not Disturb (Focus or Focus assist on some systems), so breaks are paused when it is on.

*Stretchly* follows the theme of your system and is also available in dark mode.

<img src="dark.png" width="720" alt="The Love Stretchly tab in dark mode with a Support Stretchly button">

### Interact with stretchly from command line

When a Stretchly instance is running, the `stretchly` command can be use to interact with it from the command line.

The Stretchly setup file from GitHub Releases adds `stretchly` to PATH on Windows, so you can run commands from a new terminal without specifying the full executable path.

Type `stretchly help` to get a list of all commands and options available as well as some examples.

## Preferences

Most of the preferences can be customized by clicking on the "Preferences" item in the tray or menu bar. (Where supported, you can also double-click the *Stretchly* icon.)

You can also select **Restore defaults** on the **Settings** tab to return to the default preferences.

<img src="preferences.png" width="720" alt="Settings tab with windowed breaks, exercise tips and idle detection enabled">

Preferences are divided into multiple categories and you are encouraged to take some time to make *Stretchly* your own by customizing them. For example, on the **Schedule** tab you can change how often you take breaks and how long they last.

<img src="schedule.png" width="720" alt="Schedule showing 20-second Mini breaks every 10 minutes and 5-minute Long breaks every 30 minutes">

On the **Theme** tab, you can choose a break color, sound and icon for the tray or menu bar.

<img src="theme.png" width="720" alt="Theme tab with Green clouds selected, sound options and settings for the tray or menu bar icon">

### Advanced Preferences

Open **Advanced Preferences** from the tray or menu bar to edit additional settings. For more options, see [Configuration file](#configuration-file).

<img src="advanced-preferences.png" width="840" alt="Advanced Preferences showing notification timing and postponement limits for Mini and Long breaks">

### Sync Preferences

Open **Sync Preferences** from the tray or menu bar and sign in with GitHub or Patreon to sync your preferences. You can compare your preferences with a saved backup before restoring it.

<img src="sync-preferences.png" width="900" alt="Sync Preferences showing different Mini break colors on this device and in the saved backup">

## Configuration file

This section covers preferences editable via the app, as well as options and values available only in the preferences file.

All preferences are saved in a JSON file, so you can set Stretchly in the way you need. Use the `Ctrl/Cmd + D` shortcut while viewing the About section of Preferences, to show debug info and display a clickable link to the preferences file.

It's recommended to Quit *Stretchly* before editing the preferences file.

To make sure that all works as expected, it's always good idea to check that format of the preferences file is correct, ie. by using [jsonformatter](https://jsonformatter.curiousconcept.com/).

After you make changes to preferences files, some of the values being shown in Preferences or elsewhere might show incorrect value, as the UI is expecting specific values and is not handling cases where user makes manual changes to preferences file.

Some extra preferences can be edited in [Advanced Preferences](#advanced-preferences), available from the tray or menu bar. These preferences are marked with an [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences) badge.

Preferences marked with ![Not Reliable](https://img.shields.io/badge/Not_Reliable-β-yellow) might not work correctly and might break *Stretchly*. Use at own risk.

**Note:** Mini break preferences use the `miniBreak` prefix; Long break preferences use the `longBreak` prefix.

### Preferences editable in Preferences

Here are the preferences editable in Preferences. If values in Preferences do not suit your style, you could edit them manually:

- `miniBreakDuration` - duration of Mini break (ms)
- `miniBreakInterval` - interval of Mini break (ms)
- `longBreakDuration` - duration of Long break (ms)
- `longBreakInterval` - interval of Long break (Mini breaks)
- `longBreakNotification` - show notification before Long break
- `miniBreakNotification` - show notification before Mini break
- `miniBreak` - enable Mini breaks
- `longBreak` - enable Long breaks
- `miniBreakStrictMode` - enable strict mode for Mini breaks
- `longBreakStrictMode` - enable strict mode for Long breaks
- `longBreakColor` - theme color code for Long breaks,
- `miniBreakColor` - theme color code for Mini breaks,
- `transparentMode` - show break windows as transparent
- `longBreakEndSound` - sound at the end of Long breaks
- `miniBreakEndSound` - sound at the end of Mini breaks
- `fullscreen` - show breaks in fullscreen mode
- `ideas` - show break ideas
- `naturalBreaks` - monitor idle time
- `allScreens` - show breaks on all screens
- `language` - language
- `useMonochromeTrayIcon` - use monochrome icon
- `trayIconStyle` - icon style for the tray or menu bar: default, time to break, or progress to break
- `silentNotifications` - enable sounds
- `monitorDnd` - monitor Do Not Disturb mode
- `checkNewVersion` - check for new versions

### Editing break ideas
In the preferences file, change `useIdeasFromSettings: false,` to `useIdeasFromSettings: true,` and edit `longBreakIdeas` and `miniBreakIdeas`.

Note that when a new *Stretchly* version with new break ideas is out, your custom ideas will not be overwritten nor new break ideas will be added to your custom ones. You can reset break ideas to the latest defaults when you "Restore defaults" from Preferences window.

#### Using HTML in break ideas
You can use simple HTML formatting in custom break ideas to enhance their appearance:

**Allowed HTML elements:**
- `<a>` - links (only `https://` and `mailto:` URLs are allowed)
- `<b>` - bold text
- `<i>` - italic text
- `<br>` - line breaks
- `<p>` - paragraphs
- `<h1>`, `<h2>`, `<h3>` - headings
- `<img>` - local images (filenames only, see below)

**Using links:**
```json
"longBreakIdeas": [
  {
    "data": ["<b>Stretch Time!</b>", "Try this <a href=\"https://example.com/stretch\">stretching routine</a>"],
    "enabled": true
  }
]
```

**Using local images:**

Place your images in the `images` folder inside Stretchly's user data directory (see Preferences → About → Debug info for the exact location). Then reference them by filename only:

```json
"longBreakIdeas": [
  {
    "data": ["<b>Desk Yoga</b>", "Try this pose: <img src=\"yoga-pose.png\" width=\"200\">"],
    "enabled": true
  }
]
```
Supported image formats: PNG, JPEG, WebP, GIF. Only images from the local `images` folder are allowed - remote URLs will be blocked for security.

Stretchly sanitizes all HTML to keep break windows secure by removing any unsupported tags or unsafe content.

### Editing break notification interval [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
In the preferences file, change `longBreakNotificationInterval: 30000,` to whatever value you want. 30000 is 30 seconds. Same goes for Mini breaks.

### Editing sunrise time to pause breaks until morning
In the preferences file you can set the `morningHour` setting to pause until that hour today or the next day
Otherwise, you can set `morningHour: "sunrise"` and set `posLatitude`, `posLongitude` in
preferences to pause until the actual sunrise in your area.
E.g. if you live in Boston you would set:
`morningHour: "sunrise",`
`posLatitude: 42.3,`
`posLongitude: 71`

### Editing postpone functionality [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
In the preferences file, you can edit `miniBreakPostpone` and `longBreakPostpone` to enable or disable the ability to postpone breaks, `miniBreakPostponeTime` and `longBreakPostponeTime` to change the postpone time in milliseconds, `miniBreakPostponesLimit` and `longBreakPostponesLimit` to change the number of allowed postpones per break, and finally, `miniBreakPostponableDurationPercent` and `longBreakPostponableDurationPercent` to change the percentage of the break during which the user can postpone it.

### New version notification [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
In the preferences file, set `notifyNewVersion: false,` to disable new version notification.

### Sounds at the start of breaks [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
To configure the sound when a break starts, set for example `"miniBreakStartSound": "crystal-glass"`. Same for `longBreakStartSound`. Built-in values: `silence`, `crystal-glass`, `wind-chime`, `tic-toc`, `reverie`. Setting the value to `silence` means no sound will be played.

### Different sound for Mini and Long breaks
To use a different end sound for Mini breaks, set `miniBreakEndSound` to your desired value, e.g. `wind-chime`. Use `longBreakEndSound` for Long breaks. Choosing a sound in Preferences sets both end sounds. In manual-finish mode, the end sound plays when the configured duration is reached.

### Custom sounds

To use your own sounds, put WAV files in the `audio` folder inside Stretchly's user data directory. Open it from Preferences → About by pressing `Ctrl/Cmd + D` and clicking `audioFolder`.

To replace a sound from Preferences, name your file `crystal-glass.wav`, `wind-chime.wav`, `tic-toc.wav`, or `reverie.wav`. For example, save it as `crystal-glass.wav` and select Crystal Glass. Stretchly will use your file whenever that sound plays, including previews. Delete the file to get the original sound back.

You can also use your own filename, for example `my-sound.wav`. In the preferences file, set `"miniBreakEndSound": "my-sound"` or `"longBreakEndSound": "my-sound"`. The same works for `miniBreakStartSound` and `longBreakStartSound`. Leave out `.wav` in these settings. These sounds won't appear as new choices in Preferences. If you delete the file, change the setting back to a built-in sound.

Filenames can contain letters (`a-z`, `A-Z`), numbers, dots, underscores, and hyphens. Only `.wav` files are supported. The `silence` option always stays silent.

### Different color theme for Mini and Long breaks
To use a different theme for Mini breaks, set `miniBreakColor` in the preferences file to your desired color, e.g. `#123456`. Use `longBreakColor` for Long breaks. Choosing a theme in Preferences sets both colors to the selected preset.

### Natural breaks inactivity time [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
In the preferences file, set `naturalBreaksInactivityResetTime` to your preferred value (in milliseconds greater than than 20000ms). This is an idle time length, after which *Stretchly* breaks will be paused until the user resumes activity.

You can also set `naturalBreaksCheckInterval` in milliseconds: how often idle time is checked. A higher number means lower CPU and energy usage, but slightly less responsive detection. Default value is `2000` which is 2 seconds.

### Do Not Disturb check interval
In the preferences file, set `monitorDndCheckInterval` in milliseconds: how often Do Not Disturb status is checked. A higher number means lower CPU and energy usage, but slightly less responsive detection. On macOS and Linux this check can be relatively expensive, so increasing it can noticeably lower energy usage. Default value is `2000` which is 2 seconds.

### Volume for break sounds [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
In the preferences file, set `volume` to your preferred value. Default value is `1`, which is 100% volume. Set it, for example, to `0.61` for 61% volume. This applies to both start and end break sounds.

### Postpone/finish break shortcut
In the preferences file, set `endBreakShortcut` to your preferred value. We do not validate this input, so please check [Electron's documentation](https://www.electronjs.org/docs/latest/tutorial/keyboard-shortcuts#accelerators) for available values for key and modifier. When a given accelerator is already taken by other applications, this call will silently fail. This behavior is intended by operating systems, since they don't want applications to fight for global shortcuts.

If you'd like to disable the shortcut, set value to empty string `""`.

Default value is `CmdOrCtrl+X`.

### Manual finish break mode
If you want breaks to wait for you to finish them manually instead of automatically when the countdown reaches zero, set:

```
"miniBreakManualFinish": true,
"longBreakManualFinish": true
```

Once enabled, the break behaves normally until it reaches 100%, then the window switches to showing elapsed time since the break started. You must press the Finish button or use the `endBreakShortcut` to close the break.

### Toggle breaks shortcut

Toggling between Pause breaks and running breaks.

In the preferences file, set `pauseBreaksToggleShortcut` to your preferred value. We do not validate this input, so please check [Electron's documentation](https://www.electronjs.org/docs/latest/tutorial/keyboard-shortcuts#accelerators) for available values for key and modifier. When a given accelerator is already taken by other applications, this call will silently fail. This behavior is intended by operating systems, since they don't want applications to fight for global shortcuts.

If you'd like to disable the shortcut, set value to empty string `""`. That's the default value as well.

### Pause breaks durations and shortcuts

In the preferences file, set `pauseBreaksDurations` to define the timed options in the Pause breaks menu, in the listed order. Each entry has a `duration` in milliseconds and an optional global `shortcut`. For example, for 30 minutes and 90 minutes:

```json
"pauseBreaksDurations": [
  { "duration": 1800000, "shortcut": "" },
  { "duration": 5400000, "shortcut": "CmdOrCtrl+Shift+P" }
]
```

The defaults are 30 minutes, 1 hour, 2 hours and 5 hours, with shortcuts disabled. Use positive multiples of `60000` up to `2147460000`. Invalid entries are skipped; a value that isn't a list falls back to the defaults. Set `[]` to remove timed options and their shortcuts. Until morning and Indefinitely remain available.

Omit `shortcut` or set it to `""` to disable it. See [Electron's accelerator documentation](https://www.electronjs.org/docs/latest/tutorial/keyboard-shortcuts#accelerators) for supported shortcuts. Shortcuts already used by other applications may be unavailable. Existing fixed-duration shortcut preferences are migrated automatically into this list.

The separate `pauseBreaksUntilMorningShortcut` preference sets the Until morning shortcut and defaults to `""` (disabled).

### Skip to the next break shortcut

In the preferences file, set `skipToNextScheduledBreakShortcut`, `skipToNextMiniBreakShortcut`, `skipToNextLongBreakShortcut` to your preferred value. We do not validate this input, so please check [Electron's documentation](https://www.electronjs.org/docs/latest/tutorial/keyboard-shortcuts#accelerators) for available values for key and modifier. When a given accelerator is already taken by other applications, this call will silently fail. This behavior is intended by operating systems, since they don't want applications to fight for global shortcuts.

If you'd like to disable the shortcut, set value to empty string `""`. That's the default value as well.

### Reset breaks shortcut

In the preferences file, set `resetBreaksShortcut` to your preferred value. We do not validate this input, so please check [Electron's documentation](https://www.electronjs.org/docs/latest/tutorial/keyboard-shortcuts#accelerators) for available values for key and modifier. When a given accelerator is already taken by other applications, this call will silently fail. This behavior is intended by operating systems, since they don't want applications to fight for global shortcuts.

If you'd like to disable the shortcut, set value to empty string `""`. That's the default value as well.

### Start last break again shortcut

In the preferences file, set `startLastBreakAgainShortcut` to your preferred value. Like the `stretchly last` command, it starts the last Mini or Long break again, with the same idea, even if that break was skipped or postponed. It does nothing while a break is running or breaks are paused. We do not validate this input, so please check [Electron's documentation](https://www.electronjs.org/docs/latest/tutorial/keyboard-shortcuts#accelerators) for available values for key and modifier. When a given accelerator is already taken by other applications, this call will silently fail. This behavior is intended by operating systems, since they don't want applications to fight for global shortcuts.

If you'd like to disable the shortcut, set value to empty string `""`. That's the default value as well.

### Appearance [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
In the preferences file, change `themeSource: 'system'` to either `'light'` or `'dark'` to always use the specified theme.

In the preferences file, change `trayIconThemeSource: 'system'` to either `'light'` or `'dark'` to force the light or dark variant of the tray or menu bar icon instead of following the system theme. On Windows, `'system'` follows the Windows mode used by the taskbar. On macOS and Linux, it follows the same light/dark theme as the rest of Stretchly (the OS theme, or whatever `themeSource` is set to). On macOS this affects colour icons only; monochrome icons are tinted by the system.

### Break window color
In the preferences file, set `miniBreakColor` or `longBreakColor` to a six-digit hex color, such as `#123456`. Custom colors use the existing default text styling; text contrast is not selected automatically.

### Welcome window [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
To show the Welcome window again on the next start, change `"isFirstRun"` to `true`.

### Theme transparency [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
To specify how solid the break window should be when Theme transparency is enabled, set the value of `opacity` from `0` to `1` (which is in turn 0 to 100%). If you want the break window to have a blurred background, set the value of `blurredBackground` to `true` (for macOS only).

### Break background images

To show local images behind Mini and Long breaks, set these preferences:

```json
"breakBackgroundImage": true,
"breakImageFolder": "C:\\Users\\YourName\\Pictures\\Breaks"
```

Use an absolute folder path, such as `/Users/YourName/Pictures/Breaks` on macOS or `/home/yourname/Pictures/Breaks` on Linux. Escape Windows backslashes as `\\` in JSON. By default, `breakBackgroundImage` is `false` and `breakImageFolder` is empty.

Stretchly loads the list of PNG, JPG, JPEG and WebP files in that folder at startup, without searching subfolders. The list is refreshed on restart. Flatpak and Snap require a folder accessible from their sandbox.

Images rotate randomly, with one image shared by all screens during each break. A dark overlay keeps the text readable. Opaque images cover theme transparency and macOS background blur.

If a selected file is unavailable, Stretchly tries one other image. Empty or unreadable folders and failed image loads keep the original background and write an error to the log.

### Break window size [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
To specify the size of the break window, set the value of `breakWindowHeight` and `breakWindowWidth` from `0` to `0.99` (which is in turn 0 to 99% of the size of the screen). Don't set 100% as that's fullscreen.

### Make Stretchly show breaks as regular windows [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences) ![Not Reliable](https://img.shields.io/badge/Not_Reliable-β-yellow)

If you want Stretchly breaks to act as regular windows (have a titlebar, turn off always on top, be minimizable and focusable) set `showBreaksAsRegularWindows` to `true`.

### Kiosk mode for full screen breaks on macOS [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)

On macOS, full screen breaks use kiosk mode (native full screen), which moves breaks to their own Space with the system slide animation when a break starts and ends. To show full screen breaks in a window covering the whole screen instead, without any animation, uncheck "Use kiosk mode for full screen breaks" in Advanced Preferences, or set `useKioskMode` to `false` in the preferences file. Breaks then open on the current Space, the same way as breaks in a window, also above apps in native full screen, and cover the menu bar and Dock.

This is macOS only, and only applies when breaks are shown in Full screen and `showBreaksAsRegularWindows` is `false`. Setting `breakWindowWidth` and `breakWindowHeight` to `1` for breaks in a window is not the same: macOS keeps such a window below the menu bar.

Without kiosk mode, the app that was active before the break stays active behind the break window, so keyboard input still reaches it during the break. In kiosk mode it doesn't.

### Show break countdown only on one screen

By default, when breaks are shown on all screens (`allScreens: true`), the countdown and break idea are shown on every screen. If you'd rather keep the other screens blanked and show the countdown and idea on a single screen only, set `breakContentScreen` in the preferences file to one of:

- `"all"` - show the content on all screens (default)
- `"primary"` - show the content only on the primary screen
- `"cursor"` - show the content only on the screen where the cursor is when the break starts
- a screen index (e.g. `0`, `1`) - show the content only on that screen

This option has no effect when `allScreens` is `false` or when `showBreaksAsRegularWindows` is `true`. Invalid values fall back to `"all"`.

### Control break reminders based on running programs

By editing `appExclusions` in the preferences file, you can automatically control when Stretchly schedules break reminders based on running programs.

To pause break reminders while any of the listed programs are running, use `"rule": "pause"`:

Linux
```
"appExclusions": [
    {
        "rule": "pause",
        "active": true,
        "commands": [
            "/usr/bin/vlc",
            "signal-desktop"
        ]
    }
]
```

Windows
```
"appExclusions": [
    {
        "rule": "pause",
        "active": true,
        "commands": [
            "librewolf.exe",
            "masseffectlauncher.exe"
        ]
    }
]
```

To allow break reminders only while at least one listed program is running, use `"rule": "resume"`. Break reminders are paused when none of the listed programs are running:

Linux
```
"appExclusions": [
    {
        "rule": "resume",
        "active": true,
        "commands": [
            "/usr/bin/vlc",
            "signal-desktop"
        ]
    }
]
```

Windows
```
"appExclusions": [
    {
        "rule": "resume",
        "active": true,
        "commands": [
            "librewolf.exe",
            "masseffectlauncher.exe"
        ]
    }
]
```

The `active` setting enables or disables a rule. You can specify multiple rules in `appExclusions`. Stretchly uses only the first rule marked `"active": true`; all later rules are ignored, even if the selected rule matches no running program. Both `pause` and `resume` rules can be present in the file, but they are not combined. If no rule is active, running programs do not affect break reminders.

Within the selected rule, any matching entry in `commands` is enough. Matching uses case-sensitive substrings of the process name or command line reported by the operating system. Match the capitalization as reported, which may differ from the program's display name. For example, `"exe"` matches any process whose reported name or command line contains `"exe"`.

On Windows, use process names such as `librewolf.exe`, without paths. The process-listing API used by Stretchly reports only process names on Windows, so paths will not match.

Manually pausing Stretchly stops monitoring running programs for the duration of that pause. When you resume, or a timed pause ends, monitoring restarts and the selected rule applies again. Resuming does not disable the rule.

You can also specify `appExclusionsCheckInterval` in milliseconds: lower number means more often checks, but also higher CPU usage. Default value is `2000` which is 2 seconds.

### Pause breaks on Suspend/Lock ![Not Reliable](https://img.shields.io/badge/Not_Reliable-β-yellow)
If you don't want to reset breaks once system is back from Suspend/Lock, set `pauseForSuspendOrLock` to `false`.

### Monitor to show breaks on ![Not Reliable](https://img.shields.io/badge/Not_Reliable-β-yellow)
In case you have disabled showing of breaks on all monitors, you can specify which one should contain the break window. Set `screen` value to one of the following:
- `"primary"` - primary monitor as given by OS
- `"cursor"` - monitor where there is cursor
- `"0"` (or `0`), `"1"`, `"2"` etc, where `"0"` is the first monitor returned by OS and so forth

### Show current time in breaks [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
To show current time in breaks, set the value of `currentTimeInBreaks` from `false` to `true`.

To change the clock's font size, set `currentTimeInBreaksFontSize` to a number in pixels, for example `48`. The default is `28`.

To change how the time is shown, set `currentTimeInBreaksFormat` to a [Luxon format string](https://moment.github.io/luxon/#/formatting?id=table-of-tokens). The default is `"tt"` (localized time with seconds). For example, `"cccc, D, tt"` also shows the weekday and date.

### Break Health Mode
Inspired by the screen-edge vignette used in video games to indicate low health, this mode adds a visual indicator around the edges of your break screen. The effect starts subtle and grows more intense each time you skip or postpone a break, and fades back down when you let breaks complete naturally. To enable it, set `breakHealthMode` to `true`.

### Hide the tray or menu bar icon [![Advanced Preferences](https://img.shields.io/badge/Advanced_Preferences-✔-success)](#advanced-preferences)
To hide the *Stretchly* icon in the tray or menu bar, set the value of `showTrayIcon` from `true` to `false`.

Note that this will disable graphical way of opening Stretchly Preferences. To access Preferences, you will have to use command line options (ie: `stretchly preferences` on Linux).

### Tray or menu bar access in Strict mode
If you want to open the *Stretchly* menu from the tray or menu bar even in Strict mode, set `showTrayMenuInStrictMode` to `true`.

### Show custom message in Preferences
If you want to show custom message in Preferences, set `customPreferencesMessage` to string of your liking.

This might be useful for corporate installations.

### Disable app update functionality
If you want to disable functionality around app updates, set `disableAppUpdateFeatures` to `true`. This will make Stretchly not to check for new versions and hide related elements from the app. This value takes preference over `checkNewVersion` and `notifyNewVersion`.

This might be useful for corporate installations.

### Hide location of preferences file in Debug info
If you want to hide location of preferences file in Debug info, set `hidePreferencesFileLocation` to `true`.

This might be useful for corporate installations.

### Hide Strict Mode preferences
If you want to hide Strict Mode preferences section from the Preferences window, set `hideStrictModePreferences` to `true`.

This might be useful for corporate installations.

### Hide Sync Preferences
To hide Sync Preferences from the tray or menu bar, set `hideSyncPreferences` to `true`.

This might be useful for corporate installations.

### Use X11 backend on Wayland
On Linux Wayland sessions, all break windows can open on one monitor (see [Known issues](#known-issues)). If you want Stretchly to always use the X11 backend (XWayland) instead, set `forceX11OnWayland` to `true`. Stretchly will then restart itself with `--ozone-platform=x11` on start, however it was launched (autostart, app menu or terminal), so you don't need to edit launcher files.

This has no effect in the Flatpak build, which already uses X11. A `--ozone-platform` switch on the command line is never overridden: if you start Stretchly with one, it won't restart, even with `forceX11OnWayland` set to `true`. If Stretchly starts on Wayland while this is off, it writes a note to the log about features that may not work there.

The X11 backend does not fully fix global keyboard shortcuts. On GNOME, for example, they register but only work while an X11 window has focus.

### Set automatic start from congfig file
If you want autostart to work based on the value from config file, set `openAtLogin`.

This might be useful for corporate installations.

## Support Stretchly

*Stretchly* is free but you can support it by contributing code, translations or money.

### [Sponsoring on Github](https://github.com/sponsors/hovancik) [![Become a Sponsor!](https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=GitHub&color=success)](https://github.com/sponsors/hovancik)

GitHub Sponsors **does not charge any fees** for sponsorships from user accounts, so 100% of these sponsorships go to the sponsored developer or organization. [Github Sponsors Matching Fund](https://docs.github.com/en/free-pro-team@latest/github/supporting-the-open-source-community-with-github-sponsors/about-github-sponsors#about-the-github-sponsors-matching-fund) will also **match every donation**.

### [Sponsoring on Patreon](https://www.patreon.com/hovancik) [![Become a Patron!](https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=Patreon&color=success)](https://www.patreon.com/hovancik)

Patreon [has fees](https://support.patreon.com/hc/en-us/articles/360027674431-Creator-fees-breakdown) plus it uses PayPal, which has its fees as well.

*Patreon supporters can chat on Discord.*

### Donating with Crypto currencies

#### Bitcoin
<img src="bitcoin.png" height="80"/> `3EyJNtJPuQjfqP5czN88kPySwxVjv7h42y`

#### Ethereum

<img src="ethereum.png" height="80"/> `0x377f05E76e96EC4C19fF225e767FeD77b1750294`

#### Zcash

<img src="zcash.png" height="80"/> `t1XyjwJtViEqATUnPKG6mdUwN4TkoCfxzcM`

Let me know if you would like to use some other currency.

### [Donating with PayPal](https://paypal.me/JanHovancik) [![Donate with PayPal](https://img.shields.io/static/v1?label=Donate&message=%E2%9D%A4&logo=Paypal&color=success)](https://paypal.me/JanHovancik)
PayPal has fees.

### [Contributing code](#development)

You can contribute code or translations to help improve *Stretchly*.

## Getting help

For setup and usage, see the [tutorial](https://hovancik.net/stretchly/about), [Preferences](#preferences), and [Configuration file](#configuration-file).

Check [Known issues](#known-issues) and [existing issues](https://github.com/hovancik/stretchly/issues?q=is%3Aissue) before opening a [bug report](https://github.com/hovancik/stretchly/issues/new?template=bug_report.yml) or [feature request](https://github.com/hovancik/stretchly/issues/new?template=feature_request.yml). Please complete the relevant template.

For development discussions and contributions, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Development
Feel free to join in the [development](https://github.com/hovancik/stretchly/blob/master/CONTRIBUTING.md) of this app via Issues and Pull Requests.

**Before implementing a feature, please open an Issue first, so we can be sure that no one else is working on it and that the changes will be accepted. It is important do discuss changes before implementing them (Why should we add it? How should it work? How should it look? Where will it be? ...).**

### Pre-requisites
- [Node.js](https://nodejs.org/) (please use version specified in `package.json`)
  - Linux/MacOS - you might want to use [Node Version Manager](https://github.com/nvm-sh/nvm) to install specific version
  - Windows - [download Node.js for Windows](https://nodejs.org/en/download/) using the version specified in `package.json`. Run the Node.js installer and select “Install Additional Tools for Node.js”.
- [git](https://git-scm.com/)
- [Github account](https://github.com/), if you'd like to upstream your changes

Now you can clone the repo with `git clone https://github.com/hovancik/stretchly.git`. Change to the new created directory and run `npm i` to install node packages needed. If your system is running Python 3.12 and newer, you also need to install `setuptools`, for example with `pip install setuptools`, as `distutils` have been [deprecated](https://docs.python.org/3/library/distutils.html).

Alternatively, open the repo in the included [Dev Container](https://containers.dev/) (`.devcontainer`). It is a minimal, hardened environment (non-root user, all Linux capabilities dropped, no forwarded ports) for editing code and running tests, which makes it a good fit for LLM coding agents. It is not meant for running the Stretchly GUI.

Read on.

### Debugging

You can use Stretchly's built-in debug shortcut by pressing `Ctrl/Cmd + D` in the About section to show information such as:
  - Location of the Preferences and Log file (Clicking on file location will open it),
  - Debug information for break planner

You can copy debug information to the clipboard.

If you start *Stretchly* in development mode with the `npm run dev` command, it makes it possible to debug the application in your browser on `http://localhost:9222`.

### Logging

*Stretchly* uses `[log](https://github.com/megahertz/electron-log)` package for some extra logging.
Format as following:
- `System: my message` for messages regarding Operating System, ie: `System: resume or unlock`
- `Stretchly: my message` for messages regarding *Stretchly*

### Translations

You can help to translate Stretchly on [Weblate](https://hosted.weblate.org/engage/stretchly). Consider joining with your Github account to be correctly credited.
[![Translation status](https://hosted.weblate.org/widget/stretchly/stretchly/horizontal-auto.svg)](https://hosted.weblate.org/engage/stretchly/)


## Known issues
- On some Wayland setups, global shortcuts can appear configured but fail to work. See [electron/electron#42573](https://github.com/electron/electron/issues/42573). Use the *Stretchly* icon in the tray or menu bar and the break controls, or quit Stretchly and restart with `stretchly --ozone-platform=x11`.
- Autostart is disabled in the Microsoft Store version of Stretchly. To use autostart, follow the [Windows setup instructions](#windows) to install Stretchly from GitHub Releases, or create a shortcut to Stretchly from `shell:AppsFolder` (Win+R) and move it to the `shell:startup` folder (Win+R).
- The Snap build may fail to start on native Wayland. Start it with the X11 backend (`stretchly --ozone-platform=x11`) as a workaround. See [#1693](https://github.com/hovancik/stretchly/issues/1693).
- Wayland multi-display window placement issue puts all break windows on one monitor; start with X11 backend (`stretchly --ozone-platform=x11`) if needed, or set [`forceX11OnWayland`](#use-x11-backend-on-wayland) to make Stretchly do it automatically. See [electron/electron#48749](https://github.com/electron/electron/issues/48749).

### MacOS
- On macOS 27 and later, Do Not Disturb detection reads active Focus assertions from `~/Library/DoNotDisturb/DB/Assertions.json`. Any active Focus mode pauses breaks when "Show breaks even in Do Not Disturb mode" is unchecked. If the log reports a permission error, allow Stretchly in System Settings > Privacy & Security > Full Disk Access, then quit and reopen it. Read failures are logged and preserve the last detected state (initially off); detection retries at the configured interval. When running from source, permission may instead be needed for the terminal or Electron used to launch Stretchly.
- users experiencing their Dock hiding after a break, requiring command + tab or a mouse click to get focus back, check System Preferences > Users & Groups > {User} > Login Items. If Hide is checked for Stretchly, uncheck it, it should solve the issue.

### Windows
- users who upgraded to Windows 10 from previous Windows versions might be in "Do Not Disturb mode" all the time so they need to check "Show breaks even in Do Not Disturb mode"
- users with Chromium-based browser (Chrome, Edge, etc...) [might need to set some flags](https://github.com/hovancik/stretchly/issues/783#issuecomment-762819646) when browser is non-responsive after break

## Contributors

- Jan Hovancik, @hovancik, [hovancik.net](https://hovancik.net)
- Martina Mocinecova, (pre-1.0 *Stretchly* logo), color schemes
- Jason Barry, @JCBarry, [jcbarry.com](http://jcbarry.com)
- Alex Alekseyenko, @alexalekseyenko
- Sean Manton, @sxmanton
- Yuriy Gromchenko, @gromchen
- Mael, @laem
- Marian Dolinský, @bramborman
- midpoint, @midpoint
- stothew, @stothew
- Zhivko Kabaivanov, @unholyHub
- sergiopjf, @sergiopjf
- William Chang, @wilicw
- Purva, @purva98
- Riddhi, @riddhi99
- Fahim Dalvi, @fdalvi, [fdalvi.github.io](https://fdalvi.github.io)
- Nic Desjardins, @nicdesjardins
- Vladislav Kuznecov, @fizvlad
- Oleg V., @neooleg
- Manuel Jesús Aguilera Castro, @manueljaguilera
- Ciprian Rusen, [www.digitalcitizen.life](https://www.digitalcitizen.life)
- Carlo Gandolfi, @cgand
- Kavya Jain, @kavya-jain
- Denys Otrishko, @lundibundi
- p-bo, @p-bo
- Alina Leuca, @alinaleuca
- Sabine van der Eijk, @Sabin_E
- JavaScript Joe, [@jsjoeio](https://github.com/jsjoeio)
- Ismail Demirbilek, [@dbtek](https://github.com/dbtek)
- Giacomo Rossetto, [@jackymancs4](https://github.com/jackymancs4)
- Hum4n01d, [@hum4n01d](https://github.com/hum4n01d)
- Ary Borenszweig, [@asterite](https://github.com/asterite)
- Jonatan Nyberg, @jony0008
- Gowee [@Gowee](https://github.com/Gowee)
- William Lin, [@FanciestW](https://github.com/FanciestW)
- Hisman Yosika, [@dnjstlr555](https://github.com/dnjstlr555)
- Mehmet Fatih Yıldız, [@mfyz](https://github.com/mfyz)
- Sunny Dhoke, [@sunn-e](https://github.com/sunn-e)
- Przemysław Rząd, [@rzadp](https://github.com/rzadp)
- Artūras Stifanovičius, [@troyanas](https://github.com/troyanas)
- pan93412, [@pan93412](https://github.com/pan93412)
- robot-5, [robot-5](https://github.com/robot-5)
- mfyz, [mfyz](https://github.com/mfyz)
- ValarMarkhulis [ValarMarkhulis](https://github.com/ValarMarkhulis)
- Lucas Costi, [@lucascosti](https://github.com/lucascosti)
- Luke Arms, [lkrms](https://github.com/lkrms)
- Chris Heyer, [@cheyer](https://github.com/cheyer)
- Sheri Richardson, [@sheriallis](https://github.com/sheriallis/)
- Florine W. Dekker, [@FWDekker](https://github.com/FWDekker)
- Balazs Nasz, [@balazsnasz](https://github.com/balazsnasz)
- Daniel Bankmann, [@dbankmann](https://github.com/dbankmann)
- Aziks, [@Aziks0](https://github.com/Aziks0)
- mwoz123, [@mwoz123](https://github.com/mwoz123)
- pramit-marattha, [@pramit-marattha](https://github.com/pramit-marattha)
- Benedikt Allendorf, [@BenediktAllendorf](https://github.com/BenediktAllendorf)
- Haechan Song, [@hcsong213](https://github.com/hcsong213)
- Will, [@qubist](https://github.com/qubist)
- Abhilash Mandaliya, [@abhilashmandaliya](https://github.com/abhilashmandaliya)
- Masi, [@The-Coding-Classroom](https://github.com/The-Coding-Classroom)
- Saksham Sharma, [@ssaksham](https://github.com/ssaksham)
- Jared Wood, [@jwood13](https://github.com/jwood13)
- Febin Jose, [@JoeNibe](https://github.com/JoeNibe)
- João Barreiros, [@unstablectrl](https://github.com/unstablectrl)
- Vova Babii, [@JARVIS-VOVA](https://github.com/JARVIS-VOVA)
- Ben Hammond, [@benhamondmusic](https://github.com/benhammondmusic)
- Jordan Williams, [@jwillikers](https://github.com/jwillikers)
- Nai You-Ran, [@skyran1278](https://github.com/skyran1278)
- Lorenzo García Rivera, @lorenzogrv, [lorenzogrv.tech](https://lorenzogrv.tech)
- Aleh, [@alehpa](https://github.com/alehpa)
- Philip Wintersteiner, [@Wikiwix](https://github.com/wikiwix)
- Steven Cai, [@stevencaiOR](https://github.com/stevencaiOR)
- Zhekai Jiang, [@zhekai-jiang](https://github.com/zhekai-jiang)
- Bence Kovács, [@githappens](https://github.com/githappens)
- Simon R. Lincoln, [@simonl65](https://github.com/simonl65)
- Florian Josef Altendorfer, [@florianaltendorfer](https://github.com/florianaltendorfer)
- Ayush-kukrety, [@Ayush-kukrety](https://github.com/Ayush-kukrety)
- lzh-xdu, [@lzh-xdu](https://github.com/lzh-xdu)
- Ammad Tehseen Khan, [@MAmmaadTehseen](https://github.com/MAmmaadTehseen)
- Kim Fung, [@kim-fung](https://github.com/kim-fung)

Also see Github's list of [contributors](https://github.com/hovancik/stretchly/graphs/contributors).

1.0 Icon and UI design by Colin Shanley ([www.colinshanley.com](http://www.colinshanley.com/)).

## Humans and Tools
 - https://github.com/HatScripts/circle-flags
 - https://www.icoconverter.com/ to generate .ico
 - http://www.img2icnsapp.com/ to create .icns
 - https://developer.microsoft.com/en-us/microsoft-edge/tools/vms/
 - http://web.stanford.edu/dept/EHS/prod/general/ergo/microbreaks.html
 - https://www.spineuniverse.com/wellness/ergonomics/workstation-ergonomics-take-break
 - http://www.lifehack.org/articles/productivity/21-counter-intuitive-break-ideas-to-boost-your-productivity-at-work.html
 - http://www.huffingtonpost.com/2012/07/24/sitting-at-work-why-its-dangerous-alternatives_n_1695618.html
 - http://www.unm.edu/~lkravitz/Article%20folder/sittingUNM.html
 - https://www.ninds.nih.gov/News-Events/News-and-Press-Releases/Press-Releases/Want-learn-new-skill-Take-some-short-breaks
 - https://www.painscience.com/articles/chair-trouble.php
 - https://www.painscience.com/articles/microbreaking.php
 - https://github.com/CognirelTech/Quillpad-Server
 - https://www.webmd.com/fitness-exercise/a-z/seven-minute-workout
 - https://www.poetryfoundation.org/poems/57243/how-to-be-perfect
 - https://justworks.com/blog/improve-mental-health-work-midday-break-ideas
 - https://www.nutritiousmovement.com/dynamic-at-home-work-and-school-spaces/
 - https://www.onhealth.com/content/1/eye_exercises_and_stretches
 - https://www.webmd.com/pain-management/exercises-carpal-tunnel-syndrome

#### Sounds credits
Sounds used in this application are listed [here](http://freesound.org/people/hovancik/bookmarks/category/58865/).
- `crystal glass` by [mlteenie](http://freesound.org/people/mlteenie/), available under the [Attribution License](http://creativecommons.org/licenses/by/3.0/).
- `wind chime` by [GnoteSoundz](http://freesound.org/people/GnoteSoundz/), available under the [Creative Commons 0 License](http://creativecommons.org/publicdomain/zero/1.0/).
- `tic toc` by [magundah14](http://freesound.org/people/magundah14/), available under the [Creative Commons 0 License](http://creativecommons.org/publicdomain/zero/1.0/).
- `silence` by [parcodeisuoni](http://freesound.org/people/parcodeisuoni/), available under the [Attribution License](http://creativecommons.org/licenses/by/3.0/).
- `reverie` by Seemant Chandra (instagram: piyush.x_x)

#### Fonts credits
This app uses [Noto Sans](https://fonts.google.com/specimen/Noto+Sans) fonts licensed under the [Apache License, Version 2.0](http://www.apache.org/licenses/LICENSE-2.0).

## License
See [LICENSE](https://github.com/hovancik/stretchly/blob/master/LICENSE) file.
