---
title: "Consolă la distanță (RCON)"
sidebar_label: "Consolă la distanță (RCON)"
description: Administrare server de la distanță.
tags: ["server", "rcon", "administration"]
---

**Remote Console** este un prompt de comandă în care puteți utiliza comenzile RCON fără a fi nevoie să fiți în joc și pe server. De la 0.3b, **consola de la distanță** a fost eliminată din **browserul serverului**. De acum înainte va trebui să utilizați un alt mod de a accesa **Remote RCON**, așa cum se explică mai jos.

1. Deschideți un editor de text.
2. Scrieți în rândul următor: `rcon.exe IP PORT RCON-PASS` (Înlocuiți IP / PORT / PASS cu detaliile serverului)
3. Saveți fișierul ca `rcon.bat`
4. Introduceți fișierul în directorul GTA unde se află `rcon.exe`.
5. Executa `rcon.bat`
6. Introduceți comanda care vă place.

![Consola RCON](https://assets.open.mp/assets/images/server/rcon.jpg)

Notă: Nu este necesar să tastați `/rcon` înainte de comandă în browserul serverului și comenzile nu vor funcționa dacă faceți acest lucru. De exemplu, dacă doriți să resetați serverul, tastați doar `gmx` și apăsați Enter. Asta este tot ce trebuie să faci. Bucurați-vă
