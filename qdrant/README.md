<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="Qdrant for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://qdrant.tech"><img src="https://img.shields.io/badge/Upstream-Qdrant-DC244C?style=for-the-badge&logo=rust&logoColor=white" alt="Upstream Qdrant" height="36"></a>&nbsp;
  <a href="https://hub.docker.com/r/qdrant/qdrant"><img src="https://img.shields.io/badge/Image-qdrant%2Fqdrant-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>Qdrant</b>, the vector database
that many RAG and semantic search setups run on. It uses the <b>official</b>
<code>qdrant/qdrant</code> image, keeps both the storage and the snapshots folder in appdata
and has fields for an API key.
</p>

<br>

<p align="center">
Maintained solo, in whatever spare time there is. Questions, bugs, ideas and feature requests via <a href="https://github.com/junkerderprovinz/unraid-apps/issues">GitHub issues</a>. If it's useful to you, a coffee is always welcome.
</p>

<p align="center">
  <a href="https://buymeacoffee.com/junkerderprovinz"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(-23.082,-20.153,888.064,285.606))" alt="Buy me a coffee" width="168.773" height="54.278"></a>
  &nbsp;
  <a href="https://www.paypal.com/donate/?hosted_button_id=76FVV52TKXTUS"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(890.818,-20.153,888.064,285.606))" alt="PayPal" width="168.773" height="54.278"></a>
  &nbsp;
  <a href="https://junkerderprovinz.github.io/junkerderprovinz/"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(1804.718,-20.153,888.064,285.606))" alt="Donate with crypto" width="168.773" height="54.278"></a>
</p>

<br>

## Table of Contents

