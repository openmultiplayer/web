---
title: OnVehicleStreamIn
sidebar_label: OnVehicleStreamIn
description: يتم استدعاء هذا الاستدعاء أو الكال باك عند تدفق سيارة بواسطة كلاينت اللاعب
tags: ["vehicle"]
---

<div dir="rtl" style={{ textAlign: "right" }}>

## الوصف

يتم استدعاء هذا الاستدعاء أو الكال باك عند تدفق سيارة بواسطة كلاينت اللاعب

| الوصف       | الإسم                              |
| ----------- | ---------------------------------- |
| vehicleid   | ايدي السيارة الذي تم تدفقها للاعب. |
| forplayerid | هوية اللاعب الذي قام بتدفق السيارة |

## Returns

دائمًا يتم استدعاؤه أولاً في الفلترسكربتات.

## أمثلة

</div>

```pawn
public OnVehicleStreamIn(vehicleid, forplayerid)
{
    new string[32];
    format(string, sizeof(string), "You can now see vehicle %d.", vehicleid);
    SendClientMessage(forplayerid, 0xFFFFFFFF, string);
    return 1;
}
```

<div dir="rtl" style={{ textAlign: "right" }}>

## من المفيد معرفته

<NoteNPCCallbacks />

## الاستدعاءات او كالباكات ذات الصلة

قد تكون الاستدعاءات التالية مفيدة، حيث أنها ذات صلة بهذا الاستدعاء بطريقة أو بأخرى.

- [OnVehicleStreamOut](OnVehicleStreamOut): يتم استدعاؤه عندما يتم تدفق السبارة خارج كلاينت اللاعب.
- [OnPlayerStreamIn](OnPlayerStreamIn): يتم استدعاؤه عندما يتم تدفق لاعب آخر إلى كلاينت اللاعب.
- [OnPlayerStreamOut](OnPlayerStreamOut): يتم استدعاؤه عندما يتم تدفق لاعب آخر خارج كلاينت اللاعب.

</div>
