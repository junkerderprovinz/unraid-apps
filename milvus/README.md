<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="Milvus for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://milvus.io"><img src="https://img.shields.io/badge/Upstream-Milvus-00A1EA?style=for-the-badge&logo=go&logoColor=white" alt="Upstream Milvus" height="36"></a>&nbsp;
  <a href="https://hub.docker.com/r/milvusdb/milvus"><img src="https://img.shields.io/badge/Image-milvusdb%2Fmilvus-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>Milvus</b>, the vector
database built for large collections. It runs the <b>official</b> <code>milvusdb/milvus</code>
image as one container with embedded etcd and local storage, the way Milvus's own
<code>standalone_embed.sh</code> does, with sign-in switched on and everything in appdata.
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
4. [Sign-in and the root password](#4-sign-in-and-the-root-password)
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

An **Unraid Community Applications template** for [Milvus](https://milvus.io). It deploys the
official [`milvusdb/milvus`](https://hub.docker.com/r/milvusdb/milvus) image on the 3.0 line.
Milvus stores vectors and finds the closest ones, from a few thousand up to billions, with a choice
of index types such as HNSW, IVF and DiskANN. RAG pipelines, image search and recommendation
systems keep their embeddings there, and LangChain, LlamaIndex, n8n and many other tools support
it.

A full Milvus installation is three containers: Milvus itself, etcd for metadata and MinIO for
the data. This template runs it as one container instead, the way Milvus's own
[`standalone_embed.sh`](https://github.com/milvus-io/milvus/blob/master/scripts/standalone_embed.sh)
does: etcd runs embedded in the Milvus process and the data is written to local disk.

Port 19530 serves the gRPC and REST API. Port 9091 serves the built-in web UI at `/webui/`, the
health check and the metrics.

<br>

## 2. What this template adds

There is no other Milvus template in Community Applications yet. Compared with
`standalone_embed.sh`, this template:

| What | Why |
|---|---|
| Writes `embedEtcd.yaml` and `user.yaml` into appdata | The script writes both files next to itself and mounts them. Here the container writes them into `configs/` in appdata on its first start, where you can edit them. |
| Switches on sign-in | Milvus starts without authentication by default. Here every client has to sign in, and the root password comes from a masked field. |
| Prepares the data folder on every start | The script prepares the folder for the `milvus` user in a separate step. Here the container starts as root, writes the config files, hands every file the user does not own to it and then runs Milvus as `milvus`. |
| Keeps etcd's port inside the container | The script also publishes port 2379. Nothing outside the container needs it. |
| Pins a 3.0 release | A new release only arrives when you change the tag, after reading its notes. |
| Adds a WebUI link and dashboard labels | The Docker tab's **WebUI** entry opens the built-in web UI, and Homepage, Glance and other dashboards pick Milvus up with its name and logo. |

The health check, the seccomp setting and the environment variables are the ones the script uses.

<br>

## 3. Quick Start on Unraid

1. **Apps** tab, search **Milvus** (by junkerderprovinz), **Install**.
2. Generate a **Root Password** in the Unraid terminal and paste it in:

   ```bash
   openssl rand -hex 24
   ```

3. Leave **Data** on its default, or point it at a pool path such as
   `/mnt/cache/appdata/milvus`. Keep it off the array.
4. **Apply**. The first start takes up to a minute and a half, and the Docker tab shows the
   container as healthy when Milvus is ready.
5. Open the web UI at `http://SERVER_IP:9091/webui/`.

Plan for at least 2 GB of RAM. An empty Milvus starts with a few hundred MB, but every collection
you load is held in memory together with its index.

### Other Docker hosts

[compose.yaml](compose.yaml) runs Milvus on any Linux server with Docker. Put it in a folder of its own, fill in `COMMON_SECURITY_DEFAULTROOTPASSWORD` under `environment` and start it with `docker compose up -d`. The folders are created next to the file.

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** run it in a VM or an LXC container that has Docker.
- **MOS:** install Milvus from the [MOS Hub](https://mos-official.net/apps.html?search=milvus).

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for Milvus and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the ones the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folders under `volumes` at a share, for example `/share/Container/milvus`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for Milvus and paste [compose.yaml](compose.yaml).

<br>

## 4. Sign-in and the root password

With **Authentication** on, every request has to sign in. Milvus creates the user `root` on the
first start, with the password from **Root Password**. After that the field is ignored, so change
the password with a client, for example in pymilvus:

```python
client.update_password("root", old_password, new_password)
```

Create a user of its own for each app instead of handing out the root password, and give it a role
with only the rights it needs; see [user and role management](https://milvus.io/docs/users_and_roles.md).

Requests without valid credentials are refused with `user hasn't authenticated`. The web UI on
port 9091 and the health check answer without a sign-in, so keep port 9091 on your LAN.

On the LAN everything travels unencrypted. If Milvus has to be reachable from outside, put it behind
a VPN or a reverse proxy with TLS and never forward the ports themselves.

<br>

## 5. Connecting a client

The examples read the password from `MILVUS_PASSWORD`, so set that first.

**Python** (`pip install pymilvus`):

```python
import os
from pymilvus import MilvusClient

client = MilvusClient(uri="http://SERVER_IP:19530", token="root:" + os.environ["MILVUS_PASSWORD"])
client.create_collection("docs", dimension=768)
print(client.list_collections())
```

**REST**, to check the sign-in works:

```bash
curl -X POST http://SERVER_IP:19530/v2/vectordb/collections/list \
  -H "Authorization: Bearer root:$MILVUS_PASSWORD" -H "Content-Type: application/json" -d '{}'
```

**Attu**, the graphical Milvus client, connects to `SERVER_IP:19530` with user `root` and your
password. **n8n, LangChain and other apps:** pick Milvus as the vector store, enter
`http://SERVER_IP:19530` and the user and password.

<br>

## 6. Configuration

Every field is shown in the template. Fields you rarely touch are under **Show more settings**.

| Field | Variable / path | Default | Notes |
|---|---|---|---|
| API Port | `19530` | `19530` | gRPC and REST |
| WebUI / Health Port | `9091` | `9091` | web UI at `/webui/`, `/healthz`, metrics |
| Data | `/var/lib/milvus` | `/mnt/user/appdata/milvus` | data, etcd and `configs/`, **must be mapped** |
| Root Password | `COMMON_SECURITY_DEFAULTROOTPASSWORD` | - | masked, **required**, first start only |
| Authentication | `COMMON_SECURITY_AUTHORIZATIONENABLED` | `true` | advanced |
| Embedded etcd | `ETCD_USE_EMBED` | `true` | advanced |
| etcd Data | `ETCD_DATA_DIR` | `/var/lib/milvus/etcd` | advanced |
| etcd Config | `ETCD_CONFIG_PATH` | `/var/lib/milvus/configs/embedEtcd.yaml` | advanced |
| Storage Type | `COMMON_STORAGETYPE` | `local` | advanced |
| Deploy Mode | `DEPLOY_MODE` | `STANDALONE` | advanced |

**Extra Parameters** start the container as root (`--user 0:0`) and set the health check.
**Post Arguments** holds the start command. It writes `embedEtcd.yaml` and `user.yaml` into
`configs/` if they are missing, hands the data folder to the `milvus` user, links `user.yaml`
into Milvus's config folder and then runs `milvus run standalone` as `milvus`, as the script does.

Any other Milvus setting goes into `/mnt/user/appdata/milvus/configs/user.yaml`, in the layout of
the [milvus.yaml reference](https://milvus.io/docs/configure-docker.md). Restart the container
after a change. Settings in `user.yaml` win over Milvus's defaults.

<br>

## 7. Backup & restore

Back up the whole `milvus` appdata folder while the container is stopped, which the Unraid
**CA Backup** plugin does for you. It holds the data, the embedded etcd with all metadata, and the
two config files, and they only fit together when they come from the same moment.

To restore, stop the container, put the folder back and start it again. For backups of single
collections while Milvus runs, there is the separate
[milvus-backup](https://github.com/zilliztech/milvus-backup) tool.

<br>

## 8. Updating

The tag is pinned to a 3.0 release such as `v3.0.7`. To update, change **Repository** to a newer
3.0 release from [Docker Hub](https://hub.docker.com/r/milvusdb/milvus/tags) and apply. Use a
release tag such as `v3.0.8`, not one of the nightly builds. Data and config stay in appdata.
Read the release notes first and back up before you update. A move to a later major version is
a bigger step, so read its upgrade notes before you change the tag.

<br>

## 9. Troubleshooting

<details><summary><b>The container stops right after the start and the log ends in "panic: context canceled"</b></summary>

Milvus could not read its default configuration, usually because the start command was changed and
no longer runs from Milvus's own folder. Put **Post Arguments** back to the template's value.
</details>

<details><summary><b>Permission denied in the log</b></summary>

Milvus runs as the `milvus` user and cannot write to the data folder. The container fixes the
owner on every start, but only when it starts as root. Put `--user 0:0` back into **Extra
Parameters**.
</details>

<details><summary><b>"user hasn't authenticated"</b></summary>

The client sends no credentials or the wrong password. Pass `token="root:PASSWORD"` or a user and
password of their own. The root password is the one from the first start.
</details>

<details><summary><b>The container is killed or restarts while loading a collection</b></summary>

It ran out of memory. Every loaded collection is held in RAM together with its index. Give the
server more memory, release collections you do not need, or use a disk-based index such as
DiskANN.
</details>

<details><summary><b>The Docker tab shows the container as unhealthy</b></summary>

The health check asks `http://localhost:9091/healthz` inside the container. Look at the log for the
reason. On a slow first start it can take up to the 90 seconds of grace the check allows.
</details>

<br>

## 10. License

This template is MIT-licensed (see [LICENSE](../LICENSE)). Milvus is a project of the
[LF AI & Data Foundation](https://lfaidata.foundation), created by [Zilliz](https://zilliz.com),
and distributed under the [Apache License 2.0](https://github.com/milvus-io/milvus/blob/master/LICENSE).
The logo belongs to the Milvus project, and this repo only packages the official image for Unraid.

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
