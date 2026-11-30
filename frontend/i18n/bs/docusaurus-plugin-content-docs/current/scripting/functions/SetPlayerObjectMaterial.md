---
title: SetPlayerObjectMaterial
sidebar_label: SetPlayerObjectMaterial
description: Zamijeni teksturu player-objekta sa teksturom drugog modela u igri.
tags: ["player", "object", "playerobject"]
---

## Deskripcija

Zamijeni teksturu player-objekta sa teksturom drugog modela u igri.

| Ime           | Deskripcija                                                                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| playerid      | ID igrača za kojeg je objekat povezan/asociran.                                                                                                  |
| objectid      | ID objekta za zamijeniti teksturu.                                                                                                               |
| materialindex | Index materijala na objektu za zamijeniti (od 0 do 15)                                                                                           |
| modelid       | ID modela na kome se nalazi zamjenska tekstura. Koristite 0 za alfa. Koristite -1 za promjenu boje materijala bez mijenjanja postojeće teksture. |
| txdname       | Ime txd fatoteke koja sadrži zamjensku teksturu (koristi "none" ako nije potrebno)                                                               |
| texturename   | Ime [teksture](https://models.open.mp/?cat=textures) za koristiti kao zamjensku (koristi "none" ako nije potrebno)                               |
| materialcolor | Boja objekta za postaviti, kao cijeli broj ili hex u **ARGB formatu**. Korištenjem **0** čuva trenutnu boju materijala.                          |

## Returns

Ova funkcija ne returna (vraća) nikakve posebne vrijednosti.

## Primjeri

```pawn
public OnPlayerCommandText(playerid, cmdtext[])
{
    if (!strcmp(cmdtext, "/objmat", true))
    {
        new
            Float:X, Float:Y, Float:Z,
            myObject;

        GetPlayerPos(playerid, X, Y, Z);
        myObject = CreatePlayerObject(playerid, 19371, X, Y, Z + 0.5, 0.0, 0.0, 0.0, 300.0);
        SetPlayerObjectMaterial(playerid, myObject, 0, 19341, "egg_texts", "easter_egg01", 0xFFFFFFFF);
        // Mijenja teksturu našeg player-objekta sa teksturom modela 19341
        return 1;
    }
    return 0;
}
```

## Dobro je znati

:::note

Vertex (vrhovno) osvjetljenje objekta će nestati ako se promijeni boja materijala.

:::

:::warning

MORAŠ koristiti **ARGB** format boje, ne RGBA kao u client porukama itd.

:::

## Srodne Funkcije

- [SetObjectMaterial](SetObjectMaterial): Zamijeni teksturu objekta sa teksturom drugog modela iz igre.

## Filterskripte koje podržavaju teksturisanje/text

- [Ultimate Creator](https://github.com/NexiusTailer/Ultimate-Creator) od Nexius
- [Fusez's Map Editor](https://github.com/fusez/Map-Editor-V3) od RedFusion
- [Texture Studio](https://github.com/Pottus/Texture-Studio) od Pottus
