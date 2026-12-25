---
title: "Uzak Konsol (RCON)"
sidebar_label: "Uzak Konsol (RCON)"
description: Uzak sunucu yönetimi.
tags: ["server", "rcon", "administration"]
---

**Uzak Konsol**, oyun içinde olmadan ve sunucunuzda RCON komutlarını kullanabileceğiniz bir komut istemidir. 0.3b sürümünden itibaren **Uzak Konsol**, **Sunucu Tarayıcısı**'ndan kaldırıldı. Bundan sonra, aşağıda açıklandığı gibi **Uzak RCON**'a erişmek için başka bir yol kullanmanız gerekecek.

1. Bir metin düzenleyicisi açın.
2. Aşağıdaki satırı yazın: `rcon.exe IP PORT RCON-PASS` (IP/PORT/PASS'ı sunucu bilgilerinizle değiştirin)
3. Dosyayı `rcon.bat` olarak kaydedin.
4. Dosyayı `rcon.exe` dosyasının bulunduğu sunucu dizinine koyun.
5. `rcon.bat` dosyasını çalıştırın.
6. İstediğiniz komutu girin.

![Rcon konsolu](https://assets.open.mp/assets/images/server/rcon.jpg)

Not: Sunucu tarayıcısında komuttan önce `/rcon` yazmanıza gerek yoktur ve komutlar, bunu yaparsanız çalışmaz. Örneğin, sunucuyu sıfırlamak istiyorsanız sadece `gmx` yazın ve enter tuşuna basın. Bu yapmanız gereken tek şeydir. İyi oyunlar.
