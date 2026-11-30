---
title: "Keywords: Operators"
sidebar_label: "Keywords: Operators"
tags: ["pawn", "language"]
---

## `char`

ibabalik ng char ang bilang ng mga cell na kinakailangan upang hawakan ang ibinigay na bilang ng mga character sa isang naka-pack na string. I.e. ang bilang ng mga 4-byte na cell na kinakailangan upang humawak ng isang naibigay na bilang ng mga byte. Halimbawa:

```pawn
4 char
```

Returns 1.

```pawn
3 char
```

Returns 1 (Hindi pwedeng 3/4 ang variable).

```pawn
256 char
```

Returns 64 (256 divided by 4).

Ito ay karaniwang ginagamit sa mga variable na deklarasyon.

```pawn
new
    someVar[40 char];
```

Gagawa ng isang array ng 10 cells na malaki.

Para sa karagdagang impormasyon sa naka-pack na mga string basahin ang pawn-lang.pdf.

## `defined`

Sinusuri kung mayroong isang simbolo. Karaniwang ginagamit sa #if statements:

```pawn
new
    someVar = 5;
#if defined someVar
    printf("%d", someVar);
#else
    #error The variable 'someVar' isn't defined
#endif
```

Karamihan sa mga karaniwang ginagamit ito upang suriin kung ang isang tumutukoy ay tinukoy at makabuo ng code nang naaayon:

```pawn
#define FILTERSCRIPT

#if defined FILTERSCRIPT

public OnFilterScriptInit()
{
    return 1;
}

#else

public OnGameModeInit()
{
    return 1;
}

#endif
```

## `sizeof`

Ibinabalik ang laki sa ELEMENTS ng isang array:

```pawn
new
    someVar[10];
printf("%d", sizeof (someVar));
```

Output:

```pawn
10
```

At:

```pawn
new
    someVar[2][10];
printf("%d %d", sizeof (someVar), sizeof (someVar[]));
```

Gives:

```pawn
2 10
```

## `state`

Muli ito ay nauugnay sa PAWN autonoma code at sa gayon ay hindi saklaw dito.

## `tagof`

Nagbabalik ito ng isang numero na kumakatawan sa tag ng isang variable:

```pawn
new
    someVar,
    Float:someFloat;
printf("%d %d", tagof (someVar), tagof (someFloat));
```

Gives:

```pawn
-./,),(-*,( -1073741820
```

Alin ang isang bahagyang bug ngunit karaniwang nangangahulugang:

```pawn
0x80000000 0xC0000004
```

Upang suriin, halimbawa, kung ang isang variable ay isang float (na may tag na 'Float:'):

```pawn
new Float: fValue = 6.9;

new tag = tagof (fValue);

if (tag == tagof (Float:))
{
    print("float");
}
else
{
    print("not a float");
}
```
