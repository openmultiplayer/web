---
title: "Consola Remota (RCON)"
sidebar_label: "La consola remota (RCON)"
description: Gestionar el servidor remotamente.
tags: ["server", "rcon", "administration"]
---

La **consola remota** es una línea de comandos en la que puedes usar comandos RCON sin tener que estar en el juego o en el servidor. Desde la 0.3b la **consola remota** fue removida del **buscador de servidores**. Desde ahora tendrás que usar otra forma para acceder, explicada debajo.

1. Abre un editor de texto (puede ser VSCode, Sublime Text, o simplemente Notepad.exe).
2. Escribe allí la línea: `rcon.exe IP PUERTO CONTRASEÑA RCON` (reemplaza IP/PUERTO/CONTRASEÑA con la que corresponde en tu servidor)
3. Guarda el archivo como `rcon.bat`
4. Coloca el archivo en el directorio de tu GTA, donde `rcon.exe` esta localizado.
5. Ejecuta el archivo `rcon.bat`
6. Coloca el comando que tu quieras.

![Consola RCON](https://assets.open.mp/assets/images/server/rcon.jpg)

Nota: No hay necesidad de escribir `/rcon` antes del comando en el buscador de servidores, y los comandos no te servirán si lo haces. Por ejemplo: Si quieres reiniciar el servidor solo tipea `gmx` y presiona Enter. Eso es todo lo que tienes que hacer. Disfruta.
