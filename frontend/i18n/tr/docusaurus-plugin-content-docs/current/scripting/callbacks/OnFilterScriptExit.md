---
title: OnFilterScriptExit
sidebar_label: OnFilterScriptExit
description: Bir filterscript unload edildiğinde tetiklenir.
tags: ["filterscript"]
---

## Açıklama

Bu geri çağırma bir filterscript unload edildiğinde tetiklenir. Sadece unload edilen filterscript içinde çalışır.

## Çalışınca Vereceği Sonuçlar

Bu geri çağırma dönüşleri ele almaz.

## Örnek

```pawn
public OnFilterScriptExit()
{
    print("\n--------------------------------------");
    print(" My filterscript unloaded");
    print("--------------------------------------\n");
    return 1;
}
```

## Bağlantılı Fonksiyonlar
