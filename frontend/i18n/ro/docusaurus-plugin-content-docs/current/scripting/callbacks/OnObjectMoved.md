---
title: OnObjectMoved
sidebar_label: OnObjectMoved
description: Acest callback este apelat atunci când un obiect este mutat după MoveObject (când se oprește din mișcare).
tags: ["object"]
---

## Descriere

Acest callback este apelat atunci când un obiect este mutat după MoveObject (când se oprește din mișcare).

| Nume     | Descriere                          |
| -------- | ---------------------------------- |
| objectid | ID-ul obiectului care a fost mutat |

## Returnări

Acest callback nu se ocupă de returnări.

Este întotdeauna numit primul în filterscript-uri.

## Exemple

```pawn
public OnObjectMoved(objectid)
{
    printf("Obiectul %d s-a terminat de mutat.", objectid);
    return 1;
}
```

## Bine de știut

:::note

SetObjectPos nu funcționează atunci când este utilizat în acest callback. Pentru a o repara, recreați obiectul.

:::

## Funcții similare

- [MoveObject](../functions/MoveObject): Mișcă un obiect.
- [MovePlayerObject](../functions/MovePlayerObject): Mutați un obiect de jucător.
- [IsObjectMoving](../functions/IsObjectMoving): Verificați dacă obiectul se mișcă.
- [StopObject](../functions/StopObject): Opriți mișcarea unui obiect.
- [OnPlayerObjectMoved](OnPlayerObjectMoved): Apelat atunci când un obiect de jucător se oprește în mișcare.
