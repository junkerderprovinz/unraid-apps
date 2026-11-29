<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="Weaviate for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://weaviate.io"><img src="https://img.shields.io/badge/Upstream-Weaviate-00A142?style=for-the-badge&logo=go&logoColor=white" alt="Upstream Weaviate" height="36"></a>&nbsp;
  <a href="https://hub.docker.com/r/semitechnologies/weaviate"><img src="https://img.shields.io/badge/Image-semitechnologies%2Fweaviate-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>Weaviate</b>, the vector
database that searches by meaning and by keyword. It uses the <b>official</b>
<code>semitechnologies/weaviate</code> image, requires an API key, keeps its data in appdata
and talks to an embedding model you already run, such as one in Ollama.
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
4. [The API key](#4-the-api-key)
5. [Connecting a client and Ollama](#5-connecting-a-client-and-ollama)
6. [Configuration](#6-configuration)
7. [Backup & restore](#7-backup--restore)
8. [Updating](#8-updating)
9. [Troubleshooting](#9-troubleshooting)
10. [License](#10-license)
11. [How AI is used here](#11-how-ai-is-used-here)
12. [Support this project](#12-support-this-project)

<br>

## 1. What is this?

An **Unraid Community Applications template** for [Weaviate](https://weaviate.io). It deploys the
official [`semitechnologies/weaviate`](https://hub.docker.com/r/semitechnologies/weaviate) image.
Weaviate stores objects, such as text chunks with their metadata, together with their vectors and
searches them by meaning, by keyword, or with both combined in a hybrid search. RAG pipelines,
semantic search and AI agents use it to find the right context, and LangChain, LlamaIndex, n8n and
many other tools support it.

Port 8080 serves the REST and GraphQL API, port 50051 the gRPC API. The current Python and
TypeScript clients use both, so map both. Weaviate has no web interface of its own.

<br>

## 2. What this template adds

There is no other Weaviate template in Community Applications yet. Compared with Weaviate's own
Docker example, this one sets:

| What | Why |
|---|---|
| Data in appdata (`/var/lib/weaviate`) | Collections and the cluster state survive an update and end up in your backups. |
| API key required, anonymous access off | Without a key, anyone on your network can read and delete every collection. The key field is masked. |
| Fixed node name `node1` | Weaviate's cluster state is keyed by the node name. Docker's default name changes on every recreate, and Weaviate would no longer find its own data. |
| No bundled vectorizer, Ollama modules on | Weaviate can embed with a model in your own Ollama instead of a model container next to it. Hosted providers such as OpenAI or Cohere work too, with your own key for them. |
| Telemetry switch | The anonymous usage report Weaviate sends by default is off. |
| Dashboard labels | Homepage, Glance and other dashboards that read container labels pick Weaviate up with its name and logo. |

<br>

## 3. Quick Start on Unraid

1. **Apps** tab, search **Weaviate** (by junkerderprovinz), **Install**.
2. Generate an **API Key** in the Unraid terminal and paste it in:

   ```bash
   openssl rand -hex 32
   ```

3. Leave **Data** on its default, or point it at a pool path such as
   `/mnt/cache/appdata/weaviate`. Searches are much faster there than on the array.
4. **Apply**, wait for the pull, then check it answers. Put your key in `WEAVIATE_API_KEY` first:

   ```bash
   curl -H "Authorization: Bearer $WEAVIATE_API_KEY" http://SERVER_IP:8080/v1/meta
   ```

### Other Docker hosts

[compose.yaml](compose.yaml) runs Weaviate on any Linux server with Docker. Put it in a folder of its own, fill in `AUTHENTICATION_APIKEY_ALLOWED_KEYS` under `environment` and start it with `docker compose up -d`. The folders are created next to the file.

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** run it in a VM or an LXC container that has Docker.
- **MOS:** install Weaviate from the [MOS Hub](https://mos-official.net/apps.html?search=weaviate).

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for Weaviate and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the ones the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folders under `volumes` at a share, for example `/share/Container/weaviate`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for Weaviate and paste [compose.yaml](compose.yaml).

<br>

## 4. The API key

With this template, every request has to carry the key as `Authorization: Bearer <key>`, over
REST and over gRPC. Requests without it, or with a wrong one, get `401 Unauthorized`. Only the
readiness and liveness checks under `/v1/.well-known/` answer without a key.

The key stands for the user in **API Key User** (`admin` by default) and has full access. For
several apps, list several keys separated by commas, and give one user name for all of them or one
per key in the same order. Weaviate's own user management and role-based access go further; see
the [authorization docs](https://docs.weaviate.io/deploy/configuration/authorization).

On the LAN the key travels in plain HTTP. If Weaviate has to be reachable from outside, put a
reverse proxy with HTTPS in front of port 8080 and never forward the ports themselves.

<br>

## 5. Connecting a client and Ollama

**Python** (`pip install weaviate-client`):

```python
import os
import weaviate
from weaviate.classes.init import Auth

client = weaviate.connect_to_custom(
    http_host="SERVER_IP", http_port=8080, http_secure=False,
    grpc_host="SERVER_IP", grpc_port=50051, grpc_secure=False,
    auth_credentials=Auth.api_key(os.environ["WEAVIATE_API_KEY"]),
)
print(client.is_ready())
client.close()
```

**An embedding model in Ollama.** The template switches on the `text2vec-ollama` and
`generative-ollama` modules. A collection that names them sends its text to your Ollama and gets
the vectors back, so you insert and search plain text:

```python
from weaviate.classes.config import Configure

client.collections.create(
    "Docs",
    vector_config=Configure.Vectors.text2vec_ollama(
        api_endpoint="http://SERVER_IP:11434",
        model="nomic-embed-text",
    ),
)
```

Use an address Weaviate can reach from inside its container: the server's IP works, and so does
the container name on a shared custom network. `localhost` points at Weaviate itself. Pull the
model in Ollama first, for example `ollama pull nomic-embed-text`.

**n8n, LangChain and other apps:** pick Weaviate as the vector store and enter the host, both
ports and the API key.

<br>

## 6. Configuration

Every field is shown in the template. Fields you rarely touch are under **Show more settings**.

| Field | Variable / path | Default | Notes |
|---|---|---|---|
| REST API Port | `8080` | `8080` | REST and GraphQL |
| gRPC Port | `50051` | `50051` | used by the current clients |
| Data | `/var/lib/weaviate` | `/mnt/user/appdata/weaviate` | collections and cluster state, **must be mapped** |
| API Key | `AUTHENTICATION_APIKEY_ALLOWED_KEYS` | - | masked, **required**, comma-separated for several |
| API Key User | `AUTHENTICATION_APIKEY_USERS` | `admin` | advanced |
| API Key Authentication | `AUTHENTICATION_APIKEY_ENABLED` | `true` | advanced |
| Anonymous Access | `AUTHENTICATION_ANONYMOUS_ACCESS_ENABLED` | `false` | advanced |
| Data Path | `PERSISTENCE_DATA_PATH` | `/var/lib/weaviate` | advanced, keep it on the mapped folder |
| Node Name | `CLUSTER_HOSTNAME` | `node1` | advanced, never change it after the first start |
| Default Vectorizer | `DEFAULT_VECTORIZER_MODULE` | `none` | advanced |
| Modules | `ENABLE_MODULES` | `text2vec-ollama,generative-ollama` | advanced |
| API-based Modules | `ENABLE_API_BASED_MODULES` | `true` | advanced, hosted providers |
| Disable Telemetry | `DISABLE_TELEMETRY` | `true` | advanced |

Every other setting is an environment variable as well; the
[reference](https://docs.weaviate.io/deploy/configuration/env-vars) lists them. Add one with
Unraid's **Add another Path, Port, Variable...**, for example `LOG_LEVEL` set to `debug`.

<br>

## 7. Backup & restore

Back up the whole `weaviate` appdata folder while the container is stopped, which the Unraid
**CA Backup** plugin does for you. A copy taken while Weaviate writes can be inconsistent.

To restore, stop the container, put the folder back and start it again. Keep the node name at
`node1`, or Weaviate will not recognise the restored data.

Weaviate also has its own backup API, which writes a backup of chosen collections while it runs.
It needs the `backup-filesystem` module added to **Modules** and a backup folder; see the
[backup docs](https://docs.weaviate.io/deploy/configuration/backups).

<br>

## 8. Updating

Weaviate updates by image: hit **Force Update** in the Unraid Docker tab, or change the `:latest`
tag on the **Repository** field to pin a version such as `1.41.0`. The data lives in appdata and
survives the update. Read the upstream release notes before a jump across several minor versions,
step through them one at a time on an install that has not been updated for a while, and back up
first.

<br>

## 9. Troubleshooting

<details><summary><b>Every request answers 401</b></summary>

The client does not send the key, or sends it in the wrong form. Weaviate expects
`Authorization: Bearer <key>`. In the Python client, pass `Auth.api_key(...)`.
</details>

<details><summary><b>The client times out or complains about gRPC</b></summary>

Port 50051 is not mapped or not reachable. The current clients send searches and imports over
gRPC, so the REST port alone is not enough.
</details>

<details><summary><b>After a recreate Weaviate starts empty or never becomes ready</b></summary>

The node name changed. Set **Node Name** back to the value from the first start, `node1` with this
template, and restart.
</details>

<details><summary><b>text2vec-ollama: connection refused</b></summary>

Weaviate cannot reach Ollama at the address in the collection. Use the server's IP and port 11434,
not `localhost`, and check that Ollama listens on the network and has the model pulled.
</details>

<details><summary><b>Searches are slow</b></summary>

Move **Data** to a cache pool or SSD. Weaviate keeps its vector index in memory but reads objects
and keyword indexes from disk, and the array's spinning disks are much slower at that.
</details>

<br>

## 10. License

This template is MIT-licensed (see [LICENSE](../LICENSE)). Weaviate is made by
[Weaviate B.V.](https://weaviate.io) and distributed under the
[BSD 3-Clause License](https://github.com/weaviate/weaviate/blob/main/LICENSE). The logo belongs to
Weaviate, and this repo only packages the official image for Unraid.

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
