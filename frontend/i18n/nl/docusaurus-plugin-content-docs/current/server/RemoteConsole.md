---
title: "Remote Console (RCON)"
sidebar_label: "Remote Console (RCON)"
description: Remote serveradministratie.
tags: ["server", "rcon", "administration"]
---

De **Remote Console** is een command prompt waarmee je RCON-commands kunt uitvoeren zonder in-game op je server te zitten. Sinds 0.3b is de **Remote Console** uit de **Server Browser** verwijderd. Vanaf dat moment moet je op een andere manier **Remote RCON** benaderen, zoals hieronder uitgelegd.

1. Open een teksteditor.
2. Schrijf de volgende regel: `rcon.exe IP PORT RCON-PASS` (vervang IP/PORT/PASS door je serverdetails)
3. Sla het bestand op als `rcon.bat`
4. Plaats het bestand in je GTA-map waar `rcon.exe` staat.
5. Voer `rcon.bat` uit
6. Voer de gewenste command in.

![Rcon console](https://assets.open.mp/assets/images/server/rcon.jpg)

Opmerking: Je hoeft in de serverbrowser geen `/rcon` voor de command te typen; commands werken dan juist niet. Wil je bijvoorbeeld de server resetten, typ dan gewoon `gmx` en druk op Enter. Meer is er niet voor nodig. Veel plezier!
