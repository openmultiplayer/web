---
title: Build a server status command with the open.mp API
sidebar_label: Server status API
description: Find an open.mp or SA-MP server and display its name, player count and last known status using curl and Node.js.
tags: ["tutorial", "server", "networking"]
---

You can show a server's player count on a website or in a bot using the public server list at `https://api.open.mp`. This tutorial builds a command that prints a line like this.

```text
Example Freeroam (192.0.2.1:7777) — 12/50 players — Freeroam
```

You'll need a shell with [curl](https://curl.se/), [jq](https://jqlang.org/) and [Node.js](https://nodejs.org/) 20 or later. The API calls here need no login or API key.

## Find a server

Save a copy of the list in your working directory and inspect the first entry.

```sh
curl -fsS --max-time 15 'https://api.open.mp/servers/' -o servers.json
jq '.[0]' servers.json
```

Each entry has a name (`hn`), an address (`ip`), a player count (`pc`) and a capacity (`pm`). Use the address, including the port, to look up a server. Several servers can share a name.

To find up to five open.mp servers with free slots and no password, filter the saved list.

```sh
jq -r 'limit(5; .[] | select(.omp and (.pa == false) and .pc < .pm)
  | "\(.ip)  \(.hn)  \(.pc)/\(.pm)")' servers.json
```

## Look up one server

For a quick test, use the first address from your saved list. If the list is empty, try again later.

```sh
address=$(jq -er '.[0].ip // empty' servers.json) &&
  curl -fsS --max-time 15 "https://api.open.mp/servers/$address" |
  jq '{name: .core.hn, players: .core.pc, map: .ru.mapname, active, lastActive}'
```

The detail response is one object. The fields from the list now live under `core`, so `pc` becomes `core.pc`. Rules such as `ru.mapname` are optional.

:::note

The API returns cached data. `active` describes the last query and `lastActive` tells you when the server last responded. A missing record alone cannot tell you whether a server is offline. For a direct UDP query, see [SA-MP Query Mechanism](QueryMechanism).

:::

## Print a status line

Save this as `status.mjs`. The command checks the HTTP status and reads the body as text first because a missing server can return an empty response even with HTTP 200.

```js
async function getStatus(address) {
  const response = await fetch(`https://api.open.mp/servers/${address}`, {
    signal: AbortSignal.timeout(10000),
  });

  if (response.status === 404) return "No cached listing for this address.";
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const body = await response.text();
  if (!body.trim()) return "No cached listing for this address.";

  const { core, active, lastActive } = JSON.parse(body);
  if (!active) {
    return `${core.hn} — last seen ${lastActive ?? "at an unknown time"}`;
  }

  return `${core.hn} (${core.ip}) — ${core.pc}/${core.pm} players — ${core.gm}`;
}

const address = process.argv[2];
if (!/^([0-9]{1,3}\.){3}[0-9]{1,3}:[0-9]+$/.test(address)) {
  console.error("Usage: node status.mjs IP:PORT");
  process.exitCode = 1;
} else {
  try {
    console.log(await getStatus(address));
  } catch (error) {
    console.error("Could not read server status.", error.message);
    process.exitCode = 1;
  }
}
```

Run the command using the first listed server, or pass your own server's `IP:PORT` as the argument.

```sh
address=$(jq -er '.[0].ip // empty' servers.json) && node status.mjs "$address"
```

## Show several servers

If you only need names and player counts, use one `/servers/` response for the whole page. For rules and timestamps, fetch [`/servers/full?activeSince=1`](https://api.open.mp/servers/full?activeSince=1) once and read each entry's `core` and `ru` fields. The `activeSince` value is a number of hours. Both lists default to 8 hours.

Reuse the result across bot commands or page views. If a refresh fails, mark the previous result as stale so readers can distinguish an old player count from an empty server.

See the [HTTP API reference](https://github.com/openmultiplayer/web/blob/master/app/transports/api/README.md) for all server fields, submission formats and launcher metadata.
