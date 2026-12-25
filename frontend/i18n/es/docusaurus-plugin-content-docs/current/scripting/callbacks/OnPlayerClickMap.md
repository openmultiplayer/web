---
title: OnPlayerClickMap
description: OnPlayerClickMap se llama cuando un jugador pone un objetivo/marca en el mapa del menú de pausa (usando click derecho).
tags: ["player"]
---

## Descripción

OnPlayerClickMap se llama cuando un jugador pone un objetivo/marca en el mapa del menú de pausa (usando click derecho).

| Nombre   | Descripción                                                            |
| -------- | ---------------------------------------------------------------------- |
| playerid | El ID del jugador que puso un objetivo/marcador en el mapa.            |
| Float:fX | La coordenada X donde el jugador clickeó.                              |
| Float:fY | La coordenada Y donde el jugador clickeó.                              |
| Float:fZ | La coordenada Z donde el jugador clickeó (impreciso - ver nota abajo). |

## Devoluciones

**1** - Prevendrá a otros filterscripts de recibir este callback.

**0** - Indica que este callback será pasado al siguiente filterscript.

Siempre se llama primero en filterscripts.

## Ejemplos

```pawn
public OnPlayerClickMap(playerid, Float:fX, Float:fY, Float:fZ)
{
    SetPlayerPosFindZ(playerid, fX, fY, fZ);
    return 1;
}
```

## Conviene saber

:::note

- Como dice el nombre del callback, sólo se llama cuando el jugador hace click para marcar el punto y no cuando presiona la tecla.
- El valor Z devuelto será 0 (inválido) si el área clickeada en el mapa está muy lejos del jugador; usá los plugins [MapAndreas](https://github.com/philip1337/samp-plugin-mapandreas) o [ColAndreas](https://github.com/Pottus/ColAndreas) para recibir una coordenada Z más precisa.

:::

## Funciones Relacionadas

Las siguientes funciones pueden ser útiles, ya que están relacionadas de alguna forma u otra con OnPlayerClickMap:

- GetPlayerPos: Obtiene la posicion en el mapa de un jugador.
- SetPlayerPos: Setea la posicion en el mapa de un jugador.
- SetPlayerPosFindZ: Cambia la posición en el mapa de un jugador en el punto de colisión más cercano al suelo.