1. [What is this?](#1-what-is-this)
2. [What this template adds](#2-what-this-template-adds)
3. [Quick Start on Unraid](#3-quick-start-on-unraid)
4. [The API key](#4-the-api-key)
5. [Connecting a client](#5-connecting-a-client)
6. [Configuration](#6-configuration)
7. [Snapshots, backup & restore](#7-snapshots-backup--restore)
8. [Updating](#8-updating)
9. [Troubleshooting](#9-troubleshooting)
10. [License](#10-license)
11. [How AI is used here](#11-how-ai-is-used-here)
12. [Support this project](#12-support-this-project)

<br>

## 1. What is this?

An **Unraid Community Applications template** for [Qdrant](https://qdrant.tech). It deploys the
official [`qdrant/qdrant`](https://hub.docker.com/r/qdrant/qdrant) image. Qdrant stores vectors,
the embeddings a language model or an image model makes of your text and pictures, together
with a JSON payload, and finds the closest ones in milliseconds. A RAG pipeline looks up its
context there, and an AI agent can keep its long-term memory in it. n8n, Open WebUI, LangChain,
LlamaIndex and most other AI tools can use it out of the box.

Port 6333 serves the HTTP API and a web dashboard for browsing collections and trying queries.
Port 6334 serves the same API over gRPC.

<br>

## 2. What this template adds

Community Applications already has a
[Qdrant template by another author](https://ca.unraid.net/apps/qdrant-01envx20t62syy). It maps
port 6333 and the storage folder. This one adds:

| What | Why |
|---|---|
| Snapshots folder (`/qdrant/snapshots`) | Snapshots land in appdata and in your backups. Unmapped, they stay inside the container and the next update deletes them. |
| API key and read-only API key | Without a key, anyone on your network can read and delete every collection. Both fields are masked. |
| gRPC port 6334 | For clients set to prefer gRPC. |
| Telemetry switch | The anonymous usage report Qdrant sends by default is off. |
| WebUI link | The Docker tab's **WebUI** entry opens the dashboard at `/dashboard`. |
| Dashboard labels | Homepage, Glance and other dashboards that read container labels pick Qdrant up with its name and logo. |

<br>

## 3. Quick Start on Unraid

1. **Apps** tab, search **Qdrant** (by junkerderprovinz), **Install**.
2. Generate an **API Key** in the Unraid terminal and paste it in:

   ```bash
   openssl rand -hex 32
   ```

3. Leave **Storage** and **Snapshots** on their appdata defaults. A cache pool or SSD makes
   searches noticeably faster than the array.
4. **Apply**, wait for the pull, then open the dashboard at `http://SERVER_IP:6333/dashboard`
   and enter the API key when it asks.

### Other Docker hosts

[compose.yaml](compose.yaml) runs Qdrant on any Linux server with Docker. Put it in a folder of its own, add your API key under `environment` as `QDRANT__SERVICE__API_KEY: "your-key"` and start it with `docker compose up -d`. The folders are created next to the file.

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** run it in a VM or an LXC container that has Docker.
- **MOS:** install Qdrant from the [MOS Hub](https://mos-official.net/apps.html?search=qdrant).

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for Qdrant and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the ones the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folders under `volumes` at a share, for example `/share/Container/qdrant`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for Qdrant and paste [compose.yaml](compose.yaml).

<br>

## 4. The API key

Qdrant has no users and no login of its own. Without an API key, every request is allowed: anyone
who can reach port 6333 or 6334 can read, overwrite and delete your collections. Set one before you
store anything real.

With a key set, every request has to carry it, either as an `api-key` header or as
`Authorization: Bearer <key>`. Only the version banner at `/` and the health check at `/healthz`
answer without one. The dashboard asks for the key once and keeps it in the browser.

The **Read-only API Key** is a second key that can list, read and search but not write or delete,
for an app that only queries. Set it together with the main key. On its own it makes the whole
instance read-only, because nothing would be left that is allowed to write.

On the LAN the key travels in plain HTTP. If Qdrant has to be reachable from outside, put a
reverse proxy with HTTPS in front of port 6333, and never forward the ports themselves.

<br>

## 5. Connecting a client

**curl**, to check the key works (put your key in `QDRANT_API_KEY` first):

```bash
curl -H "api-key: $QDRANT_API_KEY" http://SERVER_IP:6333/collections
```

**Python** (`pip install qdrant-client`):

```python
from qdrant_client import QdrantClient

client = QdrantClient(url="http://SERVER_IP:6333", api_key="YOUR_API_KEY")
print(client.get_collections())
```

The client warns that the key goes over an insecure connection. On your own LAN that is expected.
For gRPC, add `prefer_grpc=True`. It then uses port 6334.

**n8n, Open WebUI and other apps:** pick Qdrant as the vector store, enter
`http://SERVER_IP:6333` as the URL and the API key. When the app runs as another container on the
same Unraid server, the server's IP works as well as a shared custom network.

<br>

## 6. Configuration

Every field is shown in the template. Fields you rarely touch are under **Show more settings**.

| Field | Variable / path | Default | Notes |
|---|---|---|---|
| WebUI / API Port | `6333` | `6333` | HTTP API and the dashboard (`/dashboard`) |
| gRPC Port | `6334` | `6334` | advanced, gRPC API, same key |
| Storage | `/qdrant/storage` | `/mnt/user/appdata/qdrant/storage` | collections, vectors, indexes, **must be mapped** |
| Snapshots | `/qdrant/snapshots` | `/mnt/user/appdata/qdrant/snapshots` | snapshot files, **must be mapped** |
| API Key | `QDRANT__SERVICE__API_KEY` | - | masked, strongly recommended |
| Read-only API Key | `QDRANT__SERVICE__READ_ONLY_API_KEY` | - | advanced, masked, optional |
| Disable Telemetry | `QDRANT__TELEMETRY_DISABLED` | `true` | advanced, `false` sends the anonymous usage report |

Any other Qdrant setting works the same way: its path in Qdrant's
[configuration file](https://qdrant.tech/documentation/guides/configuration/), upper-cased, with
double underscores between the parts and a `QDRANT__` in front. Add it with Unraid's **Add another
Path, Port, Variable...**, for example `QDRANT__LOG_LEVEL` set to `DEBUG`.

<br>

## 7. Snapshots, backup & restore

A snapshot is a single file that holds a collection, or the whole storage, at one point in time.
Take one in the dashboard (open a collection, then **Snapshots**), or over the API:

```bash
# one collection
curl -X POST -H "api-key: $QDRANT_API_KEY" "http://SERVER_IP:6333/collections/NAME/snapshots?wait=true"
# everything
curl -X POST -H "api-key: $QDRANT_API_KEY" "http://SERVER_IP:6333/snapshots?wait=true"
```

The files appear in `/mnt/user/appdata/qdrant/snapshots`, one folder per collection, with full
snapshots at the top level. To restore a collection from one of them:

```bash
curl -X PUT -H "api-key: $QDRANT_API_KEY" -H "Content-Type: application/json" \
  "http://SERVER_IP:6333/collections/NAME/snapshots/recover?wait=true" \
  -d '{"location":"file:///qdrant/snapshots/NAME/FILE.snapshot"}'
```

A snapshot is the safe way to back up while Qdrant runs. Copying `storage/` is fine too, as long
as the container is stopped, which the Unraid **CA Backup** plugin does for you. Either way, back
up the whole `qdrant` appdata folder.

<br>

## 8. Updating

Qdrant updates by image: hit **Force Update** in the Unraid Docker tab, or change the `:latest` tag
on the **Repository** field to pin a version such as `v1.20.2`. Collections and snapshots live in
appdata and survive the update. A Qdrant release reads data written by the minor version just
before it, so on an install that has not been updated for a while, step through the minor
versions one at a time and read the upstream release notes first. Take a snapshot before a big
jump.

<br>

## 9. Troubleshooting

<details><summary><b>Every request answers 401 "Must provide an API key"</b></summary>

An API key is set and the client does not send it. Add it as an `api-key` header or a bearer
token, or in the client's settings.
</details>

<details><summary><b>403 "Global manage access is required"</b></summary>

The request used the read-only key for something that writes. Use the main API key.
</details>

<details><summary><b>The log warns "Container filesystem detected"</b></summary>

Qdrant prints this inside any container, mapped or not. As long as **Storage** points at appdata,
your collections are on the host and survive a recreate.
</details>

<details><summary><b>My snapshots are gone after an update</b></summary>

They were written inside the container because `/qdrant/snapshots` was not mapped. This template
maps it, so new snapshots land in appdata.
</details>

<details><summary><b>Searches are slow</b></summary>

Move **Storage** to a cache pool or SSD. Whatever Qdrant does not keep in memory it reads from
disk while searching, and the array's spinning disks are much slower at that.
</details>

<br>

## 10. License

This template is MIT-licensed (see [LICENSE](../LICENSE)). Qdrant itself is made by
[Qdrant Solutions](https://qdrant.tech) and distributed under the
[Apache License 2.0](https://github.com/qdrant/qdrant/blob/master/LICENSE). The logo belongs to
Qdrant, and this repo only packages the official image for Unraid.

<br>

## 11. How AI is used here

One knight builds this, and AI is one of the tools I work with, the same way I work with an editor or a compiler. It helps me write code and documentation and it checks my work, and that saves me a good many evenings. It does not make the decisions, though. I read and understand everything before it ships, and if something here breaks, that is on me and not on the tool.

You do not have to take my word for it. The code is open and every release note is written by hand. The issue tracker shows how problems actually get handled, including the ones I got wrong the first time. If you find something that is not right, open an issue and I will look at it.

<br>

## 12. Support this project

Questions, bugs, ideas or feature requests? Please [open a GitHub issue](https://github.com/junkerderprovinz/unraid-apps/issues).

This is a one-person project. I put a lot of time and effort into building and maintaining it, in whatever free time I have. If it's helped you, I'd genuinely appreciate the support: you're welcome to buy me a coffee.

<p align="center">
  <a href="https://buymeacoffee.com/junkerderprovinz"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(-23.082,-20.153,888.064,285.606))" alt="Buy me a coffee" width="168.773" height="54.278"></a>
  &nbsp;
  <a href="https://www.paypal.com/donate/?hosted_button_id=76FVV52TKXTUS"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(890.818,-20.153,888.064,285.606))" alt="PayPal" width="168.773" height="54.278"></a>
  &nbsp;
  <a href="https://junkerderprovinz.github.io/junkerderprovinz/"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(1804.718,-20.153,888.064,285.606))" alt="Donate with crypto" width="168.773" height="54.278"></a>
</p>
