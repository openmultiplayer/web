---
title: "Server variable system | open.mp"
description: "The server variable system (put short, SVar) is a new way of creating server variables in an efficient dynamically created method globally."
canonical: https://open.mp/docs/tutorials/servervariablesystem
language: en
---

# Server variable system

The **server variable system** (put short, **SVar**) is a new way of creating global server variables efficient and dynamically, meaning that they can be used in server's gamemode and filterscripts at the same time.

They are similar to [PVars](https://open.mp/docs/tutorials/perplayervariablesystem), but are not tied to a player ID.

**warning**

This system was introduced in SA-MP 0.3.7 R2-1 and will not work in earlier versions!

**note**

The SVar system is the same as the PVars, although the variables created are server-wide, not attached to any player ID, and persist through gamemode changes.

## Advantages

-   SVars can be shared/accessed across gamemode scripts and filterscripts.
    
-   You can easily enumerate and print/store the SVar list. This makes debugging easier.
    
-   Even if a SVar hasn't been created, it still will return a default value of 0.
    
-   SVars can hold very large strings using dynamically allocated memory.
    
-   You can Set, Get, Create SVars ingame.
    

## Drawbacks

-   SVars are several times slower than regular variables. It is generally more favorable to trade in memory for speed, rather than the other way round.

## Related Functions

-   [SetSVarInt](https://open.mp/docs/scripting/functions/SetSVarInt): set an integer for a server variable.
-   [GetSVarInt](https://open.mp/docs/scripting/functions/GetSVarInt): get the previously set integer from a server variable.
-   [SetSVarString](https://open.mp/docs/scripting/functions/SetSVarString): set a string for a server variable.
-   [GetSVarString](https://open.mp/docs/scripting/functions/GetSVarString): get the previously set string from a server variable.
-   [SetSVarFloat](https://open.mp/docs/scripting/functions/SetSVarFloat): set a float for a server variable.
-   [GetSVarFloat](https://open.mp/docs/scripting/functions/GetSVarFloat): get the previously set float from a server variable
-   [DeleteSVar](https://open.mp/docs/scripting/functions/DeleteSVar): delete a server variable.
-   [GetSVarsUpperIndex](https://open.mp/docs/scripting/functions/GetSVarsUpperIndex): each SVar has an index or 'id', this returns the highest one.
-   [GetSVarNameAtIndex](https://open.mp/docs/scripting/functions/GetSVarNameAtIndex): get the server variable's name from its index.
-   [GetSVarType](https://open.mp/docs/scripting/functions/GetSVarType): get the [type](https://open.mp/docs/scripting/resources/svartypes) of the server variable.
