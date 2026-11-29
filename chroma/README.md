<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="Chroma for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://www.trychroma.com"><img src="https://img.shields.io/badge/Upstream-Chroma-FF6446?style=for-the-badge&logo=rust&logoColor=white" alt="Upstream Chroma" height="36"></a>&nbsp;
  <a href="https://hub.docker.com/r/chromadb/chroma"><img src="https://img.shields.io/badge/Image-chromadb%2Fchroma-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>Chroma</b>, the embedding
database that many RAG tutorials start with. It uses the <b>official</b>
<code>chromadb/chroma</code> image and maps <code>/data</code>, the folder the current
Chroma server writes to, so your collections survive an update.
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

## Table of Contents

1. [What is this?](#1-what-is-this)
2. [What this template adds](#2-what-this-template-adds)
3. [Quick Start on Unraid](#3-quick-start-on-unraid)
4. [Security](#4-security)
5. [Connecting a client](#5-connecting-a-client)
6. [Configuration](#6-configuration)
7. [Backup & restore](#7-backup--restore)
8. [Updating](#8-updating)
9. [Troubleshooting](#9-troubleshooting)
10. [License](#10-license)
11. [How AI is used here](#11-how-ai-is-used-here)
12. [Support this project](#12-support-this-project)

<br>

## 1. What is this?

An **Unraid Community Applications template** for [Chroma](https://www.trychroma.com). It deploys
the official [`chromadb/chroma`](https://hub.docker.com/r/chromadb/chroma) image. Chroma stores
documents together with their embeddings and metadata and returns the ones closest to a query,
filtered by metadata if you like. It is the default vector store in many RAG tutorials and in the
LangChain and LlamaIndex examples, and apps such as Open WebUI and AnythingLLM can use it as an
external store.

The API listens on port 8000. Its interactive reference is at `/docs`.

<br>

## 2. What this template adds

Community Applications already has a
[ChromaDB template by another author](https://ca.unraid.net/apps/chromadb-0ue6k191u7ene9). It maps
port 8000 and the folder `/chroma/chroma`. This one adds:

| What | Why |
|---|---|
| Data folder at `/data` | The current Chroma server (1.x) writes to `/data`. With that folder mapped, the collections live in appdata and survive an update. |
| Reset switch | The call that wipes the whole database stays off unless you turn it on. |
| Request size limit | Raise it when large batch imports are refused. |
| Security notes | Chroma 1.x has no sign-in of its own; section 4 explains how to keep it safe. |
| Dashboard labels | Homepage, Glance and other dashboards that read container labels pick Chroma up with its name and logo. |

<br>

## 3. Quick Start on Unraid

1. **Apps** tab, search **Chroma** (by junkerderprovinz), **Install**.
2. Leave **Data** on its default, or point it at a pool path such as
   `/mnt/cache/appdata/chroma`.
3. **Apply**, wait for the pull, then check it answers:

   ```bash
   curl http://SERVER_IP:8000/api/v2/heartbeat
   ```

### Other Docker hosts

[compose.yaml](compose.yaml) runs Chroma on any Linux server with Docker. Put it in a folder of its own and start it with `docker compose up -d`. The folders are created next to the file.

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** run it in a VM or an LXC container that has Docker.
- **MOS:** install Chroma from the [MOS Hub](https://mos-official.net/apps.html?search=chroma).

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for Chroma and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the ones the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folders under `volumes` at a share, for example `/share/Container/chroma`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for Chroma and paste [compose.yaml](compose.yaml).

<br>

## 4. Security

Chroma 1.0 dropped the token and password authentication the old Python server had, and the
current server has no sign-in at all. Anyone who can reach port 8000 can read, change and delete
every collection. The template therefore has no key field, and the old
`CHROMA_SERVER_AUTHN_*` variables do nothing on this image.

Keep it safe this way:

- Never forward port 8000 to the internet.
- If only apps on the same server use Chroma, remove the port mapping and put Chroma and those
  apps on one custom Docker network, where they reach it as `http://Chroma:8000`.
- If it has to be reachable from elsewhere, put a reverse proxy in front that checks a token or a
  password, and let the clients send it as a header.
- Leave **Allow Reset** off, so no client can wipe everything with one call.

<br>

## 5. Connecting a client

**Python** (`pip install chromadb`):

```python
import chromadb

client = chromadb.HttpClient(host="SERVER_IP", port=8000)
docs = client.get_or_create_collection("docs")
docs.add(ids=["1"], documents=["Chroma runs on Unraid."])
print(docs.query(query_texts=["Where does Chroma run?"], n_results=1))
```

Without an embedding function of your own, the Python client embeds the text on your machine with
a small default model. Pass vectors with `embeddings=` or set an embedding function, for example
one for Ollama, to use another model.

**JavaScript** (`npm install chromadb`): `new ChromaClient({ path: "http://SERVER_IP:8000" })`.

**Open WebUI, AnythingLLM, n8n and other apps:** pick Chroma as the vector store and enter
`SERVER_IP` and port `8000`.

<br>

## 6. Configuration

Every field is shown in the template. Fields you rarely touch are under **Show more settings**.

| Field | Variable / path | Default | Notes |
|---|---|---|---|
| API Port | `8000` | `8000` | API and the reference at `/docs` |
| Data | `/data` | `/mnt/user/appdata/chroma` | every collection, **must be mapped** |
| Allow Reset | `CHROMA_ALLOW_RESET` | `false` | advanced, `true` lets a client wipe everything |
| Max Request Size | `CHROMA_MAX_PAYLOAD_SIZE_BYTES` | `41943040` | advanced, 40 MiB |

The other settings in Chroma's
[configuration reference](https://docs.trychroma.com/reference/server-env-vars) work the same way.
Add one with Unraid's **Add another Path, Port, Variable...**, for example
`CHROMA_CORS_ALLOW_ORIGINS` for a browser app on another address.

<br>

## 7. Backup & restore

Back up the whole `chroma` appdata folder while the container is stopped, which the Unraid
**CA Backup** plugin does for you. It holds `chroma.sqlite3` with the documents and metadata and
one folder per collection with its vector index. A copy taken while Chroma writes can be
inconsistent.

To restore, stop the container, put the folder back and start it again.

<br>

## 8. Updating

Chroma updates by image: hit **Force Update** in the Unraid Docker tab, or change the `:latest`
tag on the **Repository** field to pin a version such as `1.5.9`. The collections live in appdata
and survive the update. Back up before a bigger jump and read the upstream release notes, since
Chroma migrates its database on the first start of a new version.

<br>

## 9. Troubleshooting

<details><summary><b>My collections are gone after an update</b></summary>

The container wrote to a folder that was not mapped. The current image writes to `/data`, which
this template maps. A template that maps `/chroma/chroma`, the folder of the old Python server,
leaves the data inside the container.
</details>

<details><summary><b>An older client fails with errors about the v1 API</b></summary>

The 1.x server only speaks the v2 API. Install a current client, for example
`pip install "chromadb>=1"`.
</details>

<details><summary><b>Large imports fail with 413 or "payload too large"</b></summary>

Raise **Max Request Size**, or send the documents in smaller batches.
</details>

<details><summary><b>Reset is disabled by config</b></summary>

A client tried to wipe the database, and **Allow Reset** is off. That is the intended setting. Turn
it on only for a test instance.
</details>

<br>

## 10. License

This template is MIT-licensed (see [LICENSE](../LICENSE)). Chroma is made by
[Chroma](https://www.trychroma.com) and distributed under the
[Apache License 2.0](https://github.com/chroma-core/chroma/blob/main/LICENSE). The logo belongs to
Chroma, and this repo only packages the official image for Unraid.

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
