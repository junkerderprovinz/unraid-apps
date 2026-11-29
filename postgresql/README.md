<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="PostgreSQL for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://www.postgresql.org"><img src="https://img.shields.io/badge/Upstream-PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="Upstream PostgreSQL" height="36"></a>&nbsp;
  <a href="https://hub.docker.com/r/pgvector/pgvector"><img src="https://img.shields.io/badge/Image-pgvector%2Fpgvector-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>PostgreSQL 19</b> with the
pgvector extension. It uses the <b>official</b> <code>pgvector/pgvector</code> image, maps the
data folder the way PostgreSQL 18 and later expect it and keeps the major version pinned, so a
Force Update stays within PostgreSQL 19.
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
4. [Passwords and access](#4-passwords-and-access)
5. [Connecting and using pgvector](#5-connecting-and-using-pgvector)
6. [Configuration](#6-configuration)
7. [Backup & restore](#7-backup--restore)
8. [Updating and major upgrades](#8-updating-and-major-upgrades)
9. [Troubleshooting](#9-troubleshooting)
10. [License](#10-license)
11. [How AI is used here](#11-how-ai-is-used-here)
12. [Support this project](#12-support-this-project)

<br>

## 1. What is this?

An **Unraid Community Applications template** for [PostgreSQL](https://www.postgresql.org). It
deploys the official [`pgvector/pgvector`](https://hub.docker.com/r/pgvector/pgvector) image on
the `pg19` tag: the stock PostgreSQL 19 image from Docker Hub with the
[pgvector](https://github.com/pgvector/pgvector) extension compiled in, and nothing else changed.

Without the extension switched on it is a plain PostgreSQL server, the kind n8n, Matrix,
Nextcloud, Immich and many other apps want as their database. Switch on `vector` in a database
and the same server also stores embeddings and finds the nearest ones, so a RAG pipeline or an AI
agent can keep its vectors next to the rest of its data.

The server listens on port 5432.

<br>

## 2. What this template adds

| What | Why |
|---|---|
| Data folder at `/var/lib/postgresql` | From PostgreSQL 18 on the image keeps its cluster in `/var/lib/postgresql/19/docker`. A container that maps the old `/var/lib/postgresql/data` no longer starts. |
| Major version pinned to `pg19` | Going to PostgreSQL 20 needs a dump and restore or `pg_upgrade`, so it should never happen on a routine update. |
| pgvector included | `CREATE EXTENSION vector;` works without building anything. |
| Shared memory raised to 1 GB | Docker's default of 64 MB is too small for parallel index builds, which then fail with `could not resize shared memory segment`. |
| Masked superuser password | Required before the first start and hidden in the Unraid UI. |
| Dashboard labels | Homepage, Glance and other dashboards that read container labels pick PostgreSQL up with its name and logo. |

<br>

## 3. Quick Start on Unraid

1. **Apps** tab, search **PostgreSQL** (by junkerderprovinz), **Install**.
2. Generate a **Superuser Password** in the Unraid terminal and paste it in:

   ```bash
   openssl rand -hex 24
   ```

3. Leave **Data** on its default, or point it at a pool path such as
   `/mnt/cache/appdata/postgresql`. Keep databases off the array.
4. **Apply**. The first start creates the cluster, which takes a few seconds.
5. Open a SQL prompt from the Unraid terminal to check it works:

   ```bash
   docker exec -it PostgreSQL psql -U postgres
   ```

### Other Docker hosts

[compose.yaml](compose.yaml) runs PostgreSQL on any Linux server with Docker. Put it in a folder of its own, fill in `POSTGRES_PASSWORD` under `environment` and start it with `docker compose up -d`. The folders are created next to the file.

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** run it in a VM or an LXC container that has Docker.
- **MOS:** install PostgreSQL from the [MOS Hub](https://mos-official.net/apps.html?search=postgresql).

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for PostgreSQL and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the ones the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folders under `volumes` at a share, for example `/share/Container/postgresql`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for PostgreSQL and paste [compose.yaml](compose.yaml).

<br>

## 4. Passwords and access

The image reads `POSTGRES_PASSWORD`, `POSTGRES_USER` and `POSTGRES_DB` only when it creates the
cluster on the very first start. After that they are ignored. Changing the password field later
changes nothing, and neither does deleting it. To change the password, use SQL:

```sql
ALTER USER postgres WITH PASSWORD 'new-password';
```

Connections over the network always need the password. Only `docker exec` from the Unraid
terminal gets in without one, because it connects through the local socket inside the container.

Give each app its own user and database instead of the superuser:

```sql
CREATE USER n8n WITH PASSWORD 'another-password';
CREATE DATABASE n8n OWNER n8n;
```

Port 5432 has no encryption on the LAN. Never forward it to the internet. Reach the server from
outside through a VPN such as WireGuard or Tailscale.

<br>

## 5. Connecting and using pgvector

Apps connect with host `SERVER_IP`, port `5432`, and the user, password and database you created
for them. When the app runs as another container on the same Unraid server, the server's IP
works, and so does the container name `PostgreSQL` on a shared custom network.

**psql** from another machine (put the password in `PGPASSWORD` first):

```bash
psql -h SERVER_IP -U postgres
```

**Switch on pgvector**, once in each database that needs it:

```sql
CREATE EXTENSION vector;
```

Then store and search vectors:

```sql
CREATE TABLE items (id bigserial PRIMARY KEY, embedding vector(3));
INSERT INTO items (embedding) VALUES ('[1,2,3]'), ('[4,5,6]');
CREATE INDEX ON items USING hnsw (embedding vector_cosine_ops);
SELECT id FROM items ORDER BY embedding <=> '[3,1,2]' LIMIT 5;
```

`<->` is the Euclidean distance, `<=>` the cosine distance and `<#>` the negative inner product.
Use the dimension your embedding model produces, for example 768 or 1024. LangChain, LlamaIndex,
n8n and Open WebUI can all use pgvector as their vector store.

<br>

## 6. Configuration

Every field is shown in the template. Fields you rarely touch are under **Show more settings**.

| Field | Variable / path | Default | Notes |
|---|---|---|---|
| PostgreSQL Port | `5432` | `5432` | |
| Data | `/var/lib/postgresql` | `/mnt/user/appdata/postgresql` | every database, **must be mapped** |
| Superuser Password | `POSTGRES_PASSWORD` | - | masked, **required**, read on the first start only |
| Superuser Name | `POSTGRES_USER` | `postgres` | advanced, first start only |
| Initial Database | `POSTGRES_DB` | - | advanced, first start only, defaults to the user name |
| Extra Parameters | `--shm-size=1g` | | room for parallel index builds |

Server settings go into `postgresql.conf` in `/mnt/user/appdata/postgresql/19/docker`. Restart
the container after a change. A few worth knowing for pgvector are `shared_buffers`,
`maintenance_work_mem` (index builds) and `max_parallel_maintenance_workers`.

<br>

## 7. Backup & restore

A copy of the data folder is only consistent when the container is stopped, which the Unraid
**CA Backup** plugin does for you. A dump works while the server runs and is the safer thing to
keep:

```bash
docker exec PostgreSQL pg_dumpall -U postgres > /mnt/user/backups/postgresql.sql
```

To restore it into a fresh, empty server:

```bash
docker exec -i PostgreSQL psql -U postgres < /mnt/user/backups/postgresql.sql
```

For one database, use `pg_dump -Fc -U postgres NAME` and `pg_restore` instead.

<br>

## 8. Updating and major upgrades

**Within PostgreSQL 19:** hit **Force Update** in the Docker tab. Minor releases such as 19.1 or
19.2 use the same data files, and newer pgvector builds arrive the same way. After a pgvector
update, run `ALTER EXTENSION vector UPDATE;` in each database that uses it.

**To PostgreSQL 20 or later:** the data files of a new major version are not compatible, which is
why the tag is pinned. The simplest way is a dump and restore:

1. Take a dump as in [Backup & restore](#7-backup--restore).
2. Change **Repository** to `pgvector/pgvector:pg20` and apply. The new version creates an empty
   cluster in `20/docker` next to the old one, with the password from the template.
3. Restore the dump into it.
4. When everything works, delete the old `19` folder.

The old cluster stays untouched until you delete it, so going back is a matter of changing the tag
again.

<br>

## 9. Troubleshooting

<details><summary><b>The log says "in 18+, these Docker images are configured to store database data in a format which is compatible with pg_ctlcluster"</b></summary>

The container maps `/var/lib/postgresql/data`, the layout used up to PostgreSQL 17. This template
maps `/var/lib/postgresql`. If you edited the path, set the container path back to
`/var/lib/postgresql`.
</details>

<details><summary><b>password authentication failed for user "postgres"</b></summary>

The password was set on the first start, and changing the field afterwards did not change it. Use
the password from the first start, or set a new one with `docker exec -it PostgreSQL psql -U
postgres` and `ALTER USER`.
</details>

<details><summary><b>My databases are gone after I changed the tag</b></summary>

Each major version keeps its cluster in a folder of its own, such as `19/docker` and `20/docker`.
A new tag starts with an empty cluster, and the old data is still in its folder. Put the tag back,
then follow [Updating and major upgrades](#8-updating-and-major-upgrades).
</details>

<details><summary><b>could not resize shared memory segment</b></summary>

A parallel query or index build ran out of shared memory. The template sets `--shm-size=1g` under
**Extra Parameters**. If you removed it, add it back, or raise it for very large index builds.
</details>

<details><summary><b>Port 5432 is already in use</b></summary>

Another PostgreSQL container, for example one that came with Immich, already uses it. Set a free
host port such as 5433 in **PostgreSQL Port** and use that port in the apps.
</details>

<br>

## 10. License

This template is MIT-licensed (see [LICENSE](../LICENSE)). PostgreSQL is developed by the
[PostgreSQL Global Development Group](https://www.postgresql.org) and released under the
[PostgreSQL License](https://www.postgresql.org/about/licence/), and so is
[pgvector](https://github.com/pgvector/pgvector/blob/master/LICENSE). The elephant logo belongs to
the PostgreSQL project, and this repo only packages the official image for Unraid.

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
