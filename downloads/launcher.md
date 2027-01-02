---
title: "open.mp Launcher | open.mp"
description: "Download open.mp launcher releases"
canonical: https://open.mp/downloads/launcher
language: en
---

# open.mp Launcher

Play GTA San Andreas multiplayer in open.mp and SA-MP servers.

## v1.8.0LATEST

Released 26 December 2026

[Download Launcher Installer (.exe)(4.0 MB)](https://github.com/openmultiplayer/launcher/releases/download/v1.8.0/omp-launcher-setup.exe)[Download Portable Launcher (.exe)(8.9 MB)](https://github.com/openmultiplayer/launcher/releases/download/v1.8.0/omp-launcher.exe)[GitHub](https://github.com/openmultiplayer/launcher/releases/tag/v1.8.0 "View release on GitHub")

### Highlights

-   New SA-MP Legacy theme in light and dark modes, plus a refreshed default layout
-   Improved Wine support, including the in-game server browser
-   More reliable SA-MP version selection and game launching
-   New server filtering options and expanded translations

View full changelog

## What's Changed

### Appearance and server browser

-   Added a selectable **SA-MP Legacy** theme with light and dark modes.
-   Added a classic server browser with menus, sortable and resizable columns, adjustable panels, and server details.
-   Refreshed the default layout, including the server list, join prompt, settings, and dialogs.
-   Added a filter for servers that are not full and an option to clear active filters.

### Theme previews

**Default theme**

![Default theme in dark mode](https://raw.githubusercontent.com/openmultiplayer/launcher/v1.8.0/public/themes/default-dark.webp) ![Default theme in light mode](https://raw.githubusercontent.com/openmultiplayer/launcher/v1.8.0/public/themes/default-light.webp)

**SA-MP Legacy theme**

![SA-MP Legacy theme in dark mode](https://raw.githubusercontent.com/openmultiplayer/launcher/v1.8.0/public/themes/samp-legacy-dark.webp) ![SA-MP Legacy theme in light mode](https://raw.githubusercontent.com/openmultiplayer/launcher/v1.8.0/public/themes/samp-legacy-light.webp)

### Wine support

-   Improved server queries, WebView2 rendering, window sizing, and cursor behavior under Wine.
-   Enabled the in-game server browser under Wine. The launcher automatically downloads and verifies its required helper file.
-   Added clearer guidance when the WebView2 Runtime is missing.

### Joining and other fixes

-   Fixed automatic SA-MP version selection when joining different servers without changing the global default.
-   Prevented repeated clicks from starting multiple game launches.
-   Added a warning before exporting favorites that contain saved server passwords.
-   Filled in missing translations across supported languages.

### Release builds

-   Added a workflow for signing the Windows launcher executable and installer.

**Full Changelog**: [https://github.com/openmultiplayer/launcher/compare/v1.7.0...v1.8.0](https://github.com/openmultiplayer/launcher/compare/v1.7.0...v1.8.0)

## Older releases

v1.7.014 October 2026

[Download Launcher Installer (.exe)(3.8 MB)](https://github.com/openmultiplayer/launcher/releases/download/v1.7.0/omp-launcher-setup.exe)[Download Portable Launcher (.exe)(8.7 MB)](https://github.com/openmultiplayer/launcher/releases/download/v1.7.0/omp-launcher.exe)[GitHub](https://github.com/openmultiplayer/launcher/releases/tag/v1.7.0 "View release on GitHub")

## What's Changed

### In-Game & Client Features

-   Made the in-game launcher overlay smoother and more reliable, including when its window is recreated.
-   Improved compatibility with ENB and other graphics modifications.
-   Fixed splash-screen images displaying incorrectly on some setups.
-   Fixed some custom textures failing to load when their names are long.
-   Improved connections from the in-game launcher when nicknames or passwords contain special characters.
-   Improved stability when joining or reconnecting to servers, receiving incomplete server responses, and closing the game.
-   Reduced some unnecessary work during gameplay and overlay rendering.

### Launcher Improvements

-   Added a **Models cache folder** setting in Advanced settings, with a folder picker and a default SA-MP cache path on Windows.
-   Added a history of up to five recently used nicknames, selectable from the main window and server join prompt.
-   Added the `--no-omp` command-line option to launch without injecting the open.mp client.
-   Added Armenian, Korean, and Bulgarian translations. Expanded or corrected Spanish, Lithuanian, Georgian, Italian, and Serbian translations.
-   Fixed edited per-server nicknames being reset in the join prompt, and preserved them when changing SA-MP versions.
-   Fixed connecting to password-protected servers from the server context menu.
-   Encoded nicknames and passwords in in-game connect messages so special characters are handled correctly.
-   Fixed CLI connections to hyphenated hostnames by resolving them to IPv4 addresses before launch.
-   Fixed the SA-MP ping query payload and guarded against replies too short to parse.
-   Restored the main window’s size after the loading screen, including after a reload.
-   Skipped update checks in the in-game launcher and improved fallback selection of download and plugin information.
-   Started the game IPC listener only when needed, improved client connection cleanup, and sent overlay window IDs to the game client.
-   Improved game executable launching by validating its path, setting the game directory, and disconnecting its standard input and output.
-   Improved logging: try a file beside the executable, then local app data, then standard error.
-   Kept server context menu colors in sync with theme changes, removed focus outlines in the server list, and aligned Advanced settings buttons with General settings styling.
-   Changed the installer to download the WebView2 bootstrapper.
-   Fixed the external server dialog.

## New Contributors

-   @khe4oyan made their first contribution in [https://github.com/openmultiplayer/launcher/pull/369](https://github.com/openmultiplayer/launcher/pull/369)
-   @sampmoder made their first contribution in [https://github.com/openmultiplayer/launcher/pull/375](https://github.com/openmultiplayer/launcher/pull/375)
-   @edgyaf made their first contribution in [https://github.com/openmultiplayer/launcher/pull/410](https://github.com/openmultiplayer/launcher/pull/410)
-   @ricardoofnl made their first contribution in [https://github.com/openmultiplayer/launcher/pull/416](https://github.com/openmultiplayer/launcher/pull/416)
-   @LopezDev7 made their first contribution in [https://github.com/openmultiplayer/launcher/pull/427](https://github.com/openmultiplayer/launcher/pull/427)
-   @PANZEHIR54 made their first contribution in [https://github.com/openmultiplayer/launcher/pull/390](https://github.com/openmultiplayer/launcher/pull/390)
-   @JOsee321 made their first contribution in [https://github.com/openmultiplayer/launcher/pull/428](https://github.com/openmultiplayer/launcher/pull/428)

**Full Changelog**: [https://github.com/openmultiplayer/launcher/compare/v1.6.1...v1.7.0](https://github.com/openmultiplayer/launcher/compare/v1.6.1...v1.7.0)

v1.6.117 December 2025

[Download Launcher (.exe)(5.1 MB)](https://github.com/openmultiplayer/launcher/releases/download/v1.6.1/omp-launcher-setup.exe)[GitHub](https://github.com/openmultiplayer/launcher/releases/tag/v1.6.1 "View release on GitHub")

## What's Changed

### In-Game & Client Features

-   Added an **in-game server browser** (press **F9**), allowing you to browse the server list and switch or rejoin servers **without leaving the game**.
-   Added **custom splash screens**.
-   Added **open.mp settings** directly to the in-game pause menu.
-   Added options in open.mp settings to **toggle Discord status** (and other status indicators).
-   Improved Discord status handling and fixed incorrect IP reporting.
-   Fixed multiple issues related to **reconnection logic and the open.mp protocol**.
-   Fixed several **SA-MP crash scenarios**, improving overall stability.

### Launcher Improvements

-   **Massively improved stability and performance** across the entire launcher.
-   Major **codebase refactor** on both the Rust and TypeScript sides for long-term maintainability.
-   Significantly improved the **server query mechanism** for better efficiency and spam prevention.
-   Added **drag & drop reordering** for favorite servers.
-   Improved **Windows 7 compatibility**.
-   Installer now ships with the **WebView2 installer bundled**, simplifying setup.
-   Removed Discord status settings from the Advanced tab.
-   Added support for **custom game executable names** in the Advanced settings.
-   Added the ability to **import and export favorite server lists**.
-   Automatically selects the **appropriate client version** if SA-MP is not already installed.
-   Added **per-server client version selection**.
-   Added extensive and meaningful **log messages** to improve diagnostics and support.
-   Added a **join prompt** for password-protected servers when using quick connect.
-   Added **API timeouts** for most APIs to improve responsiveness and reliability.

### Bug Fixes & UX Improvements

-   Fixed issues with file copying when files are missing (notably font files).
-   Fixed server data being cached even after relaunching the application.
-   Fixed theme switching glitches.
-   Fixed per-server nickname input glitches.
-   Fixed inverted sorting arrows.
-   Fixed search input not including gamemode text.
-   Improved server hostname resolution.
-   Improved permission handling and user-facing messages.
-   Fixed web URL validation issues.
-   Fixed settings tab titles not updating after language changes.
-   Added rate-limiting for server query requests to prevent spam.
-   Updated and expanded localization files across multiple languages.

### Documentation & Community

-   Main website: [https://open.mp/](https://open.mp/)
-   Documentation: [https://open.mp/docs](https://open.mp/docs)
-   Join the community on Discord: [https://discord.gg/samp](https://discord.gg/samp)
-   Support development via OpenCollective: [https://opencollective.com/openmultiplayer](https://opencollective.com/openmultiplayer)

## Change log by merged pull requests

-   Update Italian translation by @ReshiramZekrom1 in [https://github.com/openmultiplayer/launcher/pull/286](https://github.com/openmultiplayer/launcher/pull/286)
-   Edited sr.ts by @Trysha-rbrn in [https://github.com/openmultiplayer/launcher/pull/287](https://github.com/openmultiplayer/launcher/pull/287)
-   Add translations for Indonesian by @flxzor in [https://github.com/openmultiplayer/launcher/pull/294](https://github.com/openmultiplayer/launcher/pull/294)
-   Polish translation update by @Slideinn in [https://github.com/openmultiplayer/launcher/pull/293](https://github.com/openmultiplayer/launcher/pull/293)
-   Turkish translation update by @ulasbayraktar in [https://github.com/openmultiplayer/launcher/pull/295](https://github.com/openmultiplayer/launcher/pull/295)
-   Georgian translation update by @Lasho4 in [https://github.com/openmultiplayer/launcher/pull/288](https://github.com/openmultiplayer/launcher/pull/288)
-   Update Lithuanian translation by @tnz1992 in [https://github.com/openmultiplayer/launcher/pull/216](https://github.com/openmultiplayer/launcher/pull/216)
-   Fix Discord Update status Binding by @brunorrr in [https://github.com/openmultiplayer/launcher/pull/300](https://github.com/openmultiplayer/launcher/pull/300)
-   This fixes the sort arrow direction, it was inverted by @Bios-Marcel in [https://github.com/openmultiplayer/launcher/pull/301](https://github.com/openmultiplayer/launcher/pull/301)
-   Fixes #233 by @Bios-Marcel in [https://github.com/openmultiplayer/launcher/pull/302](https://github.com/openmultiplayer/launcher/pull/302)
-   The appearances tab in settings now has a radiobutton by @Bios-Marcel in [https://github.com/openmultiplayer/launcher/pull/303](https://github.com/openmultiplayer/launcher/pull/303)
-   update Vietnamese locale by @aujiz11 in [https://github.com/openmultiplayer/launcher/pull/305](https://github.com/openmultiplayer/launcher/pull/305)
-   add Finnish (Suomi) language support by @weltschmerzie in [https://github.com/openmultiplayer/launcher/pull/304](https://github.com/openmultiplayer/launcher/pull/304)
-   Implementation of import/export functionality for favourite servers list by @itsneufox in [https://github.com/openmultiplayer/launcher/pull/307](https://github.com/openmultiplayer/launcher/pull/307)
-   update Chinese translation by @dockfries in [https://github.com/openmultiplayer/launcher/pull/312](https://github.com/openmultiplayer/launcher/pull/312)
-   Update Italian Translation (Import/Export feature) by @ReshiramZekrom1 in [https://github.com/openmultiplayer/launcher/pull/315](https://github.com/openmultiplayer/launcher/pull/315)
-   feat: Added missing entries for french translation file by @MichaelAceAnderson in [https://github.com/openmultiplayer/launcher/pull/321](https://github.com/openmultiplayer/launcher/pull/321)
-   Ability to reorder servers in the favourites tab by dragging them around by @itsneufox in [https://github.com/openmultiplayer/launcher/pull/320](https://github.com/openmultiplayer/launcher/pull/320)
-   Update sr.ts by @Trysha-rbrn in [https://github.com/openmultiplayer/launcher/pull/323](https://github.com/openmultiplayer/launcher/pull/323)
-   Ditch PanResolver in favour of dnd-kit by @itsneufox in [https://github.com/openmultiplayer/launcher/pull/324](https://github.com/openmultiplayer/launcher/pull/324)
-   update georgian translation & advanced search for georgian servers by @Lasho4 in [https://github.com/openmultiplayer/launcher/pull/326](https://github.com/openmultiplayer/launcher/pull/326)
-   add dutch (nederlands) translations by @DignitySAMP in [https://github.com/openmultiplayer/launcher/pull/329](https://github.com/openmultiplayer/launcher/pull/329)
-   Update Hungarian translations with minor fixes and new strings by @Cappsyhun in [https://github.com/openmultiplayer/launcher/pull/331](https://github.com/openmultiplayer/launcher/pull/331)
-   Small update ru.ts with proposed corrections by @NexiusTailer in [https://github.com/openmultiplayer/launcher/pull/337](https://github.com/openmultiplayer/launcher/pull/337)
-   Update ru localization with latest additions by @NexiusTailer in [https://github.com/openmultiplayer/launcher/pull/338](https://github.com/openmultiplayer/launcher/pull/338)
-   add pt strings by @itsneufox in [https://github.com/openmultiplayer/launcher/pull/339](https://github.com/openmultiplayer/launcher/pull/339)

## New Contributors

-   @flxzor made their first contribution in [https://github.com/openmultiplayer/launcher/pull/294](https://github.com/openmultiplayer/launcher/pull/294)
-   @Slideinn made their first contribution in [https://github.com/openmultiplayer/launcher/pull/293](https://github.com/openmultiplayer/launcher/pull/293)
-   @brunorrr made their first contribution in [https://github.com/openmultiplayer/launcher/pull/300](https://github.com/openmultiplayer/launcher/pull/300)
-   @weltschmerzie made their first contribution in [https://github.com/openmultiplayer/launcher/pull/304](https://github.com/openmultiplayer/launcher/pull/304)
-   @dockfries made their first contribution in [https://github.com/openmultiplayer/launcher/pull/312](https://github.com/openmultiplayer/launcher/pull/312)
-   @MichaelAceAnderson made their first contribution in [https://github.com/openmultiplayer/launcher/pull/321](https://github.com/openmultiplayer/launcher/pull/321)
-   @DignitySAMP made their first contribution in [https://github.com/openmultiplayer/launcher/pull/329](https://github.com/openmultiplayer/launcher/pull/329)
-   @Cappsyhun made their first contribution in [https://github.com/openmultiplayer/launcher/pull/331](https://github.com/openmultiplayer/launcher/pull/331)

**Full Changelog**: [https://github.com/openmultiplayer/launcher/compare/v1.5.2...v1.6.1](https://github.com/openmultiplayer/launcher/compare/v1.5.2...v1.6.1)

v1.5.210 January 2025

[Download Launcher (.exe)(3.9 MB)](https://github.com/openmultiplayer/launcher/releases/download/v1.5.2/omp-launcher-setup.exe)[GitHub](https://github.com/openmultiplayer/launcher/releases/tag/v1.5.2 "View release on GitHub")

## What's Changed

### Launcher changes

-   Inject samp sooner if possible
-   Fix encoding for polish texts in server data
-   Fixed omp server check when version string is modified
-   Remove manual run as admin launch, just use a GIF file for those who can't understand
-   Move data storage back to `localStorage` to fix the problem with data resetting once in a while
-   Remove discord status implementation, let native mod handle it
-   Remove UPX usage
-   Better deep linking
-   Copy to clipboard to add server modal's textinput
-   Fix the problem with d3dx9\_25.dll missing
-   Proper shortcut names now

### Client mod changes

-   Add server to client encryption (open.mp servers only) to securely communicate with server and stay safe against malicious packets.
-   Re-implement client check types 69 and 5, for all samp versions (it means 0.3.7 R1 players have it as well).
-   Fix animation loading, no more animation preloading on server side, playing it works at first attempt now.
-   Fix RemoveBuildingForPlayer crash and remove the limit.
-   Fix smoking animation when smoke special action is used and player presses LMB.
-   Remove LV and LS stadiums map icons and useless checkpoints.
-   Fix vehicle horn playing for others when player is pressing H while having hydraulics component.
-   Increase screenshot limit from 1000 to 1,000,000.
-   Implement discord status natively and built into client mod.
-   1.0 EU support.
-   Fix mouse issues when the game is running on newer Windows versions.
-   Remove DirectPlay dependency.
-   A small heap corruption fix.
-   Fix crash issues happening at 0x0040FB80 and 0x006F5636 (Disable loading of data/Paths/tracks2.dat and data\\Paths\\tracks4.dat).
-   Completely change the way this mod hooks into functions.
-   Fix compatibility issues with some CLEO4 scripts and CLEO5 & CLEO Redux.
-   Fix compatibility issues with various mods.
-   Properly fix animation issues with buffer overflow in names.

### Contributions by others

-   A tiny correction in RU localization by @NexiusTailer in [https://github.com/openmultiplayer/launcher/pull/195](https://github.com/openmultiplayer/launcher/pull/195)
-   Translation Update zh-TW.ts by @XiaoNiaoa in [https://github.com/openmultiplayer/launcher/pull/198](https://github.com/openmultiplayer/launcher/pull/198)
-   Update Arabic localization by @RouatbiH in [https://github.com/openmultiplayer/launcher/pull/192](https://github.com/openmultiplayer/launcher/pull/192)
-   Translation Update zh-CN.ts by @XiaoNiaoa in [https://github.com/openmultiplayer/launcher/pull/197](https://github.com/openmultiplayer/launcher/pull/197)
-   Implement Serbian Translation by @Trysha-rbrn in [https://github.com/openmultiplayer/launcher/pull/213](https://github.com/openmultiplayer/launcher/pull/213)
-   Update Italian translation by @ReshiramZekrom1 in [https://github.com/openmultiplayer/launcher/pull/214](https://github.com/openmultiplayer/launcher/pull/214)
-   update Vietnamese translation by @aujiz11 in [https://github.com/openmultiplayer/launcher/pull/217](https://github.com/openmultiplayer/launcher/pull/217)
-   Added Georgian language by @Lasho4 in [https://github.com/openmultiplayer/launcher/pull/236](https://github.com/openmultiplayer/launcher/pull/236)
-   Update Portuguese (Brazil) Translation File Format and Keys by @itsneufox in [https://github.com/openmultiplayer/launcher/pull/234](https://github.com/openmultiplayer/launcher/pull/234)
-   update polish translation by @mpudliszewski in [https://github.com/openmultiplayer/launcher/pull/237](https://github.com/openmultiplayer/launcher/pull/237)
-   fix encoding for polish strings by @mpudliszewski in [https://github.com/openmultiplayer/launcher/pull/238](https://github.com/openmultiplayer/launcher/pull/238)
-   Check for `allowed_clients` rule instead of `allow_DL` to determine if server is open.mp by @xunder-matth in [https://github.com/openmultiplayer/launcher/pull/253](https://github.com/openmultiplayer/launcher/pull/253)
-   Fixed missing password option in cli by @znemoe in [https://github.com/openmultiplayer/launcher/pull/267](https://github.com/openmultiplayer/launcher/pull/267)
-   Add settings\_advanced\_discord\_status\_requires\_restart key to PT translation by @itsneufox in [https://github.com/openmultiplayer/launcher/pull/272](https://github.com/openmultiplayer/launcher/pull/272)

## New Contributors

-   @XiaoNiaoa made their first contribution in [https://github.com/openmultiplayer/launcher/pull/198](https://github.com/openmultiplayer/launcher/pull/198)
-   @Trysha-rbrn made their first contribution in [https://github.com/openmultiplayer/launcher/pull/213](https://github.com/openmultiplayer/launcher/pull/213)
-   @Lasho4 made their first contribution in [https://github.com/openmultiplayer/launcher/pull/236](https://github.com/openmultiplayer/launcher/pull/236)
-   @itsneufox made their first contribution in [https://github.com/openmultiplayer/launcher/pull/234](https://github.com/openmultiplayer/launcher/pull/234)
-   @mpudliszewski made their first contribution in [https://github.com/openmultiplayer/launcher/pull/237](https://github.com/openmultiplayer/launcher/pull/237)
-   @xunder-matth made their first contribution in [https://github.com/openmultiplayer/launcher/pull/253](https://github.com/openmultiplayer/launcher/pull/253)
-   @znemoe made their first contribution in [https://github.com/openmultiplayer/launcher/pull/267](https://github.com/openmultiplayer/launcher/pull/267)

**Full Changelog**: [https://github.com/openmultiplayer/launcher/compare/v1.4.0...v1.5.2](https://github.com/openmultiplayer/launcher/compare/v1.4.0...v1.5.2)

v1.4.018 August 2024

[Download Launcher (.exe)(3.1 MB)](https://github.com/openmultiplayer/launcher/releases/download/v1.4.0/omp-launcher-setup.exe)[GitHub](https://github.com/openmultiplayer/launcher/releases/tag/v1.4.0 "View release on GitHub")

## What's Changed

-   More locales added/fixed.
-   A lot of performance fixes
-   CLI support with arguments, use `--help` for more info
-   Server profile in join prompt by showing logo and banner
-   Discord status now uses server logos
-   Potentially fixed samp.dll injection for everyone
-   open.mp client (first variation) has been added
-   Better samp version selection
-   Add deep linking and URI scheme `omp://ip:port` and take over `samp://`
-   Handle URI scheme
-   Add discord status buttons to download launcher and play with your friends
-   Fully move to x86 (32bits) so we don't have to distribute multiple releases for different people
-   No more using UPX for less false-positive malware detection
-   Fix password issue when a server was previously locked and a password is stored

## New Contributors

-   @Ykpauneu made their first contribution in [https://github.com/openmultiplayer/launcher/pull/94](https://github.com/openmultiplayer/launcher/pull/94)
-   @midosvt made their first contribution in [https://github.com/openmultiplayer/launcher/pull/97](https://github.com/openmultiplayer/launcher/pull/97)
-   @coool9 made their first contribution in [https://github.com/openmultiplayer/launcher/pull/111](https://github.com/openmultiplayer/launcher/pull/111)
-   @tnz1992 made their first contribution in [https://github.com/openmultiplayer/launcher/pull/114](https://github.com/openmultiplayer/launcher/pull/114)
-   @aujiz11 made their first contribution in [https://github.com/openmultiplayer/launcher/pull/115](https://github.com/openmultiplayer/launcher/pull/115)
-   @lahaine42 made their first contribution in [https://github.com/openmultiplayer/launcher/pull/117](https://github.com/openmultiplayer/launcher/pull/117)
-   @karthigenius made their first contribution in [https://github.com/openmultiplayer/launcher/pull/159](https://github.com/openmultiplayer/launcher/pull/159)
-   @ulasbayraktar made their first contribution in [https://github.com/openmultiplayer/launcher/pull/133](https://github.com/openmultiplayer/launcher/pull/133)
-   @Tornamic made their first contribution in [https://github.com/openmultiplayer/launcher/pull/176](https://github.com/openmultiplayer/launcher/pull/176)

**Full Changelog**: [https://github.com/openmultiplayer/launcher/compare/v1.0.0...v1.4.0](https://github.com/openmultiplayer/launcher/compare/v1.0.0...v1.4.0)

v1.0.029 January 2024

[Download Launcher (.exe)(3.9 MB)](https://github.com/openmultiplayer/launcher/releases/download/v1.0.0/omp-launcher-setup.exe)[GitHub](https://github.com/openmultiplayer/launcher/releases/tag/v1.0.0 "View release on GitHub")

## Installation

Just run `omp-launcher.exe`

### Note:

For users using old Windows 10, Windows 8(.1), or Windows 7, if you do not have WebView2 installed (comes preinstalled in newer Windows 10 and 11 setups, and comes with Microsoft Edge), You must install this launcher using setup file in releases section.

## What's Changed

A new version of launcher is out, **v1.0.0**, and in this version, the entire UI is reworked (Special thanks to @continue2048 for his participations and helps). There are numerous changes to improve performance and resource usage to bring the best experience while using this launcher to browse servers and join your favorite one. Here are list of new changes in latest version of open.mp launcher:

-   **New design**
-   **SA-MP Installation:** No need to download SA-MP separately anymore, you can choose from versions list or keep using the one installed in your game's directory!
-   **Banners and Discord links:** Show open.mp server banners and discord invite link if available
-   Ability to toggle Discord status in settings
-   Performance and resource usage improvements
-   Tens of new languages

**Full Changelog**: [https://github.com/openmultiplayer/launcher/compare/v0.0.1...v1.0.0](https://github.com/openmultiplayer/launcher/compare/v0.0.1...v1.0.0)

Special thanks to @continue98 for his contributions for UI design mockups

v0.0.110 November 2023

[Download Launcher (.exe)(3.6 MB)](https://github.com/openmultiplayer/launcher/releases/download/v0.0.1/omp-launcher_0.0.1_x64-setup.exe)[GitHub](https://github.com/openmultiplayer/launcher/releases/tag/v0.0.1 "View release on GitHub")

## First release of open.mp launcher

Please note you still need samp installed to play, you can install samp from [https://sa-mp.mp/downloads/](https://sa-mp.mp/downloads/) and then open open.mp launcher to enjoy a live, reliable, and populated server list to find any server you want to play on!

Many more features will be available in future and directly built into the launcher in future versions

## Installation

You can choose whether you want the portable versions or install it normally like any other application, in your desired path. For portable version, you can just download **omp-launcher.exe**, the other two are installers, you choose whatever you want.

Every release is open source. Build from source, or download directly from GitHub. [Download from GitHub](https://github.com/openmultiplayer/launcher/releases)
