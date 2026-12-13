---
title: OnFilterScriptInit
sidebar_label: OnFilterScriptInit
description: Bu geri çağırma bir filterscript çalıştırıldığında tetiklenir (yüklendiğinde).
tags: ["filterscript"]
---

## Açıklama

Bu geri çağırma bir filterscript çalıştırıldığında tetiklenir (yüklendiğinde). Sadece çalıştırılan filterscript içinde çalışır.

## Çalışınca Vereceği Sonuçlar

Bu geri çağırma dönüşleri ele almaz.

## Örnek

```pawn
public OnFilterScriptInit()
{
    print("\n--------------------------------------");
    print("The filterscript is loaded.");
    print("--------------------------------------\n");
    return 1;
}
```

## Bağlantılı Fonksiyonlar
