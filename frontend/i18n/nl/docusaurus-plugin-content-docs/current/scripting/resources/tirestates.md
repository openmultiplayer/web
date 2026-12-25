---
title: "Bandenstatussen"
sidebar_label: "Bandenstatussen"
description: Bits per band en statuswaarden.
tags: ["vehicle", "damage"]
---

:::note

Gebruikt door [GetVehicleDamageStatus](../functions/GetVehicleDamageStatus) en [UpdateVehicleDamageStatus](../functions/UpdateVehicleDamageStatus).

:::

4‑wielers: 1 nibble (4 bits) voor BR/FR/BL/FL; 2‑wielers: 2 bits (achter/voor). Bit = 1 is lek, 0 is intact. Zie [Tire States](/docs/scripting/resources/tirestates) voor visuele tabellen/voorbeelden.

## Zie ook

- [Voertuig bandenstatus](vehicle-tire-status)
