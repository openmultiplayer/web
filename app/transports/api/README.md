# open.mp HTTP API

Use `https://api.open.mp` to read the server list, look up a game server or get launcher metadata. The requests below work without an account or API key. For a working Node.js example, see [Build a server status command](../../../frontend/docs/tutorials/ServerAPI.md).

## Read the server list

Try this in a shell with [curl](https://curl.se/) and [jq](https://jqlang.org/). It prints the first five servers and their player counts.

```sh
curl -fsS --max-time 15 'https://api.open.mp/servers/' |
  jq '.[:5][] | {address: .ip, name: .hn, players: .pc, capacity: .pm}'
```

| Request | Response |
| --- | --- |
| [`GET /servers/`](https://api.open.mp/servers/) | JSON array of compact server records. Use this for a server browser. |
| [`GET /servers/full`](https://api.open.mp/servers/full) | JSON array of detailed records. Use this when you need rules or timestamps for many servers. |
| `GET /servers/{address}` | One detailed record. Replace `{address}` with the exact `ip` value from the list, including the port. |

Both list routes accept `activeSince` in **whole hours**. For example, [`/servers/full?activeSince=1`](https://api.open.mp/servers/full?activeSince=1) returns cached servers whose `lastActive` falls within the past hour. The default is 8 hours. A wider window only includes records still in the cache.

The API reads a snapshot. A server can appear in the list even if its latest query failed. If you need to check a server directly, see the [SA-MP query protocol](../../../frontend/docs/tutorials/QueryMechanism.md).

### Compact record

A sample entry in `GET /servers/` looks like this.

```json
{
  "ip": "192.0.2.1:7777",
  "hn": "Example Freeroam",
  "pc": 12,
  "pm": 50,
  "gm": "Freeroam",
  "la": "English",
  "pa": false,
  "vn": "0.3.7-R2",
  "omp": false,
  "pr": false
}
```

| Key | Type | Meaning |
| --- | --- | --- |
| `ip` | string | Server address including the port |
| `hn` | string | Server name |
| `pc`, `pm` | number | Reported player count and maximum players |
| `gm`, `la` | string | Game mode and language |
| `pa` | boolean | Whether players need a password |
| `vn` | string | Version reported by the game server |
| `omp` | boolean | Whether the server runs open.mp |
| `pr` | boolean | Whether the server is an open.mp partner |

### Detailed record

The detailed routes put the entire compact record under `core`. Read `server.core.pc` for the player count and `server.ru?.mapname` for the map name in JavaScript.

| Key | Meaning |
| --- | --- |
| `ip`, `dm` | Address and optional domain. `dm` can be `null`. |
| `core` | Compact record described above |
| `ru` | Optional map of rule names to **string** values, including numeric values such as weather |
| `active`, `pending` | Whether the last query succeeded and whether the listing is pending |
| `lastUpdated`, `lastActive` | RFC 3339 timestamps for the last record update and last successful query. `lastActive` can be `null`. |
| `description`, `banner` | Description and banner URL. Either can be `null`. |
| `extra` | Optional object with any of `discord`, `logo`, `bannerLight` and `bannerDark` |

Treat names, rules and links as content supplied by server owners. Render text as text and validate URLs before displaying links.

## Submit a server

`POST /servers/` asks the backend to query a game server and save its listing. Only submit a server you manage. Use one of these request formats, replacing the example address with your own.

| Content-Type | Request body |
| --- | --- |
| `application/json` | `{"ip":"192.0.2.1:7777"}` |
| `application/x-www-form-urlencoded` | `address=192.0.2.1%3A7777` |

The [address parser](../../resources/server/address.go) defaults to port `7777` and accepts explicit ports from `1024` through `49152`. On success the handler returns the queried server as a detailed record. New entries start pending, so a successful submission does not guarantee immediate visibility in the cached list.

## Other public reads

| Request | Response |
| --- | --- |
| [`GET /launcher`](https://api.open.mp/launcher) | Launcher metadata. Use the `versions` object, whose keys are numeric strings. The top-level download fields are deprecated. |
| [`GET /version`](https://api.open.mp/version) | Backend build version as `{"version":"..."}`. The string can be empty. |
| [`GET /0.3.7/internet`](https://api.open.mp/0.3.7/internet) | Legacy plain-text list, one address per line. Its `activeSince` default is 3 hours. |

## Handle errors

- **Empty list** — `[]` is a valid response when no cached records match the time window.
- **Missing details** — a lookup can return HTTP 200 with an empty body. Check for an empty body before parsing JSON. Treat a missing record as unknown status.
- **400 on submission** — check the exact content type, field name and port. **404 on submission** means the query did not find a game server at that address.
- **5xx or timeout** — keep the last successful result labelled with its timestamp and retry later. Avoid sending a request per player or per page view.

Error responses may include `error`, `message` and `suggested`. Check the status before decoding the body because some errors are plain text.

The [router](api.go), [server handlers](servers/) and [response types](../../resources/server/model.go) define these endpoints. Account management and administrative operations are outside this guide.
