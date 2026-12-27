---
title: flength
sidebar_label: flength
description: Returns the length of a file.
tags: ["file management"]
---

## คำอธิบาย

Returns the length of a file.

| Name        | Description                                                  |
| ----------- | ------------------------------------------------------------ |
| File:handle | The file handle returned by [fopen](fopen) or [ftemp](ftemp) |

## ส่งคืน

The length of a file, in bytes.

## ตัวอย่าง

```pawn
// Open "file.txt" in "read only" mode
new File:handle = fopen("file.txt", io_read);

// If "file.txt" is open
if (handle)
{
    // Success

    // Print the size oin bytes of "file.txt"
    printf("File size: %d", flength(handle));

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
