---
title: OnPlayerGiveDamageActor
sidebar_label: OnPlayerGiveDamageActor
description: Bu geri çağırma, bir oyuncu bir NPC'ye hasar verdiğinde çağırılır.
tags: ["player", "actor"]
---

<VersionWarnTR name='callback' version='SA-MP 0.3.7' />

## Açıklama

Bu geri çağırma, bir oyuncu bir NPC'ye hasar verdiğinde çağırılır.

| Parametre       | Açıklama                                        |
| --------------- | ----------------------------------------------- |
| playerid        | Hasar veren oyuncunun ID'si.                    |
| damaged_actorid | Hasar alan NPC'nin ID'si.                       |
| Float:amount    | Hasar alan NPC'nin kaybettiği can/zırh miktarı. |
| WEAPON:weaponid | Hasarın sebebi.                                 |
| bodypart        | Hasarın isabet ettiği vücut bölümü.             |

## Çalışınca Vereceği Sonuçlar

**1**- Geri çağırma diğer filterscriptlerde çağırılmayacak.

**0** - Geri çağırma diğer filterscriptlerde de çağırılacak.

Her zaman ilk önce filterscriptlerde çağırılır, yani 1 değerini döndürmek diğer filterscriptlerin bu geri çağırmayı görmesini engeller.

## Örnek

```pawn
public OnPlayerGiveDamageActor(playerid, damaged_actorid, Float:amount, WEAPON:weaponid, bodypart)
{
    new string[128], attacker[MAX_PLAYER_NAME];
    new weaponname[24];
    GetPlayerName(playerid, attacker, sizeof (attacker));
    GetWeaponName(weaponid, weaponname, sizeof (weaponname));

	format(string, sizeof(string), "%s, %i ID'li NPC'ye %s'i kullanarak %0.f miktarında hasar verdi.", attacker, damaged_actorid, weaponname, amount);
    SendClientMessageToAll(0xFFFFFFFF, string);
    return 1;
}
```

## Bilmekte fayda var

:::note

Bu fonksiyon hasar almayan NPC'lerde çağırılmaz, (NPC'ler varsayılan olarak hasar almazlar.) [SetActorInvulnerable](../functions/SetActorInvulnerable) fonksiyonuna bakın.

:::

## Bağlantılı Fonksiyonlar

- [CreateActor](../functions/CreateActor): Aktör oluşturma (statik NPC).
- [SetActorInvulnerable](../functions/SetActorInvulnerable): Aktörün dokunulmazlığını düzenleme.
- [SetActorHealth](../functions/SetActorHealth): Aktörün can değerini düzenleme.
- [GetActorHealth](../functions/GetActorHealth): Aktörün can değerini kontrol etme.
- [IsActorInvulnerable](../functions/IsActorInvulnerable): Aktörün dokunulmazlığını kontrol etme.
- [IsValidActor](../functions/IsValidActor): Aktörün oluşturulup oluşturulmadığını kontrol etme.

## Bağlantılı Geri Çağırmalar

- [OnActorStreamOut](OnActorStreamOut): Bu callback, bir aktör oyuncunun akış alanından ayrıldığında tetiklenir.
- [OnPlayerStreamIn](OnPlayerStreamIn): Bu fonksiyon, bir oyuncu başka bir oyuncunun streamer bölgesinde yayınlandığında çağrılır.
