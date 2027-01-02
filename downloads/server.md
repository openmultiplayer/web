---
title: "open.mp Server | open.mp"
description: "Download open.mp server releases"
canonical: https://open.mp/downloads/server
language: en
---

# open.mp Server

Host your own GTA San Andreas multiplayer server.

## v1.7.1.3263LATEST

Released 2 January 2027

[Windows(54.0 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.7.1.3263/open.mp-win-x86.zip)[Linux(35.5 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.7.1.3263/open.mp-linux-x86.tar.gz)[Linux (DynSSL) \*(30.1 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.7.1.3263/open.mp-linux-x86-dynssl.tar.gz)[GitHub](https://github.com/openmultiplayer/open.mp/releases/tag/v1.7.1.3263 "View release on GitHub")

\* The DynSSL version requires libssl to be installed on your Linux distribution.

### Highlights

-   Fixes for NPC movement, vehicle health, and weapon skills
-   Restored Unicode support, more reliable server queries, and faster loading of shared model files
-   Faster compilation and stack-size estimation for large scripts with Pawn v3.10.12

View full changelog

## open.mp server — changes since v1.6.7.3218

### Server operation and networking

-   Restored the Unicode component and updated ICU to 74.2. [#1285](https://github.com/openmultiplayer/open.mp/pull/1285)
-   Fixed a crash that could occur when the server answered a query while updating the player list, server information, or rules. Long rule names and values are now truncated to 255 bytes in query responses. [#1311](https://github.com/openmultiplayer/open.mp/pull/1311)
-   Updated the built-in artwork web server to use cpp-httplib v0.66.0. It now accepts only IPv4 connections from allowed addresses, recognizes `.dff` and `.txd` extensions regardless of case, and logs an error if it cannot bind to the configured address or port. [#1296](https://github.com/openmultiplayer/open.mp/pull/1296)
-   Cached custom model checksums so models that share a DFF or TXD file no longer cause the server to read it repeatedly during loading. [#1305](https://github.com/openmultiplayer/open.mp/pull/1305)
-   Fixed vehicles respawning immediately after destruction if they had already been empty for longer than `game.vehicle_respawn_time`. [#1299](https://github.com/openmultiplayer/open.mp/pull/1299)

### Scripting and components

-   `GetPlayers`, `GetVehicles`, `GetActors`, and `NPC_GetAll` now return the number of IDs written, even when the output array is too small. [#1303](https://github.com/openmultiplayer/open.mp/pull/1303)
-   Players now see updated column headers the next time a menu is shown after `SetMenuColumnHeader`. Invalid menu columns are now rejected. [#1290](https://github.com/openmultiplayer/open.mp/pull/1290)
-   Random vehicle colours for textdraw previews are now chosen on the server. When a colour is set to `-1`, the getters return the colour players see. [#1286](https://github.com/openmultiplayer/open.mp/pull/1286)
-   Fixed the C API function `RaceCheckpoint_IsActive` checking the player's normal checkpoint instead of their race checkpoint. [#1319](https://github.com/openmultiplayer/open.mp/pull/1319)
-   Added bounds checks for game text styles, train carriage positions, weapon names looked up by ID, and NPC weapon skill IDs. [#1316](https://github.com/openmultiplayer/open.mp/pull/1316)
-   Fixed a crash when loading Pawn scripts on 64-bit servers. [#1315](https://github.com/openmultiplayer/open.mp/pull/1315)

### NPCs

-   **Behavior change:** `NPC_Create` now returns `INVALID_NPC_ID` (`-1`) on failure. Update scripts that check for `INVALID_PLAYER_ID` (`65535`). [#1303](https://github.com/openmultiplayer/open.mp/pull/1303)
-   Fixed `NPC_IsMovingToPlayer` returning true for any player when the NPC was following someone. `NPC_IsEnteringVehicle` now returns true while the NPC approaches the vehicle and until it takes its seat. [#1303](https://github.com/openmultiplayer/open.mp/pull/1303)
-   `NPC_StopMove` now cancels a pending vehicle entry if the NPC is still walking to the vehicle. This only applies before the entry animation starts. [Vehicle entry](https://github.com/openmultiplayer/open.mp/commit/600abb8e)
-   Fixed NPCs stopping short of their destination on long server ticks. Changing an NPC's position or rotation, including while driving, now preserves its movement speed and stopping distance. [#1295](https://github.com/openmultiplayer/open.mp/pull/1295), [#1300](https://github.com/openmultiplayer/open.mp/pull/1300)
-   Fixed `NPC_GetVelocity` returning the NPC's position. It now uses the same units as movement sync. Fixed on-foot velocity being sent at one twentieth of its intended value. [#1292](https://github.com/openmultiplayer/open.mp/pull/1292), [#1313](https://github.com/openmultiplayer/open.mp/pull/1313), [Velocity units](https://github.com/openmultiplayer/open.mp/commit/9c299adc)
-   Fixed NPC drivers resetting vehicle health to 1000. Driver sync and `NPC_GetVehicleHealth` now use the vehicle's current health. [#1294](https://github.com/openmultiplayer/open.mp/pull/1294), [Vehicle health](https://github.com/openmultiplayer/open.mp/commit/9baaaf2f)
-   Fixed `NPC_SetWeaponSkillLevel` ignoring valid skill IDs. Invalid IDs now return false, and skill level 999 enables dual wielding for supported weapons. [#1298](https://github.com/openmultiplayer/open.mp/pull/1298), [#1316](https://github.com/openmultiplayer/open.mp/pull/1316)
-   NPCs can now damage other NPCs even when the shooter is invulnerable. Dead and invulnerable targets no longer take damage or trigger `OnNPCTakeDamage`. [#1291](https://github.com/openmultiplayer/open.mp/pull/1291)
-   Fixed NPCs reporting random client versions and inconsistent results from `IsPlayerUsingOfficialClient` and `IsPlayerUsingOmp`. [#1314](https://github.com/openmultiplayer/open.mp/pull/1314)

### Pawn compiler and includes

-   Updated Qawno's Pawn compiler to **v3.10.12**. Large scripts compile faster, stack-size estimation takes less time, and enum array fields can now be passed directly to functions expecting fixed-size arrays. Also fixed compiler hangs, crashes, and false warnings. [Compiler release](https://github.com/openmultiplayer/compiler/releases/tag/v3.10.12)
-   Corrected the return tags of `MoveObject` and `MovePlayerObject` to reflect their movement time in milliseconds. Fixed the native aliases for `SetPlayerObjectNoCameraCollision` and `GetPlayerCameraTargetPlayerObject`. [omp-stdlib](https://github.com/openmultiplayer/omp-stdlib/tree/716125eaed368456dd8e243bf63e642b7002463c)
-   Fixed the `GetGameText` declaration so `time` and `remaining` are passed by reference. Corrected the casing of the `upAndDown` and `leftAndRight` parameters in `NPC_GetKeys`. [omp-stdlib](https://github.com/openmultiplayer/omp-stdlib/tree/716125eaed368456dd8e243bf63e642b7002463c)

### Building and deployment

-   Fixed macOS linking by adding the CoreFoundation and Security frameworks. [#1296](https://github.com/openmultiplayer/open.mp/pull/1296)
-   Updated RakNet with support for building a standalone legacy client. [RakNet update](https://github.com/openmultiplayer/open.mp/commit/e38305ed)

## All pull requests merged

-   Re-enable unicode (and upgrade it) by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1285](https://github.com/openmultiplayer/open.mp/pull/1285)
-   pick random preview vehicle colours on the server (PlayerTextDrawGetPreviewVehCol fix) by @noiseXYZ in [https://github.com/openmultiplayer/open.mp/pull/1286](https://github.com/openmultiplayer/open.mp/pull/1286)
-   Fix SetMenuColumnHeader not reaching players and out-of-bounds menu column access by @GuiBoneRivieri in [https://github.com/openmultiplayer/open.mp/pull/1290](https://github.com/openmultiplayer/open.mp/pull/1290)
-   Fix NPC-to-NPC damage checking the shooter instead of the target by @GuiBoneRivieri in [https://github.com/openmultiplayer/open.mp/pull/1291](https://github.com/openmultiplayer/open.mp/pull/1291)
-   Return the NPC's velocity from NPC::getVelocity by @r4sheed in [https://github.com/openmultiplayer/open.mp/pull/1292](https://github.com/openmultiplayer/open.mp/pull/1292)
-   Fix npc resetting vehicle health to 1000 by @r4sheed in [https://github.com/openmultiplayer/open.mp/pull/1294](https://github.com/openmultiplayer/open.mp/pull/1294)
-   Fix npc stopping before the target on long ticks by @r4sheed in [https://github.com/openmultiplayer/open.mp/pull/1295](https://github.com/openmultiplayer/open.mp/pull/1295)
-   Update cpp-httplib to v0.66.0 and harden the artwork web server by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/1296](https://github.com/openmultiplayer/open.mp/pull/1296)
-   NPC\_SetWeaponSkillLevel guard is inverted (doesn't do anything for valid skill ids) by @DignitySAMP in [https://github.com/openmultiplayer/open.mp/pull/1298](https://github.com/openmultiplayer/open.mp/pull/1298)
-   Fix destroyed vehicles not taking time of death into account by @DignitySAMP in [https://github.com/openmultiplayer/open.mp/pull/1299](https://github.com/openmultiplayer/open.mp/pull/1299)
-   Keep NPC move speed and stop range on SetPos/SetRot by @Vito-URP in [https://github.com/openmultiplayer/open.mp/pull/1300](https://github.com/openmultiplayer/open.mp/pull/1300)
-   Fix NPC native return values and GetPlayers/GetVehicles/GetActors count by @itsneufox in [https://github.com/openmultiplayer/open.mp/pull/1303](https://github.com/openmultiplayer/open.mp/pull/1303)
-   Cache custom model file checksums by @krzysztofmotas in [https://github.com/openmultiplayer/open.mp/pull/1305](https://github.com/openmultiplayer/open.mp/pull/1305)
-   Fix heap corruption from query responses racing with buffer rebuilds by @krzysztofmotas in [https://github.com/openmultiplayer/open.mp/pull/1311](https://github.com/openmultiplayer/open.mp/pull/1311)
-   Fix NPC on-foot sync velocity being 20 times too small by @quatrecentdouze in [https://github.com/openmultiplayer/open.mp/pull/1313](https://github.com/openmultiplayer/open.mp/pull/1313)
-   Fix NPCs reporting random client version and official/omp flags by @quatrecentdouze in [https://github.com/openmultiplayer/open.mp/pull/1314](https://github.com/openmultiplayer/open.mp/pull/1314)
-   Fix x64 crash when loading a script by @ikkentim in [https://github.com/openmultiplayer/open.mp/pull/1315](https://github.com/openmultiplayer/open.mp/pull/1315)
-   Fix missing bounds checks by @ikkentim in [https://github.com/openmultiplayer/open.mp/pull/1316](https://github.com/openmultiplayer/open.mp/pull/1316)
-   Fix RaceCheckpoint\_IsActive checking the normal checkpoint by @K1X78 in [https://github.com/openmultiplayer/open.mp/pull/1319](https://github.com/openmultiplayer/open.mp/pull/1319)

## New Contributors

-   @quatrecentdouze made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1314](https://github.com/openmultiplayer/open.mp/pull/1314)
-   @GuiBoneRivieri made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1290](https://github.com/openmultiplayer/open.mp/pull/1290)
-   @r4sheed made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1295](https://github.com/openmultiplayer/open.mp/pull/1295)
-   @DignitySAMP made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1299](https://github.com/openmultiplayer/open.mp/pull/1299)
-   @Vito-URP made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1300](https://github.com/openmultiplayer/open.mp/pull/1300)
-   @noiseXYZ made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1286](https://github.com/openmultiplayer/open.mp/pull/1286)
-   @ikkentim made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1316](https://github.com/openmultiplayer/open.mp/pull/1316)
-   @K1X78 made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1319](https://github.com/openmultiplayer/open.mp/pull/1319)

**Full Changelog**: [https://github.com/openmultiplayer/open.mp/compare/v1.6.7.3218...v1.7.1.3263](https://github.com/openmultiplayer/open.mp/compare/v1.6.7.3218...v1.7.1.3263)

## Older releases

v1.6.7.321814 October 2026

[Windows(35.6 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.6.7.3218/open.mp-win-x86.zip)[Linux(32.1 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.6.7.3218/open.mp-linux-x86.tar.gz)[Linux (DynSSL) \*(26.9 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.6.7.3218/open.mp-linux-x86-dynssl.tar.gz)[GitHub](https://github.com/openmultiplayer/open.mp/releases/tag/v1.6.7.3218 "View release on GitHub")

\* The DynSSL version requires libssl to be installed on your Linux distribution.

## open.mp server — changes since v1.5.8.3079

### Server operation and networking

-   Added `artwork.show_crc_logs` to enable TXD and DFF CRC logging when needed. It is disabled by default. [#1164](https://github.com/openmultiplayer/open.mp/pull/1164)
-   Fixed environment-variable substitution in server configuration, including numeric and boolean settings. [#1195](https://github.com/openmultiplayer/open.mp/pull/1195)
-   Fixed `reloadbans` so reloaded bans are enforced by the network again. Matching connected players are also removed. [#1276](https://github.com/openmultiplayer/open.mp/pull/1276)
-   Fixed false “server is full” conditions after kicks, rejected invalid connection-lost packets, and temporarily banned invalid connection attempts to reduce log spam. [#1209](https://github.com/openmultiplayer/open.mp/pull/1209), [#1173](https://github.com/openmultiplayer/open.mp/pull/1173)
-   Fixed connections attempted immediately after server startup being rejected by an invalid network cookie. [#1213](https://github.com/openmultiplayer/open.mp/pull/1213)
-   Fixed broadcast RPC payloads being shortened when a plugin reads them before transmission. This affected features such as weather changes, messages, and game text. [#1215](https://github.com/openmultiplayer/open.mp/pull/1215)
-   Fixed Linux shutdown hanging or crashing when the server runs without a terminal, such as under `nohup`. [#1203](https://github.com/openmultiplayer/open.mp/pull/1203)
-   Vehicle paintjobs now reset when vehicles respawn. [#1213](https://github.com/openmultiplayer/open.mp/pull/1213)

### Scripting and components

-   Fixed `%q` escaping in Pawn `format()`, a crash when reading a missing console variable as a string, and crashes caused by invalid `SetTimerEx` arguments. [#1159](https://github.com/openmultiplayer/open.mp/pull/1159), [#1171](https://github.com/openmultiplayer/open.mp/pull/1171), [#1223](https://github.com/openmultiplayer/open.mp/pull/1223)
-   Fixed spawning after leaving spectator mode and made `TogglePlayerSpectating` reliably enable spectating again. [#1187](https://github.com/openmultiplayer/open.mp/pull/1187), [#1092](https://github.com/openmultiplayer/open.mp/pull/1092)
-   Changed main-script unloading so components reset after the script is unloaded, preventing callbacks and timers from referring to an unloaded script. [#1190](https://github.com/openmultiplayer/open.mp/pull/1190)
-   Added usage messages when script-loading console commands are called without a filename, and clearer errors for missing legacy plugins. [#1032](https://github.com/openmultiplayer/open.mp/pull/1032), [#1273](https://github.com/openmultiplayer/open.mp/pull/1273)
-   Added separate object and attached-object editing state checks, and validated incoming editing responses against the active edit mode. [#1188](https://github.com/openmultiplayer/open.mp/pull/1188)
-   Fixed the `syncRotation` argument being ignored by `AttachPlayerObjectToObject`, including its C API path. [#1163](https://github.com/openmultiplayer/open.mp/pull/1163)
-   Fixed C API gang-zone and pickup destruction failing to release their legacy IDs for reuse. [#1231](https://github.com/openmultiplayer/open.mp/pull/1231)
-   Updated Pawn with fixes for `memcpy` and `fwrite` on packed strings, and corrected presets in the legacy server-side game-text component. [#1180](https://github.com/openmultiplayer/open.mp/pull/1180)

### NPCs

-   Added `NPC_SetVehiclePos`, `NPC_SetVehicleRot`, `NPC_GetVehiclePos`, and `NPC_GetVehicleRot`. **Behavior change:** `NPC_SetPos` now removes an NPC from its vehicle; use the vehicle-specific setter to reposition it while seated. [#1182](https://github.com/openmultiplayer/open.mp/pull/1182), [#1237](https://github.com/openmultiplayer/open.mp/pull/1237)
-   Fixed NPC vehicles appearing flat or teleporting while driving on slopes, and improved vehicle movement synchronization. [#1249](https://github.com/openmultiplayer/open.mp/pull/1249), [#1280](https://github.com/openmultiplayer/open.mp/pull/1280)
-   Fixed `NPC_PutInVehicle` leaving NPCs visibly on foot in boats. [#1236](https://github.com/openmultiplayer/open.mp/pull/1236)
-   Fixed dead NPCs appearing standing when streamed in. `NPC_Respawn` now clears their death state. [#1238](https://github.com/openmultiplayer/open.mp/pull/1238), [#1184](https://github.com/openmultiplayer/open.mp/pull/1184)
-   Fixed NPC infinite ammo when `NPC_SetAmmo` had not been called, corrected `NPC_GetSkin`’s return value, and fixed the angle calculated by `NPC_SetAngleToPos`. [#1165](https://github.com/openmultiplayer/open.mp/pull/1165), [#1182](https://github.com/openmultiplayer/open.mp/pull/1182), [#1252](https://github.com/openmultiplayer/open.mp/pull/1252)
-   Improved movement between short NPC path nodes and prevented zero-time node transitions from repeatedly running in one tick. [Movement change](https://github.com/openmultiplayer/open.mp/commit/d39310858caa62557545a93e59a917ea417ca0d9), [transition limit](https://github.com/openmultiplayer/open.mp/commit/958349e44a9f122a9182bd380e493b5bf1b5911b)
-   Fixed NPC cleanup and several crashes when optional components are missing or unloading. [#1175](https://github.com/openmultiplayer/open.mp/pull/1175), [#1182](https://github.com/openmultiplayer/open.mp/pull/1182)

### Building and deployment

-   Migrated builds to **Conan 2** and added a dedicated [build guide](https://github.com/openmultiplayer/open.mp/blob/master/BUILD.md) for Windows, Linux, and macOS. [#1233](https://github.com/openmultiplayer/open.mp/pull/1233), [#998](https://github.com/openmultiplayer/open.mp/pull/998)
-   Added macOS ARM build support and fixed Windows compatibility with newer Microsoft toolchains. [#1234](https://github.com/openmultiplayer/open.mp/pull/1234), [#1235](https://github.com/openmultiplayer/open.mp/pull/1235), [#1166](https://github.com/openmultiplayer/open.mp/pull/1166)
-   Fixed the 32-bit Docker runtime image missing libraries required to start `omp-server`. [#1263](https://github.com/openmultiplayer/open.mp/pull/1263)

## All pull requests merged

-   Restore Artwork CRC logs by @SimoSbara in [https://github.com/openmultiplayer/open.mp/pull/1164](https://github.com/openmultiplayer/open.mp/pull/1164)
-   fix microsoft's shitty ABI compat breakage by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1166](https://github.com/openmultiplayer/open.mp/pull/1166)
-   Fix string escape with %q in format() by @SimoSbara in [https://github.com/openmultiplayer/open.mp/pull/1159](https://github.com/openmultiplayer/open.mp/pull/1159)
-   Fix GetConsoleVarAsString crash by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/1171](https://github.com/openmultiplayer/open.mp/pull/1171)
-   Ignore networked ID\_CONNECTION\_LOST packet. by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/1173](https://github.com/openmultiplayer/open.mp/pull/1173)
-   Fix NPC component cleanup by @vincenzocorso in [https://github.com/openmultiplayer/open.mp/pull/1175](https://github.com/openmultiplayer/open.mp/pull/1175)
-   Fix issues with NPCs by @SimoSbara in [https://github.com/openmultiplayer/open.mp/pull/1165](https://github.com/openmultiplayer/open.mp/pull/1165)
-   NPC\_Respawn now resets death state to false by @stley in [https://github.com/openmultiplayer/open.mp/pull/1184](https://github.com/openmultiplayer/open.mp/pull/1184)
-   Call components reset after finishing unloading the main script. by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/1190](https://github.com/openmultiplayer/open.mp/pull/1190)
-   Fix spawn when leaving spectator state by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/1187](https://github.com/openmultiplayer/open.mp/pull/1187)
-   NPC changes and fixes by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1182](https://github.com/openmultiplayer/open.mp/pull/1182)
-   Patch to fix env vars by @itsneufox in [https://github.com/openmultiplayer/open.mp/pull/1195](https://github.com/openmultiplayer/open.mp/pull/1195)
-   Fix Linux server deadlock on shutdown without TTY by @TanF12 in [https://github.com/openmultiplayer/open.mp/pull/1203](https://github.com/openmultiplayer/open.mp/pull/1203)
-   Fix server-full issue introduced by Kick changes by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/1209](https://github.com/openmultiplayer/open.mp/pull/1209)
-   Fix RPC call to use correct bit count for data transmission by @bssth in [https://github.com/openmultiplayer/open.mp/pull/1215](https://github.com/openmultiplayer/open.mp/pull/1215)
-   Tweaks for pawn component and more by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/1180](https://github.com/openmultiplayer/open.mp/pull/1180)
-   CAPI: Fix legacy slots not being released for GZ and Pickups by @markski1 in [https://github.com/openmultiplayer/open.mp/pull/1231](https://github.com/openmultiplayer/open.mp/pull/1231)
-   Fix server crash for invalid SetTimerEx args by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/1223](https://github.com/openmultiplayer/open.mp/pull/1223)
-   conan 2 (remembered mj goat today) by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1233](https://github.com/openmultiplayer/open.mp/pull/1233)
-   Some more fixes for macOS by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/1235](https://github.com/openmultiplayer/open.mp/pull/1235)
-   macos fix, add macos ci, fix conan cache for conan 2 by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1234](https://github.com/openmultiplayer/open.mp/pull/1234)
-   Add help message when attempting to load a script without arguments by @xerox8521 in [https://github.com/openmultiplayer/open.mp/pull/1032](https://github.com/openmultiplayer/open.mp/pull/1032)
-   Fix syncRotation ignored to AttachPlayerObjectToObject by @SimoSbara in [https://github.com/openmultiplayer/open.mp/pull/1163](https://github.com/openmultiplayer/open.mp/pull/1163)
-   Fix NPC\_SetAngleToPos(): use `{vec.x, vec.y}` instead of `{vec.x, vec.z}` by @KW46 in [https://github.com/openmultiplayer/open.mp/pull/1252](https://github.com/openmultiplayer/open.mp/pull/1252)
-   docker/run.sh: fix omp-server failing to start due to missing libraries by @vincenzocorso in [https://github.com/openmultiplayer/open.mp/pull/1263](https://github.com/openmultiplayer/open.mp/pull/1263)
-   Fix moving NPC vehicle pitch not synced by @Fanorisky in [https://github.com/openmultiplayer/open.mp/pull/1249](https://github.com/openmultiplayer/open.mp/pull/1249)
-   fix: NPC\_PutInVehicle not visually attaching NPC to boat seat by @Revelts in [https://github.com/openmultiplayer/open.mp/pull/1236](https://github.com/openmultiplayer/open.mp/pull/1236)
-   Reset vehicle paintjob on respawn and seed cookies after network start by @berkleblebiciii in [https://github.com/openmultiplayer/open.mp/pull/1213](https://github.com/openmultiplayer/open.mp/pull/1213)
-   Fix dead NPC appearing standing when streamed in by @krzysztofmotas in [https://github.com/openmultiplayer/open.mp/pull/1238](https://github.com/openmultiplayer/open.mp/pull/1238)
-   Core: re-apply bans to networks in reloadBans by @berkleblebiciii in [https://github.com/openmultiplayer/open.mp/pull/1276](https://github.com/openmultiplayer/open.mp/pull/1276)
-   add linux build instructions to README.md by @aszarth in [https://github.com/openmultiplayer/open.mp/pull/998](https://github.com/openmultiplayer/open.mp/pull/998)
-   Fixed: TogglePlayerSpectating by @uifdev in [https://github.com/openmultiplayer/open.mp/pull/1092](https://github.com/openmultiplayer/open.mp/pull/1092)
-   fix misleading message for missing legacy plugins by @dockfries in [https://github.com/openmultiplayer/open.mp/pull/1273](https://github.com/openmultiplayer/open.mp/pull/1273)
-   Fix NPC teleporting on slopes while driving by @itsneufox in [https://github.com/openmultiplayer/open.mp/pull/1280](https://github.com/openmultiplayer/open.mp/pull/1280)
-   Add NPC\_GetVehiclePos and NPC\_GetVehicleRot natives by @Revelts in [https://github.com/openmultiplayer/open.mp/pull/1237](https://github.com/openmultiplayer/open.mp/pull/1237)
-   Object editing types by @xunder-matth in [https://github.com/openmultiplayer/open.mp/pull/1188](https://github.com/openmultiplayer/open.mp/pull/1188)

## New Contributors

-   @SimoSbara made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1164](https://github.com/openmultiplayer/open.mp/pull/1164)
-   @vincenzocorso made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1175](https://github.com/openmultiplayer/open.mp/pull/1175)
-   @stley made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1184](https://github.com/openmultiplayer/open.mp/pull/1184)
-   @TanF12 made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1203](https://github.com/openmultiplayer/open.mp/pull/1203)
-   @bssth made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1215](https://github.com/openmultiplayer/open.mp/pull/1215)
-   @markski1 made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1231](https://github.com/openmultiplayer/open.mp/pull/1231)
-   @xerox8521 made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1032](https://github.com/openmultiplayer/open.mp/pull/1032)
-   @KW46 made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1252](https://github.com/openmultiplayer/open.mp/pull/1252)
-   @Fanorisky made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1249](https://github.com/openmultiplayer/open.mp/pull/1249)
-   @Revelts made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1236](https://github.com/openmultiplayer/open.mp/pull/1236)
-   @berkleblebiciii made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1213](https://github.com/openmultiplayer/open.mp/pull/1213)
-   @krzysztofmotas made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1238](https://github.com/openmultiplayer/open.mp/pull/1238)
-   @aszarth made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/998](https://github.com/openmultiplayer/open.mp/pull/998)
-   @dockfries made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1273](https://github.com/openmultiplayer/open.mp/pull/1273)

**Full Changelog**: [https://github.com/openmultiplayer/open.mp/compare/v1.5.8.3079...v1.6.7.3218](https://github.com/openmultiplayer/open.mp/compare/v1.5.8.3079...v1.6.7.3218)

v1.5.8.307917 December 2025

[Windows(34.9 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.5.8.3079/open.mp-win-x86.zip)[Linux(30.5 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.5.8.3079/open.mp-linux-x86.tar.gz)[Linux (DynSSL) \*(25.5 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.5.8.3079/open.mp-linux-x86-dynssl.tar.gz)[GitHub](https://github.com/openmultiplayer/open.mp/releases/tag/v1.5.8.3079 "View release on GitHub")

\* The DynSSL version requires libssl to be installed on your Linux distribution.

## What's changed

### Major Features

-   Introdued **fully controllable NPCs as a built-in server feature**, removing the need for external NPC plugins and enabling deeper server-side AI and automation.
-   Added a **C API and C API SDK**, allowing developers to integrate open.mp directly with native code and external tooling.
-   Added the ability to **call Pawn natives from the open.mp C++ SDK**, significantly improving interoperability between scripting and native modules.

### Networking & Performance

-   Significant **network performance improvements**, resulting in faster synchronization and more responsive gameplay.
-   Added multiple **sync validation checks** to prevent invalid data, spoofed states, and malformed packets.
-   MTU values are now **validated against the maximum allowed per client version**, preventing misconfiguration and instability.

### Platform & Compatibility

-   Upgraded **OpenSSL from 1.1.1 to 3.0.13**, officially deprecating legacy Linux distributions and ensuring proper support for modern systems.
-   Added **environment variable support for `config.json`**, making containerized, CI/CD, and production deployments easier and more flexible.

### NPC & Gameplay Improvements

-   NPC IDs now allocate from **highest to lowest**, preventing conflicts and improving predictability.
-   Deprecated `ConnectNPC` in favor of the new built-in NPC system.
-   Forced train creation to always use **4 consecutive IDs**, fixing long-standing inconsistencies.
-   Fixed train passenger synchronization issues.

### Stability & Bug Fixes

-   Fixed an infamous issue with spawn data
-   Fixed kick delay issues.
-   Fixed crashes related to gangzones in the checking list during server restarts.
-   Fixed random occurrences of player state being set to `None` after spectating.
-   Fixed stdin lock on Linux during server shutdown.
-   Fixed `chatlogging` not affecting death messages.
-   Removed the legacy **Fixes** component due to instability, redundancy, and its functionality being superseded by newer systems.
-   Numerous small Pawn native fixes for improved correctness and usability.

### Documentation & Community

-   New and updated **NPC scripting API (Pawn natives)** are available in the official documentation: [https://open.mp/docs](https://open.mp/docs)
-   Join the community and get support on Discord: [https://discord.gg/samp](https://discord.gg/samp)
-   Support development via OpenCollective: [https://opencollective.com/openmultiplayer](https://opencollective.com/openmultiplayer)
-   Main website: [https://open.mp/](https://open.mp/)

## Change log by merged pull requests:

-   Fix for non-bullet guns returned as 0 in weapon data by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/1046](https://github.com/openmultiplayer/open.mp/pull/1046)
-   Update gitignore for CLion && macOS by @povargek in [https://github.com/openmultiplayer/open.mp/pull/1049](https://github.com/openmultiplayer/open.mp/pull/1049)
-   fix ci by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1054](https://github.com/openmultiplayer/open.mp/pull/1054)
-   Fix apple silicon build by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1062](https://github.com/openmultiplayer/open.mp/pull/1062)
-   Fixes for a couple of issues by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/999](https://github.com/openmultiplayer/open.mp/pull/999)
-   Fixed: legacy config variable 'chatlogging' does not control death logging by @uifdev in [https://github.com/openmultiplayer/open.mp/pull/1057](https://github.com/openmultiplayer/open.mp/pull/1057)
-   Pack Vehicle and StreamInVehicle more tightly by @PTemuri in [https://github.com/openmultiplayer/open.mp/pull/1091](https://github.com/openmultiplayer/open.mp/pull/1091)
-   Fixed: train passenger sync by @uifdev in [https://github.com/openmultiplayer/open.mp/pull/1100](https://github.com/openmultiplayer/open.mp/pull/1100)
-   Fixed `logging.log_connection_messages` option check by @Northn in [https://github.com/openmultiplayer/open.mp/pull/1094](https://github.com/openmultiplayer/open.mp/pull/1094)
-   Fixed "reverse search for NPC id in player pool" by @NoPressF in [https://github.com/openmultiplayer/open.mp/pull/1088](https://github.com/openmultiplayer/open.mp/pull/1088)
-   Return string length for some natives by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/1098](https://github.com/openmultiplayer/open.mp/pull/1098)
-   Check provided mtu value against max allowed per client version by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/1111](https://github.com/openmultiplayer/open.mp/pull/1111)
-   Reverse search for NPC id in player pool by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/1075](https://github.com/openmultiplayer/open.mp/pull/1075)
-   add NPC\_HasPathPointInRadius by @NoPressF in [https://github.com/openmultiplayer/open.mp/pull/1115](https://github.com/openmultiplayer/open.mp/pull/1115)
-   One big beautiful pull request by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/1113](https://github.com/openmultiplayer/open.mp/pull/1113)
-   Create FUNDING.yml by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1121](https://github.com/openmultiplayer/open.mp/pull/1121)
-   Store natives globally & ability to call them from using SDK by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1128](https://github.com/openmultiplayer/open.mp/pull/1128)
-   fix sdtin lock from getline when shutting down by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1131](https://github.com/openmultiplayer/open.mp/pull/1131)
-   NPC Component by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/916](https://github.com/openmultiplayer/open.mp/pull/916)
-   Update FCNPC deprecation message by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/1132](https://github.com/openmultiplayer/open.mp/pull/1132)
-   add capi component and submodule by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1125](https://github.com/openmultiplayer/open.mp/pull/1125)
-   Some fixes and changes by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1133](https://github.com/openmultiplayer/open.mp/pull/1133)
-   upgrade openssl version from 1.1.1 to 3.0.13 by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1096](https://github.com/openmultiplayer/open.mp/pull/1096)
-   Some NPC fixes and changes by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1135](https://github.com/openmultiplayer/open.mp/pull/1135)
-   Add trams where they are missed by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/1140](https://github.com/openmultiplayer/open.mp/pull/1140)
-   Force train to be 4 consecutive ids by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1139](https://github.com/openmultiplayer/open.mp/pull/1139)
-   Fix event handling by @0x617374726F in [https://github.com/openmultiplayer/open.mp/pull/1144](https://github.com/openmultiplayer/open.mp/pull/1144)
-   Use entry create for dialog data creation by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1145](https://github.com/openmultiplayer/open.mp/pull/1145)
-   Add environment variable support in config.json by @itsneufox in [https://github.com/openmultiplayer/open.mp/pull/1142](https://github.com/openmultiplayer/open.mp/pull/1142)
-   network, npcs, and docker script changes by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1148](https://github.com/openmultiplayer/open.mp/pull/1148)
-   fix TextDraw\_SetProportional by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1149](https://github.com/openmultiplayer/open.mp/pull/1149)
-   fix slot reserving for players outside of raknet by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1150](https://github.com/openmultiplayer/open.mp/pull/1150)
-   Fix Kick Issue by @Tiaansu in [https://github.com/openmultiplayer/open.mp/pull/1151](https://github.com/openmultiplayer/open.mp/pull/1151)
-   fix: clear checkingList when component is reseted by @nidi21 in [https://github.com/openmultiplayer/open.mp/pull/1152](https://github.com/openmultiplayer/open.mp/pull/1152)
-   bump version by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1153](https://github.com/openmultiplayer/open.mp/pull/1153)
-   update sdk module to the right ref by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1154](https://github.com/openmultiplayer/open.mp/pull/1154)
-   Couple of fixes for NPC component by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/1156](https://github.com/openmultiplayer/open.mp/pull/1156)
-   Fix for random occurrence of player state none by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/1146](https://github.com/openmultiplayer/open.mp/pull/1146)

## New Contributors

-   @povargek made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1049](https://github.com/openmultiplayer/open.mp/pull/1049)
-   @PTemuri made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1091](https://github.com/openmultiplayer/open.mp/pull/1091)
-   @Northn made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1094](https://github.com/openmultiplayer/open.mp/pull/1094)
-   @NoPressF made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1088](https://github.com/openmultiplayer/open.mp/pull/1088)
-   @0x617374726F made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1144](https://github.com/openmultiplayer/open.mp/pull/1144)
-   @itsneufox made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1142](https://github.com/openmultiplayer/open.mp/pull/1142)
-   @Tiaansu made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1151](https://github.com/openmultiplayer/open.mp/pull/1151)
-   @nidi21 made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/1152](https://github.com/openmultiplayer/open.mp/pull/1152)

**Full Changelog**: [https://github.com/openmultiplayer/open.mp/compare/v1.4.0.2779...v1.5.8.3079](https://github.com/openmultiplayer/open.mp/compare/v1.4.0.2779...v1.5.8.3079)

v1.4.0.277912 January 2025

[Windows(29.3 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.4.0.2779/open.mp-win-x86.zip)[Linux(23.7 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.4.0.2779/open.mp-linux-x86.tar.gz)[Linux (DynSSL) \*(20.1 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.4.0.2779/open.mp-linux-x86-dynssl.tar.gz)[GitHub](https://github.com/openmultiplayer/open.mp/releases/tag/v1.4.0.2779 "View release on GitHub")

\* The DynSSL version requires libssl to be installed on your Linux distribution.

## What's Changed

-   Implement open.mp encryption to be used with open.mp launcher. Must be enabled in config.json first ( `network.use_omp_encryption` )
-   Fix a small issue for SetPlayerSkin in mobile clients
-   Camera mode validity check
-   Fix GetTickCount return value for windows
-   Fix crash when destroying a vehicle in some events and pawn callbacks
-   Disable dynamic DLL Loading for AMX runtime, specially when user has default pawn installed from compuphase website
-   Fix inverted return value in GetVehicleLandingGearState
-   Fix players randomly staying in player list in launchers even if they leave the server
-   More validity checks for trailers and trailer sync
-   Recursively load components in folders
-   Load components starting with $ sooner than others and load them with `RTLD_GLOBAL` on Linux
-   Fix crash related to moving objects
-   Fix player vehicle data resetting before OnPlayerDeath is called
-   open.mp player detection using `IsPlayerUsingOmp` native

## Change log by merged pull requests

-   Fix SetPlayerSkin (add custom skin without DL client) for mobile clients by @f0Re3t in [https://github.com/openmultiplayer/open.mp/pull/978](https://github.com/openmultiplayer/open.mp/pull/978)
-   Validate camera modes better by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/975](https://github.com/openmultiplayer/open.mp/pull/975)
-   fix vehicle release in events called in driver sync by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/983](https://github.com/openmultiplayer/open.mp/pull/983)
-   GetTickCount on Windows to return tick count of server instead of system by @Hual in [https://github.com/openmultiplayer/open.mp/pull/987](https://github.com/openmultiplayer/open.mp/pull/987)
-   Disable dynamic DLL loading for AMX runtime by @Hual in [https://github.com/openmultiplayer/open.mp/pull/988](https://github.com/openmultiplayer/open.mp/pull/988)
-   Main script config fixes by @Hual in [https://github.com/openmultiplayer/open.mp/pull/989](https://github.com/openmultiplayer/open.mp/pull/989)
-   Fix inverted GetVehicleLandingGearState value by @Hual in [https://github.com/openmultiplayer/open.mp/pull/990](https://github.com/openmultiplayer/open.mp/pull/990)
-   Fix issues with reallocating bitstreams in sendRPC/sendPacket by @Hual in [https://github.com/openmultiplayer/open.mp/pull/997](https://github.com/openmultiplayer/open.mp/pull/997)
-   More validity checks for vehicles (mainly trailers) by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/985](https://github.com/openmultiplayer/open.mp/pull/985)
-   Fix player teleport natives and query player list by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1003](https://github.com/openmultiplayer/open.mp/pull/1003)
-   Recursively load components by @myudev in [https://github.com/openmultiplayer/open.mp/pull/920](https://github.com/openmultiplayer/open.mp/pull/920)
-   Fix moving player objects crash due to out-of-order destruction by @Hual in [https://github.com/openmultiplayer/open.mp/pull/1016](https://github.com/openmultiplayer/open.mp/pull/1016)
-   load comps starting with `$` sooner and with RTLD\_GLOBAL on linux by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1020](https://github.com/openmultiplayer/open.mp/pull/1020)
-   call state change event after death event, to prevent unwanted cleanups by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1035](https://github.com/openmultiplayer/open.mp/pull/1035)
-   omp user detection & server to client encryption for omp users by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1026](https://github.com/openmultiplayer/open.mp/pull/1026)
-   remove rivershell from main repository and move it to a separate one by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1038](https://github.com/openmultiplayer/open.mp/pull/1038)
-   revert state change, dont handle in vehicle's event, use death event ... by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1037](https://github.com/openmultiplayer/open.mp/pull/1037)
-   all my homies hate linux (not the kernel btw, the ecosystem btw) (btw) by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1040](https://github.com/openmultiplayer/open.mp/pull/1040)
-   bump version by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/1041](https://github.com/openmultiplayer/open.mp/pull/1041)

## New Contributors

-   @f0Re3t made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/978](https://github.com/openmultiplayer/open.mp/pull/978)

**Full Changelog**: [https://github.com/openmultiplayer/open.mp/compare/v1.3.1.2748...v1.4.0.2779](https://github.com/openmultiplayer/open.mp/compare/v1.3.1.2748...v1.4.0.2779)

v1.3.1.274818 August 2024

[Windows(29.8 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.3.1.2748/open.mp-win-x86.zip)[Linux(23.7 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.3.1.2748/open.mp-linux-x86.tar.gz)[Linux (DynSSL) \*(20.1 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.3.1.2748/open.mp-linux-x86-dynssl.tar.gz)[GitHub](https://github.com/openmultiplayer/open.mp/releases/tag/v1.3.1.2748 "View release on GitHub")

\* The DynSSL version requires libssl to be installed on your Linux distribution.

## What's Changed

-   Fix string not shown in rare cases of using format
-   Remove unnecessary `OnPlayerConnect` and `OnPlayerDisconnect` when a side script (filterscript) is (un)loaded. Instead introduced OnScript(Un)LoadPlayer callbacks.
-   Fix the problem with crashdetect not being able to find file name and line number when more than one script was loaded
-   Fix a lot of RPC ordering channels and reliablities
-   Improve network thread (RakNet) performance
-   Fix a lot of RakNet crashes and safer internal memory management
-   Fix several connection issues and proper internal player pool cleanups
-   Fix `GetGameText`
-   Check CDN URL validity
-   New `InternalPacketPool` implementation in RakNet
-   Add more data validity checks for dialog responses
-   Add validity checks for menu rows
-   Human readable HTTP errors
-   Stop spectator sync being broadcasted
-   Fix open.mp windows version not loading when user's windows is set to a language with non-ascii names
-   Remove bunch of pawn native deprecation from runtime warnings
-   Default values for health and armor
-   Improve performance for responding to ScoresAndPings RPC (scoreboard)
-   Add server logo to be used in launcher and discord status
-   Fix the infamous RakNet crash we have had since beginning

## Change log by merged pull requests

-   fix atcprintf failure message not showing fmt string by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/860](https://github.com/openmultiplayer/open.mp/pull/860)
-   change invalid weapon slot to -1 by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/862](https://github.com/openmultiplayer/open.mp/pull/862)
-   Call OnScript(Un)LoadForPlayer on script (un)load by @Andosius in [https://github.com/openmultiplayer/open.mp/pull/878](https://github.com/openmultiplayer/open.mp/pull/878)
-   Revert "Revert `OnPlayerConnect` vandalism." by @Hual in [https://github.com/openmultiplayer/open.mp/pull/887](https://github.com/openmultiplayer/open.mp/pull/887)
-   Handle queries when logging is enabled by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/889](https://github.com/openmultiplayer/open.mp/pull/889)
-   Revert "Support LFS" by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/890](https://github.com/openmultiplayer/open.mp/pull/890)
-   Fix OnPlayerConnect regression after gmx. by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/891](https://github.com/openmultiplayer/open.mp/pull/891)
-   RakNet crash fixes, performance improvements, fix ordering channels for some RPCs by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/883](https://github.com/openmultiplayer/open.mp/pull/883)
-   Fixed: several connection logic issues by @uifdev in [https://github.com/openmultiplayer/open.mp/pull/906](https://github.com/openmultiplayer/open.mp/pull/906)
-   Fix GetGameText native giving incorrect/corrupt values by @Sreyas-Sreelal in [https://github.com/openmultiplayer/open.mp/pull/915](https://github.com/openmultiplayer/open.mp/pull/915)
-   Fix test component by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/913](https://github.com/openmultiplayer/open.mp/pull/913)
-   sync raknet, fix InternalPacketPool::ClearPool crash by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/911](https://github.com/openmultiplayer/open.mp/pull/911)
-   Validate CDN URL by @myudev in [https://github.com/openmultiplayer/open.mp/pull/919](https://github.com/openmultiplayer/open.mp/pull/919)
-   improved dialog response checking by @atomlin-git in [https://github.com/openmultiplayer/open.mp/pull/902](https://github.com/openmultiplayer/open.mp/pull/902)
-   added check for possible menu row values by @atomlin-git in [https://github.com/openmultiplayer/open.mp/pull/922](https://github.com/openmultiplayer/open.mp/pull/922)
-   Add server logo feature, human readable httplib errors, and bunch of fixes by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/928](https://github.com/openmultiplayer/open.mp/pull/928)
-   Remove conan from SDK, Disable unicode component by default, Bump version by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/933](https://github.com/openmultiplayer/open.mp/pull/933)
-   SDK and Network as submodules by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/937](https://github.com/openmultiplayer/open.mp/pull/937)
-   Stop broadcasting spectators sync data. by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/939](https://github.com/openmultiplayer/open.mp/pull/939)
-   Fix locale switch for names with non-ascii characters by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/945](https://github.com/openmultiplayer/open.mp/pull/945)
-   Remove runtime pawn native deprecations for mixed spellings by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/952](https://github.com/openmultiplayer/open.mp/pull/952)
-   Tiny correction in TestComponent by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/956](https://github.com/openmultiplayer/open.mp/pull/956)
-   Network fixes by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/957](https://github.com/openmultiplayer/open.mp/pull/957)
-   Update broken plugins list by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/961](https://github.com/openmultiplayer/open.mp/pull/961)
-   default values for hp and armor in Player::reset and constructor by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/960](https://github.com/openmultiplayer/open.mp/pull/960)
-   cache generated BS for a short period of time for scoreboard rpc by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/962](https://github.com/openmultiplayer/open.mp/pull/962)

## New Contributors

-   @Andosius made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/878](https://github.com/openmultiplayer/open.mp/pull/878)
-   @uifdev made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/906](https://github.com/openmultiplayer/open.mp/pull/906)
-   @Sreyas-Sreelal made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/915](https://github.com/openmultiplayer/open.mp/pull/915)
-   @myudev made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/919](https://github.com/openmultiplayer/open.mp/pull/919)
-   @atomlin-git made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/902](https://github.com/openmultiplayer/open.mp/pull/902)

**Full Changelog**: [https://github.com/openmultiplayer/open.mp/compare/v1.2.0.2670...v1.3.1.2748](https://github.com/openmultiplayer/open.mp/compare/v1.2.0.2670...v1.3.1.2748)

v1.2.0.267029 January 2024

[Windows(44.0 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.2.0.2670/open.mp-win-x86.zip)[Linux(24.5 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.2.0.2670/open.mp-linux-x86.tar.gz)[Linux (DynSSL) \*(20.9 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.2.0.2670/open.mp-linux-x86-dynssl.tar.gz)[GitHub](https://github.com/openmultiplayer/open.mp/releases/tag/v1.2.0.2670 "View release on GitHub")

\* The DynSSL version requires libssl to be installed on your Linux distribution.

## Information

**PLEASE READ:** We encourage every open.mp server to update to this version. There has been not only noticeable performance improvements, but also **critical security fixes**

## Changes:

-   A few security fixes
-   Noticeable performance improvements, specially regarding how pawn natives work now.
-   Add new config variables to set banners and discord invite link to be shown in new [open.mp launcher](https://github.com/openmultiplayer/launcher/releases/latest)
-   Announcer system now uses IPv4 by default, instead of using IPv6 when it's available.
-   Fix `Get(Player)ObjectMaterial(Text)` returning colors in the wrong format and modelid.
-   Fix server crash when you are allocating memory more than reserved space, by giving a warning about details.
-   Fix random RakNet crashes on packet deallocation
-   Validate damage reasons (weapons) in various places
-   Fix `Get(Player)Gravity`
-   New config variables for join messages and animation validation
-   Synchronize bans so multiple players are banned at once if needed
-   Fix WSL issues.

## Follow changes through pull requests:

-   Synchronize bans so multiple players are banned at once by @Hual in [https://github.com/openmultiplayer/open.mp/pull/776](https://github.com/openmultiplayer/open.mp/pull/776)
-   Support LFS by @Hual in [https://github.com/openmultiplayer/open.mp/pull/777](https://github.com/openmultiplayer/open.mp/pull/777)
-   Add core->requestHTTP4. Force IPV4 requests for announce. Use bind address if provided by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/786](https://github.com/openmultiplayer/open.mp/pull/786)
-   Add config options to disable animation validation and join messages by @Hual in [https://github.com/openmultiplayer/open.mp/pull/792](https://github.com/openmultiplayer/open.mp/pull/792)
-   Retrieve player objects material colors in a ARGB format by @mrreus in [https://github.com/openmultiplayer/open.mp/pull/795](https://github.com/openmultiplayer/open.mp/pull/795)
-   Add a static openssl warning by @Hual in [https://github.com/openmultiplayer/open.mp/pull/793](https://github.com/openmultiplayer/open.mp/pull/793)
-   New way of handling ParamCast errors instead of throwing exceptions. by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/798](https://github.com/openmultiplayer/open.mp/pull/798)
-   return modelid in GetPlayerObjectMaterial by @adib-yg in [https://github.com/openmultiplayer/open.mp/pull/805](https://github.com/openmultiplayer/open.mp/pull/805)
-   Return 0.0 if floatstr fails and throws an exception by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/812](https://github.com/openmultiplayer/open.mp/pull/812)
-   Weapon validity check in foot, passenger, and vehicle sync, and Give/TakeDamage events by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/804](https://github.com/openmultiplayer/open.mp/pull/804)
-   Fix amx\_Allot trying to access invalid memory when data size is higher than amx STK size by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/819](https://github.com/openmultiplayer/open.mp/pull/819)
-   Remove preconnect packet handler by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/820](https://github.com/openmultiplayer/open.mp/pull/820)
-   52 IS a valid damage reason. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/825](https://github.com/openmultiplayer/open.mp/pull/825)
-   Change gravity type to float by @vedran77 in [https://github.com/openmultiplayer/open.mp/pull/832](https://github.com/openmultiplayer/open.mp/pull/832)
-   Add a note about mac compilation with brew. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/828](https://github.com/openmultiplayer/open.mp/pull/828)
-   Add banners & discord configs and send through query by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/831](https://github.com/openmultiplayer/open.mp/pull/831)

## New Contributors

-   @adib-yg made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/805](https://github.com/openmultiplayer/open.mp/pull/805)
-   @vedran77 made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/832](https://github.com/openmultiplayer/open.mp/pull/832)

**Full Changelog**: [https://github.com/openmultiplayer/open.mp/compare/v1.1.0.2612...v1.2.0.2670](https://github.com/openmultiplayer/open.mp/compare/v1.1.0.2612...v1.2.0.2670)

v1.1.0.261210 November 2023

[Windows(43.2 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.1.0.2612/open.mp-win-x86.zip)[Linux(24.5 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.1.0.2612/open.mp-linux-x86.tar.gz)[Linux (DynSSL) \*(20.9 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1.1.0.2612/open.mp-linux-x86-dynssl.tar.gz)[GitHub](https://github.com/openmultiplayer/open.mp/releases/tag/v1.1.0.2612 "View release on GitHub")

\* The DynSSL version requires libssl to be installed on your Linux distribution.

## Out of RC

open.mp is now out of RC phase, and we are happy to announce we are finally stable enough to go down the consistent development road. with v1.1.0.2612, we fixed a lot of bugs and issues, and resolved so many behavior differences. so make sure you update to latest builds and run your server smoothly.

## Launcher, first step towards client.

open.mp launcher is finally out, you can now reliably browse servers, select a server you want to play on, and join it! Bringing a lot of new features into it, you're going to have a much better experience compared to old experience you always had to have with samp launcher. It can be found at [https://github.com/openmultiplayer/launcher](https://github.com/openmultiplayer/launcher)

There are so many fixes and additions, for those who don't know, they can read below and go to each PR for more details.

## What's Changed

-   Memory reduction. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/550](https://github.com/openmultiplayer/open.mp/pull/550)
-   Use `Span<>`, don't expose `vector<>`. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/548](https://github.com/openmultiplayer/open.mp/pull/548)
-   Fix `funcidx` in the streamer plugin. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/552](https://github.com/openmultiplayer/open.mp/pull/552)
-   In memory db by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/553](https://github.com/openmultiplayer/open.mp/pull/553)
-   Component load pr by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/554](https://github.com/openmultiplayer/open.mp/pull/554)
-   Append `.so` to plugin names. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/555](https://github.com/openmultiplayer/open.mp/pull/555)
-   CMake changes and m1/macos support by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/551](https://github.com/openmultiplayer/open.mp/pull/551)
-   Use the correct string search function. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/557](https://github.com/openmultiplayer/open.mp/pull/557)
-   command text sanity check by checking cmd length by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/556](https://github.com/openmultiplayer/open.mp/pull/556)
-   Actually ignore missing `main`, like the comment says. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/560](https://github.com/openmultiplayer/open.mp/pull/560)
-   Deprecate `str_buf_addr` from PawnPlus. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/558](https://github.com/openmultiplayer/open.mp/pull/558)
-   Special-case NPCs (and localhost in general) in connection code. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/559](https://github.com/openmultiplayer/open.mp/pull/559)
-   Log SQLite queries. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/561](https://github.com/openmultiplayer/open.mp/pull/561)
-   Keep a local copy of the loaded defaults and revert to them on GMX. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/562](https://github.com/openmultiplayer/open.mp/pull/562)
-   TD crash fix. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/563](https://github.com/openmultiplayer/open.mp/pull/563)
-   Configurable http threads count. by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/564](https://github.com/openmultiplayer/open.mp/pull/564)
-   Fix GDK hooks by @Cheaterman in [https://github.com/openmultiplayer/open.mp/pull/566](https://github.com/openmultiplayer/open.mp/pull/566)
-   Player attached objects. by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/565](https://github.com/openmultiplayer/open.mp/pull/565)
-   Check supported major version when loading components. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/568](https://github.com/openmultiplayer/open.mp/pull/568)
-   Add checks to `amx_GetAddr` all over. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/570](https://github.com/openmultiplayer/open.mp/pull/570)
-   Reloadfs pr by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/569](https://github.com/openmultiplayer/open.mp/pull/569)
-   Implement GetPlayerMarkerForPlayer by @AGraber in [https://github.com/openmultiplayer/open.mp/pull/571](https://github.com/openmultiplayer/open.mp/pull/571)
-   Fix `.so` being appended, again. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/572](https://github.com/openmultiplayer/open.mp/pull/572)
-   Fix attached objects by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/573](https://github.com/openmultiplayer/open.mp/pull/573)
-   Attempt to fix CI. by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/596](https://github.com/openmultiplayer/open.mp/pull/596)
-   Fix animation library name by @dimmyi in [https://github.com/openmultiplayer/open.mp/pull/594](https://github.com/openmultiplayer/open.mp/pull/594)
-   Fix abi-check CI by @Hual in [https://github.com/openmultiplayer/open.mp/pull/605](https://github.com/openmultiplayer/open.mp/pull/605)
-   Fix typos in Get(Player)NetworkStats. by @mrreus in [https://github.com/openmultiplayer/open.mp/pull/606](https://github.com/openmultiplayer/open.mp/pull/606)
-   Fix `GetVehicleLastDriver` returning 0 when invalid `vehicleid` is passed by @xunder-matth in [https://github.com/openmultiplayer/open.mp/pull/615](https://github.com/openmultiplayer/open.mp/pull/615)
-   Fix submodules URLs by @r4nx in [https://github.com/openmultiplayer/open.mp/pull/604](https://github.com/openmultiplayer/open.mp/pull/604)
-   Tiny message corrections by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/603](https://github.com/openmultiplayer/open.mp/pull/603)
-   Validate `roll` in unoccupied sync by @xunder-matth in [https://github.com/openmultiplayer/open.mp/pull/624](https://github.com/openmultiplayer/open.mp/pull/624)
-   x64 by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/499](https://github.com/openmultiplayer/open.mp/pull/499)
-   Use per-player color on player stream in by @AGraber in [https://github.com/openmultiplayer/open.mp/pull/629](https://github.com/openmultiplayer/open.mp/pull/629)
-   Add natives for calling public functions by index by @AGraber in [https://github.com/openmultiplayer/open.mp/pull/630](https://github.com/openmultiplayer/open.mp/pull/630)
-   Constant instead of magic numbers by @ALF-ONE in [https://github.com/openmultiplayer/open.mp/pull/633](https://github.com/openmultiplayer/open.mp/pull/633)
-   Amir/changes by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/648](https://github.com/openmultiplayer/open.mp/pull/648)
-   Add more relevant items to BrokenPlugins list by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/644](https://github.com/openmultiplayer/open.mp/pull/644)
-   Fixed incorrect locale saving in Core::vlogLnInternal(). by @dev-karpov0 in [https://github.com/openmultiplayer/open.mp/pull/656](https://github.com/openmultiplayer/open.mp/pull/656)
-   Fix MoveObject & MovePlayerObject return type. Fix ping packet spam. by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/659](https://github.com/openmultiplayer/open.mp/pull/659)
-   Ported several functions missed out from fixes.inc. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/663](https://github.com/openmultiplayer/open.mp/pull/663)
-   Max seats correction and more comments by @NexiusTailer in [https://github.com/openmultiplayer/open.mp/pull/668](https://github.com/openmultiplayer/open.mp/pull/668)
-   Fix HTTP calls and AnnounceHTTPResponseHandler by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/676](https://github.com/openmultiplayer/open.mp/pull/676)
-   Bunch of improvements, bug fixes and additions by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/671](https://github.com/openmultiplayer/open.mp/pull/671)
-   Fixed possibility to load the same script more than once. by @dev-karpov0 in [https://github.com/openmultiplayer/open.mp/pull/660](https://github.com/openmultiplayer/open.mp/pull/660)
-   Two minor fixes by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/680](https://github.com/openmultiplayer/open.mp/pull/680)
-   Trailer improvements by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/681](https://github.com/openmultiplayer/open.mp/pull/681)
-   Various ports to open.mp by @Hual in [https://github.com/openmultiplayer/open.mp/pull/683](https://github.com/openmultiplayer/open.mp/pull/683)
-   Some proper pawn native param casts by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/684](https://github.com/openmultiplayer/open.mp/pull/684)
-   Better legacy announce message by @Hual in [https://github.com/openmultiplayer/open.mp/pull/686](https://github.com/openmultiplayer/open.mp/pull/686)
-   Some build documentation clarifications. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/662](https://github.com/openmultiplayer/open.mp/pull/662)
-   Update pawn. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/711](https://github.com/openmultiplayer/open.mp/pull/711)
-   add checks in multiple places for queryExtension results by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/719](https://github.com/openmultiplayer/open.mp/pull/719)
-   more queryExtension return value checks, update cmake-conan by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/725](https://github.com/openmultiplayer/open.mp/pull/725)
-   Clear components in a separate pass to avoid cross-component invalid access by @Hual in [https://github.com/openmultiplayer/open.mp/pull/724](https://github.com/openmultiplayer/open.mp/pull/724)
-   Fix object data initialization and event priority conflict with pawn by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/731](https://github.com/openmultiplayer/open.mp/pull/731)
-   fix obj crash, deleted objects being delayed processed by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/734](https://github.com/openmultiplayer/open.mp/pull/734)
-   Add boundary to TD font setter, fix spectating when spectated disconnects, add webserver binding by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/737](https://github.com/openmultiplayer/open.mp/pull/737)
-   Properly handle spectating when a player disconnects by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/740](https://github.com/openmultiplayer/open.mp/pull/740)
-   Fix issue with atcprintf not incrementing output length when adding - in trailing zero mode by @Hual in [https://github.com/openmultiplayer/open.mp/pull/744](https://github.com/openmultiplayer/open.mp/pull/744)
-   remove extra sanity check in setSpectating by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/745](https://github.com/openmultiplayer/open.mp/pull/745)
-   Correctly retrieve `modelid` and material colors in `GetObjectMaterial(Text)` by @xunder-matth in [https://github.com/openmultiplayer/open.mp/pull/747](https://github.com/openmultiplayer/open.mp/pull/747)
-   add a note about downgrading conan using pip by @Zorono in [https://github.com/openmultiplayer/open.mp/pull/752](https://github.com/openmultiplayer/open.mp/pull/752)
-   Fix move object rotation when optional args are not set by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/753](https://github.com/openmultiplayer/open.mp/pull/753)
-   Update actors\_main.cpp by @ReshiramZekrom1 in [https://github.com/openmultiplayer/open.mp/pull/762](https://github.com/openmultiplayer/open.mp/pull/762)
-   Some small changes before new release by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/763](https://github.com/openmultiplayer/open.mp/pull/763)

## New Contributors

-   @dimmyi made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/594](https://github.com/openmultiplayer/open.mp/pull/594)
-   @mrreus made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/606](https://github.com/openmultiplayer/open.mp/pull/606)
-   @xunder-matth made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/615](https://github.com/openmultiplayer/open.mp/pull/615)
-   @r4nx made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/604](https://github.com/openmultiplayer/open.mp/pull/604)
-   @NexiusTailer made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/603](https://github.com/openmultiplayer/open.mp/pull/603)
-   @ALF-ONE made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/633](https://github.com/openmultiplayer/open.mp/pull/633)
-   @dev-karpov0 made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/656](https://github.com/openmultiplayer/open.mp/pull/656)
-   @Zorono made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/752](https://github.com/openmultiplayer/open.mp/pull/752)
-   @ReshiramZekrom1 made their first contribution in [https://github.com/openmultiplayer/open.mp/pull/762](https://github.com/openmultiplayer/open.mp/pull/762)

**Full Changelog**: [https://github.com/openmultiplayer/open.mp/compare/v0.0.11.2331...v1.1.0.2612](https://github.com/openmultiplayer/open.mp/compare/v0.0.11.2331...v1.1.0.2612)

v1-RC29 January 2023

[Windows(43.0 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1-RC2/open.mp-win-x86.zip)[Linux(23.6 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1-RC2/open.mp-linux-x86.tar.gz)[Linux (DynSSL) \*(20.1 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1-RC2/open.mp-linux-x86-dynssl.tar.gz)[GitHub](https://github.com/openmultiplayer/open.mp/releases/tag/v1-RC2 "View release on GitHub")

\* The DynSSL version requires libssl to be installed on your Linux distribution.

## What's Changed

-   **Server**: Fix `.so` being required on Linux legacy plugins.
-   **Server**: `reloadfs` reuses its slot to preserve filterscript order.
-   **Server**: Attached objects are correctly shown to other players.
-   **Server**: Fix a crash when loading invalid pawn memory.
-   **Pawn**: Added `GetPlayerMarkerForPlayer`.
-   **Pawn**: Added `a_???` file wrappers.
-   **Upgrader**: Supports multiple codepages.
-   **Upgrader**: Exclude files.
-   **Upgrader**: Full replacements report.

**Full Changelog**: [https://github.com/openmultiplayer/open.mp/compare/v1-RC1...v1-RC2](https://github.com/openmultiplayer/open.mp/compare/v1-RC1...v1-RC2)

v1-RC15 January 2023

[Windows(31.4 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1-RC1/open.mp-win-x86.zip)[Linux(15.5 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1-RC1/open.mp-linux-x86.tar.xz)[Linux (DynSSL) \*(12.6 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v1-RC1/open.mp-linux-x86-dynssl.tar.xz)[GitHub](https://github.com/openmultiplayer/open.mp/releases/tag/v1-RC1 "View release on GitHub")

\* The DynSSL version requires libssl to be installed on your Linux distribution.

## What's Changed

-   Memory reduction. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/550](https://github.com/openmultiplayer/open.mp/pull/550)
-   Use `Span<>`, don't expose `vector<>`. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/548](https://github.com/openmultiplayer/open.mp/pull/548)
-   Fix `funcidx` in the streamer plugin. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/552](https://github.com/openmultiplayer/open.mp/pull/552)
-   In memory db by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/553](https://github.com/openmultiplayer/open.mp/pull/553)
-   Component load pr by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/554](https://github.com/openmultiplayer/open.mp/pull/554)
-   Append `.so` to plugin names. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/555](https://github.com/openmultiplayer/open.mp/pull/555)
-   CMake changes and m1/macos support by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/551](https://github.com/openmultiplayer/open.mp/pull/551)
-   Use the correct string search function. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/557](https://github.com/openmultiplayer/open.mp/pull/557)
-   command text sanity check by checking cmd length by @AmyrAhmady in [https://github.com/openmultiplayer/open.mp/pull/556](https://github.com/openmultiplayer/open.mp/pull/556)
-   Actually ignore missing `main`, like the comment says. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/560](https://github.com/openmultiplayer/open.mp/pull/560)
-   Deprecate `str_buf_addr` from PawnPlus. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/558](https://github.com/openmultiplayer/open.mp/pull/558)
-   Special-case NPCs (and localhost in general) in connection code. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/559](https://github.com/openmultiplayer/open.mp/pull/559)
-   Log SQLite queries. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/561](https://github.com/openmultiplayer/open.mp/pull/561)
-   Keep a local copy of the loaded defaults and revert to them on GMX. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/562](https://github.com/openmultiplayer/open.mp/pull/562)
-   TD crash fix. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/563](https://github.com/openmultiplayer/open.mp/pull/563)
-   Configurable http threads count. by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/564](https://github.com/openmultiplayer/open.mp/pull/564)
-   Fix GDK hooks by @Cheaterman in [https://github.com/openmultiplayer/open.mp/pull/566](https://github.com/openmultiplayer/open.mp/pull/566)
-   Player attached objects. by @ksenonadv in [https://github.com/openmultiplayer/open.mp/pull/565](https://github.com/openmultiplayer/open.mp/pull/565)
-   Check supported major version when loading components. by @Y-Less in [https://github.com/openmultiplayer/open.mp/pull/568](https://github.com/openmultiplayer/open.mp/pull/568)

v0.0.11.233124 December 2022

[Windows(31.4 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v0.0.11.2331/open.mp-win-x86.zip)[Linux(15.5 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v0.0.11.2331/open.mp-linux-x86.tar.xz)[Linux (DynSSL) \*(12.6 MB)](https://github.com/openmultiplayer/open.mp/releases/download/v0.0.11.2331/open.mp-linux-x86-dynssl.tar.xz)[GitHub](https://github.com/openmultiplayer/open.mp/releases/tag/v0.0.11.2331 "View release on GitHub")

\* The DynSSL version requires libssl to be installed on your Linux distribution.

Details will be available in [https://github.com/openmultiplayer/server-beta/releases](https://github.com/openmultiplayer/server-beta/releases)

Every release is open source. Build from source, or download directly from GitHub. [Download from GitHub](https://github.com/openmultiplayer/open.mp/releases)
