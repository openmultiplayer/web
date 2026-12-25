---
title: RedirectDownload
sidebar_label: RedirectDownload
description: Preusmjerite preuzimanje prilagođenog AddCharModel ili AddSimpleModel uređaja na određenu HTTP web stranicu.
tags: ["custom model", "custom skin", "simple model"]
---

:::warning

Ova funkcija je dodana u SA-MP 0.3.DL R1 i ne radi u nižim verzijama!

:::

## Deskripcija

Preusmjerite preuzimanje prilagođenog [AddCharModel](AddCharModel) ili [AddSimpleModel](AddSimpleModel) uređaja na određenu HTTP web stranicu.

## Parameters

| Ime      | Deskripcija                                                 |
| -------- | ----------------------------------------------------------- |
| playerid | ID igrača koji je zatražio preuzimanje prilagođenih modela. |
| url[]    | URL za preusmjeravanje preuzimanja.                         |

## Return Values

- **1**: Funkcija uspješno izvršena.
- **0**: Funkcija neuspješno izvršena.

## Primjer upotrebe iz dl_redirect filterskripte

```pawn
new baseurl[] = "https://assets.open.mp";

public OnPlayerRequestDownload(playerid, type, crc)
{
    if (!IsPlayerConnected(playerid))
    {
        return 0;
    }

    new
        fullURL[256],
        fileName[64],
        foundFileName = 0;

    if (type == DOWNLOAD_REQUEST_TEXTURE_FILE)
    {
        foundFileName = FindTextureFileNameFromCRC(crc, fileName, sizeof fileName);
    }
    else if (type == DOWNLOAD_REQUEST_MODEL_FILE)
    {
        foundFileName = FindModelFileNameFromCRC(crc, fileName, sizeof fileName);
    }

    if (foundFileName)
    {
        format(fullURL, sizeof fullURL, "%s/%s", baseurl, fileName);
        RedirectDownload(playerid, fullURL);
    }

    return 0;
}
```

## Srodne Funkcije

- [AddCharModel](AddCharModel): Dodaje novi prilagođeni model za preuzeti.
- [AddSimpleModel](AddSimpleModel): Dodaje novi prilagođeni model objekta za preuzeti.
- [AddSimpleModelTimed](AddSimpleModelTimed): Dodaje novi prilagođeni model objekta za preuzeti.
- [OnPlayerFinishedDownloading](../callbacks/OnPlayerFinishedDownloading): Pozvano kada igrač dovrši preuzimanje prilagođenih modela.
