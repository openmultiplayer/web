---
title: "open.mp Server v1.6.7 and Launcher v1.7.0 | open.mp"
description: "New versions of both the open.mp server and the launcher are out. Server v1.6.7.3218 brings new NPC vehicle natives, a round of networking fixes and Conan 2 builds with macOS ARM support. Launcher v1.7.0 makes the in-game overlay smoother, adds nickname history and a models cache setting, and improves connection stability."
canonical: https://open.mp/blog/server-v1-6-7-launcher-v1-7-0
language: en
---

[← Back to blog](https://open.mp/blog)

# open.mp Server v1.6.7 and Launcher v1.7.0

October 14, 20263 min read

-   itsneufox

New versions of both the open.mp server and the launcher are out. Server **v1.6.7.3218** brings new NPC vehicle natives, a round of networking fixes and Conan 2 builds with macOS ARM support. Launcher **v1.7.0** makes the in-game overlay smoother, adds nickname history and a models cache setting, and improves connection stability.

Get them from the [server](https://open.mp/downloads/server) and [launcher](https://open.mp/downloads/launcher) download pages.

## Server v1.6.7.3218

### NPCs

-   New natives to move NPCs while they're in a vehicle: `NPC_SetVehiclePos`, `NPC_SetVehicleRot`, `NPC_GetVehiclePos` and `NPC_GetVehicleRot`.
-   NPC vehicles no longer look flat or teleport when driving on slopes, and their movement is synchronized better.
-   Fixed NPCs looking like they're on foot in boats after `NPC_PutInVehicle`, and dead NPCs appearing to stand when streamed in. `NPC_Respawn` now clears the death state.
-   Fixed infinite ammo when `NPC_SetAmmo` was never called, the value `NPC_GetSkin` returns, and the angle from `NPC_SetAngleToPos`.

**Behaviour change**

`NPC_SetPos` now takes an NPC out of its vehicle. To move an NPC that should stay seated, use `NPC_SetVehiclePos` instead.

### Networking and server operation

-   `reloadbans` works again: reloaded bans are enforced, and matching players who are connected are removed.
-   Fixed servers wrongly reporting they were full after kicks, and connections being rejected right after the server starts.
-   Fixed broadcast messages getting cut short when a plugin read them first, which affected things like weather changes, messages and game text.
-   Fixed Linux servers hanging or crashing on shutdown when running without a terminal, for example under `nohup`.
-   Environment variables in the server configuration now work for numeric and boolean settings too.
-   Vehicle paintjobs reset when vehicles respawn.
-   New `artwork.show_crc_logs` option to log TXD and DFF CRCs when you need them. It's off by default.

### Scripting

-   Fixed `%q` escaping in `format()`, a crash when reading a missing console variable as a string, and crashes from invalid `SetTimerEx` arguments.
-   Fixed spawning after leaving spectator mode, and `TogglePlayerSpectating` reliably turns spectating back on.
-   Components now reset after the main script unloads, so callbacks and timers can't refer to a script that's gone.
-   `AttachPlayerObjectToObject` respects its `syncRotation` argument again.
-   Object editing and attached-object editing are now checked separately.
-   Clearer messages when a script-loading console command is missing a filename, or a legacy plugin is missing.

### Building

-   Builds moved to Conan 2, with a new [build guide](https://github.com/openmultiplayer/open.mp/blob/master/BUILD.md) for Windows, Linux and macOS.
-   Added macOS ARM build support, and fixed compatibility with newer Microsoft toolchains.
-   Fixed the 32-bit Docker image missing libraries `omp-server` needs to start.

Every change is listed in the [full changelog](https://github.com/openmultiplayer/open.mp/compare/v1.5.8.3079...v1.6.7.3218).

## Launcher v1.7.0

-   The in-game launcher overlay is smoother and more reliable, and works better with ENB and other graphics mods.
-   The launcher remembers your last five nicknames. Pick one from the main window or the join prompt.
-   A new **Models cache folder** setting in Advanced settings.
-   Joining and reconnecting to servers is more stable, and nicknames or passwords with special characters connect correctly.
-   New `--no-omp` command-line option to launch without the open.mp client.
-   Armenian, Korean and Bulgarian translations, plus updates to Spanish, Lithuanian, Georgian, Italian and Serbian.

See the [full changelog](https://github.com/openmultiplayer/launcher/compare/v1.6.1...v1.7.0) for everything else.

## Thank you

These releases include work from 21 first-time contributors: 14 on the server and 7 on the launcher. Thanks to everyone who reported bugs, tested and sent pull requests.
