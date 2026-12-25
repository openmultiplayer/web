---
title: Modos de Arquivo
sidebar_label: Modos de Arquivo
description: Os modos para abrir o arquivo.
tags: ["file management"]
---

:::note

Esses modos de arquivo são usados por [fopen](../functions/fopen).

:::

| Mode         | Description                                                                                |
| ------------ | ------------------------------------------------------------------------------------------ |
| io_read      | Lê do arquivo.                                                                             |
| io_write     | Escreve no arquivo, ou cria o arquivo se ele não existir. Apaga todo o conteúdo existente. |
| io_readwrite | Lê o arquivo ou o cria se ele ainda não existir.                                           |
| io_append    | Anexa (adiciona) ao arquivo, apenas escrita. Se o arquivo não existir, ele é criado.       |
