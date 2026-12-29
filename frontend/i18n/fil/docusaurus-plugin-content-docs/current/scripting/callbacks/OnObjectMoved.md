---
title: OnObjectMoved
sidebar_label: OnObjectMoved
description: This callback is called when an object is moved after MoveObject (when it stops moving).
tags: ["object"]
---

## Deskripsyon

Ang callback na ito ay itinatawag kapag ang object ay iginalaw pagkatapos ang MoveObject (kapag natapos na itong gumalaw).

| Pangalan | Deskripsyon                  |
| -------- | ---------------------------- |
| objectid | Ang ID ng object na iginalaw |

## Returns

Hindi nag rereturn ang callback na ito.

Palagi itong tinatawag una sa mga filterscripts.

## Mga Halimbawa

```pawn
public OnObjectMoved(objectid)
{
    printf("Ang object id %d ay natapos nang gumalaw.", objectid);
    return 1;
}
```

## Mabuting malaman

:::note

Ang SetObjectPos ay hindi gumagana kapag ginamit sa callback na ito. Upang ito'y maayos, gawin muli o i-recreate ang object.

:::

## Mga Kaugnay na Functions

- [MoveObject](../functions/MoveObject): Galawin ang isang Object.
- [MovePlayerObject](../functions/MovePlayerObject): Galawin ang isang player Object.
- [IsObjectMoving](../functions/IsObjectMoving): Tignan kapag ang object ay gumagalaw.
- [StopObject](../functions/StopObject): Tigilan ang isang object sa paggalaw.
- [OnPlayerObjectMoved](OnPlayerObjectMoved): Itinatawag kapag ang isang player object ay tumigil sa paggalaw.
