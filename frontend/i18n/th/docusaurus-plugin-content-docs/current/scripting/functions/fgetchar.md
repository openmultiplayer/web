---
title: fgetchar
sidebar_label: fgetchar
description: Reads a single character from a file.
tags: ["file management"]
---

## คำอธิบาย

Reads a single character from a file.

| Name        | Description                                                      |
| ----------- | ---------------------------------------------------------------- |
| File:handle | The file handle to use; returned by [fopen](fopen).              |
| value       | This parameter has no use, just keep it "0".                     |
| bool:utf8   | If true, read a character as UTF-8, otherwise as extended ASCII. |

## ส่งคืน

If succeed, it returns the extended ASCII or UTF-8 value of the character at the current position in the file, otherwise EOF (end of file).

## ตัวอย่าง

```pawn
// Open "file.txt" in "read only" mode
new File:handle = fopen("file.txt", io_read),

    // Declare "g_char"
    g_char;

// Check, if "file.txt" is open
if (handle)
{
    // Read all characters, while ignoring UTF-8.
    while ((g_char = fgetchar(handle, 0, false)) != EOF)
    {
        // Print the character
        printf("[ \"file.txt\" ] 0x%x", g_char);
    }

    // Close "file.txt"
    fclose(handle);
}
else
{
    // Error
    print("Failed to open \"file.txt\".");
}
```

## ควรรู้

:::warning

Using an **invalid handle** will crash your server! Get a **valid handle** by using [fopen](fopen) or [ftemp](ftemp).

:::

## ฟังก์ชั่นที่เกี่ยวข้องกัน

- [fopen](fopen): Open a file.
- [fclose](fclose): Close a file.
- [ftemp](ftemp): Create a temporary file stream.
- [fremove](fremove): Remove a file.
- [fwrite](fwrite): Write to a file.
- [fread](fread): Read a file.
- [fputchar](fputchar): Put a character in a file.
- [fgetchar](fgetchar): Get a character from a file.
- [fblockwrite](fblockwrite): Write blocks of data into a file.
- [fblockread](fblockread): Read blocks of data from a file.
- [fseek](fseek): Jump to a specific character in a file.
- [flength](flength): Get the file length.
- [fexist](fexist): Check, if a file exists.
- [fmatch](fmatch): Check, if patterns with a file name matches.
