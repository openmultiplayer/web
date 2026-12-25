---
title: AddSimpleModel
sidebar_label: AddSimpleModel
description: Dodaje novi prilagođen/custom prost model objekta za preuzimanje.
tags: ["custom model", "simple model"]
---

:::warning

Ova funkcija je dodana u SA-MP 0.3.DL R1 i ne radi u nižim verzijama!

:::

## Deskripcija

Dodaje novi prilagođen/custom prost [model objekta](CreateObject) za preuzimanje. Fajlovi modela će biti pohranjeni u igračevim: `Documents\GTA San Andreas User Files\SAMP\cache` ispod Server IP i Port foldera u [CRC](https://en.wikipedia.org/wiki/Cyclic_redundancy_check)-formi imena fajla.

| Ime          | Deskripcija                                                                                                                                                    |
| ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| virtualworld | [ID virtualnog svijeta](SetPlayerVirtualWorld) za kojeg će model biti dostupan, koristi -1 za sve svjetove.                                                    |
| baseid       | The base [object model ID](https://models.open.mp/?cat=objects) to use (original object to use when download is failed).                                       |
| newid        | Novi skin model ID između -1000 i -30000 (29000 slotova) da bi se kasnije koristio sa [CreateObject](CreateObject) i [CreatePlayerObject](CreatePlayerObject). |
| dffname      | Ime **.dff** collision modela fajla koji se nalazi u '`models`' server folderu po zadanim postavkama (artpath postavka).                                       |
| txdname      | Ime **.txd** texture modela fajla koji se nalazi u '`models`' server folderu po zadanim postavkama (artpath postavka).                                         |

## Returns

**1**: Funkcija uspješno izvršena.

**0**: Funkcija neuspješno izvršena.

## Primjeri

```pawn
public OnGameModeInit()
{
    AddSimpleModel(-1, 19379, -2000, "wallzzz.dff", "wallzzz.txd");
    return 1;
}
```

## Dobro je znati

:::note

- **useartwork** mora biti omogućen (u server settings) da bi ovo radilo.
- Kada je `virtualworld` postavljen, modeli će se preuzimati kada igrač uđe u određeni svijet

:::

:::warning

Trenutno ne postoje nikakva ograničenja o pozivanju ove funkcije, ali budite oprezni jer ako ih ne koristite unutar [OnFilterScriptInit](../callbacks/OnFilterScriptInit)/[OnGameModeInit](../callbacks/OnGameModeInit), riskirate da neki igrači, koji su već na server, možda ne preuzmu modele.

:::

## Srodne Funkcije

- [AddSimpleModelTimed](AddSimpleModelTimed): Dodaje novi prilagođen/custom prost model objekta za preuzimanje.
- [OnPlayerFinishedDownloading](../callbacks/OnPlayerFinishedDownloading): Pozvano kada igrač dovrši preuzimanje prilagođenih/custom modela.
