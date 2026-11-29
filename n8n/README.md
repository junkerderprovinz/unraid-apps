<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="n8n for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://n8n.io"><img src="https://img.shields.io/badge/Upstream-n8n-EA4B71?style=for-the-badge&logo=n8n&logoColor=white" alt="Upstream n8n" height="36"></a>&nbsp;
  <a href="https://hub.docker.com/r/n8nio/n8n"><img src="https://img.shields.io/badge/Image-n8nio%2Fn8n-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://www.postgresql.org"><img src="https://img.shields.io/badge/DB-PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>n8n</b>, the open
workflow-automation tool. Wraps the official <code>n8nio/n8n</code> image with
<b>production-ready defaults</b>: PostgreSQL by default, task runners on,
execution-history pruning, binary data on disk, telemetry off, and LAN-friendly
login. Every option is exposed in the template form.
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
2. [Features](#2-features)
3. [PostgreSQL setup (do this first)](#3-postgresql-setup-do-this-first)
4. [Quick Start on Unraid](#4-quick-start-on-unraid)
5. [Permissions (important)](#5-permissions-important)
6. [Configuration](#6-configuration)
7. [Reverse proxy & HTTPS](#7-reverse-proxy--https)
8. [Backup & restore](#8-backup--restore)
9. [Updating](#9-updating)
10. [Troubleshooting](#10-troubleshooting)
11. [License](#11-license)
12. [How AI is used here](#12-how-ai-is-used-here)
13. [Support this project](#13-support-this-project)

<br>

## 1. What is this?

An **Unraid Community Applications template** for [n8n](https://n8n.io). It deploys the
official [`n8nio/n8n`](https://hub.docker.com/r/n8nio/n8n) image with sane, production-oriented
settings so you get a solid instance from the first Apply: PostgreSQL out of the box,
execution pruning so the database doesn't grow without bound, binary data on disk, telemetry
disabled, and the LAN login gotcha already handled.

<br>

## 2. Features

- **PostgreSQL by default**: the database n8n recommends for anything beyond a toy instance
  (SQLite is still one setting away).
- **Task runners enabled** (`N8N_RUNNERS_ENABLED=true`).
- **Execution-history pruning**: `EXECUTIONS_DATA_PRUNE` on, 14-day retention.
- **Binary data on disk** (`N8N_DEFAULT_BINARY_DATA_MODE=filesystem`).
- **Telemetry off** (`N8N_DIAGNOSTICS_ENABLED=false`).
- **LAN-friendly login**: `N8N_SECURE_COOKIE=false` (flip it for HTTPS).
- **Webhook / reverse-proxy fields** ready (`WEBHOOK_URL`, `N8N_HOST`, `N8N_PROTOCOL`).
- **Optional `/files` mount** for the Read/Write Files node.
- **Every option visible** in the template form, with no hidden "advanced" settings, and fields with
  fixed values (DB type, both timezones, the booleans, protocol) are **dropdowns**.

<br>

## 3. PostgreSQL setup (do this first)

This template defaults to PostgreSQL, so n8n needs a database **before** its first start. Use the
official **PostgreSQL** Community Applications app (or any reachable Postgres server). Run the
commands below from the Unraid console.

### 3a. Commands with placeholders

Replace `<postgres-container>`, `<database>`, `<user>` and `<password>` with your own values.

Log into the PostgreSQL server's interactive shell, and note **`-it`** (interactive + TTY) for a
login session, not just `-i`:

```bash
docker exec -it <postgres-container> psql -U postgres
```

Then, at the `postgres=#` prompt, create the database, user and grants (`\q` quits):

```sql
CREATE DATABASE <database>;
CREATE USER <user> WITH PASSWORD '<password>';
GRANT ALL PRIVILEGES ON DATABASE <database> TO <user>;
\connect <database>
GRANT ALL ON SCHEMA public TO <user>;
\q
```

### 3b. Example (database `n8n`, user `admin`, password `password`)

The exact same commands with concrete values. Here the Postgres container is named `PostgreSQL`
(use a strong password in production):

```bash
docker exec -it PostgreSQL psql -U postgres
```

```sql
CREATE DATABASE n8n;
CREATE USER admin WITH PASSWORD 'password';
GRANT ALL PRIVILEGES ON DATABASE n8n TO admin;
\connect n8n
GRANT ALL ON SCHEMA public TO admin;
\q
```

Then fill the template's **Postgres Host / Port / Database / User / Password** fields with those
values (for the example: Database `n8n`, User `admin`, Password `password`). If Postgres and n8n
share a custom Docker network you can use the container name as the host; otherwise use its IP.

> **Prefer SQLite?** Set **DB Type** to `sqlite` and leave the Postgres fields empty.

<br>

## 4. Quick Start on Unraid

1. **Apps** tab → search **n8n** (by junkerderprovinz) → **Install**.
2. Do the [PostgreSQL setup](#3-postgresql-setup-do-this-first) and fill the Postgres fields.
3. Create the AppData folder and fix [permissions](#5-permissions-important) (two commands).
4. Pick a **Timezone** / **Generic Timezone** from the dropdowns; optionally set an **Encryption
   Key**, generated with `openssl rand -hex 32` and backed up somewhere safe.
5. **Apply**, wait for the pull, open the WebUI on port **5678**.

### Other Docker hosts

[compose.yaml](compose.yaml) runs n8n on any Linux server with Docker. Put it in a folder of its own, fill in every value marked `required` and start it with `docker compose up -d`. The folders are created next to the file.

n8n needs a PostgreSQL database first, set up as in [section 3](#3-postgresql-setup-do-this-first). It runs as user 1000, so create its folder before the first start: `mkdir -p appdata/files && sudo chown -R 1000:1000 appdata`.

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** run it in a VM or an LXC container that has Docker.
- **MOS:** install n8n from the [MOS Hub](https://mos-official.net/apps.html?search=n8n).

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for n8n and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the ones the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folders under `volumes` at a share, for example `/share/Container/n8n`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for n8n and paste [compose.yaml](compose.yaml).

n8n runs as user 1000, so give its folder to that user before the first start, as described above. On these systems you run that command over SSH in the project's folder.

<br>

## 5. Permissions (important)

The official n8n image runs as **`node` (UID 1000)** and has **no `PUID`/`PGID`**. The AppData
folder must **exist** and be writable by UID 1000, or n8n fails to start with `EACCES`. **Create
the folder first, then** run the `chown`, once, on the Unraid console:

```bash
mkdir -p /mnt/user/appdata/n8n/files
chown -R 1000:1000 /mnt/user/appdata/n8n
```

`mkdir -p .../n8n/files` creates both the AppData folder and the optional `/files` folder in one
go; the recursive `chown` then covers both. This is the single most common reason n8n won't start
on Unraid.

<br>

## 6. Configuration

Every field is shown in the template (nothing hidden under "advanced"). Fields with a fixed set of
values are **dropdowns**: pick instead of type.

| Field | Variable / path | Default | Notes |
|---|---|---|---|
| WebUI Port | `5678` | `5678` | n8n editor port |
| AppData | `/home/node/.n8n` | `/mnt/user/appdata/n8n` | encryption key, binary data, logs |
| Local Files | `/files` | `/mnt/user/appdata/n8n/files` | optional, Read/Write Files node |
| DB Type | `DB_TYPE` | `postgresdb` | **dropdown**: `postgresdb` or `sqlite` |
| Postgres Host | `DB_POSTGRESDB_HOST` | `192.168.1.10` | placeholder IP, set your Postgres server |
| Postgres Port | `DB_POSTGRESDB_PORT` | `5432` | |
| Postgres Database | `DB_POSTGRESDB_DATABASE` | `n8n` | created in step 3 |
| Postgres User | `DB_POSTGRESDB_USER` | `n8n` | created in step 3 |
| Postgres Password | `DB_POSTGRESDB_PASSWORD` | *(none)* | masked |
| Encryption Key | `N8N_ENCRYPTION_KEY` | auto | `openssl rand -hex 32`, then back it up |
| Secure Cookie | `N8N_SECURE_COOKIE` | `false` | **dropdown**: `true` behind HTTPS |
| Timezone | `TZ` | `Europe/Vienna` | **dropdown**: full IANA list |
| Generic Timezone | `GENERIC_TIMEZONE` | `Europe/Vienna` | **dropdown**: Schedule/Cron triggers |
| Task Runners | `N8N_RUNNERS_ENABLED` | `true` | **dropdown** |
| Prune Executions | `EXECUTIONS_DATA_PRUNE` | `true` | **dropdown** |
| Execution Max Age | `EXECUTIONS_DATA_MAX_AGE` | `336` | hours (14 days) |
| Binary Data Mode | `N8N_DEFAULT_BINARY_DATA_MODE` | `filesystem` | **dropdown**: `filesystem` or `default` |
| Telemetry | `N8N_DIAGNOSTICS_ENABLED` | `false` | **dropdown** |
| Webhook URL | `WEBHOOK_URL` | `https://n8n.mydomain.tld/` | replace with your domain, or clear |
| Host | `N8N_HOST` | `n8n.mydomain.tld` | replace with your domain, or clear |
| Protocol | `N8N_PROTOCOL` | `http` | **dropdown**: `http` or `https` |

Need a variable that isn't listed (e.g. `N8N_PROXY_HOPS`, queue mode)? Use Unraid's
**Add another Path, Port, Variable…** to add any n8n environment variable.

<br>

## 7. Reverse proxy & HTTPS

Behind SWAG / Nginx Proxy Manager / Traefik (the **Host** and **Webhook URL** fields are
pre-filled with the `n8n.mydomain.tld` placeholder, so swap in your real domain):

- **Host** = `n8n.mydomain.tld`, **Webhook URL** = `https://n8n.mydomain.tld/`.
- **Secure Cookie** = `true` (dropdown, because you're on HTTPS now).
- Keep **Protocol** = `http` (dropdown) and let the proxy terminate TLS; forward the standard
  `X-Forwarded-*` headers. If n8n sees the wrong client IP, add `N8N_PROXY_HOPS=1`.

<br>

## 8. Backup & restore

Two things hold your state:

1. **The PostgreSQL database**, backed up with `pg_dump` (workflows, credentials metadata,
   executions).
2. **The AppData folder** (`/mnt/user/appdata/n8n`), which holds the **encryption key** and on-disk
   binary data. Without the encryption key, saved credentials in the DB can't be decrypted.
   Back up both together.

<br>

## 9. Updating

n8n updates by image: hit **Force Update** in the Unraid Docker tab. Your data lives in Postgres
+ AppData, so it survives updates. Pin a version by changing the `:latest` tag on the
**Repository** field if you prefer controlled upgrades.

<br>

## 10. Troubleshooting

<details><summary><b>"Your n8n server is configured to use a secure cookie…"</b></summary>

You're opening n8n over plain HTTP. Either set **Secure Cookie** = `false` (LAN), or put n8n
behind HTTPS and set it back to `true`.
</details>

<details><summary><b>Container won't start / EACCES / permission denied</b></summary>

The AppData folder doesn't exist yet or isn't writable by UID 1000. Run
`mkdir -p /mnt/user/appdata/n8n/files && chown -R 1000:1000 /mnt/user/appdata/n8n`
(see [Permissions](#5-permissions-important)).
</details>

<details><summary><b>Database connection errors (ECONNREFUSED / authentication failed)</b></summary>

Check the Postgres Host/Port/User/Password, that the database exists, and that the Postgres
server is reachable from the n8n container. See [PostgreSQL setup](#3-postgresql-setup-do-this-first).
</details>

<details><summary><b>Webhooks return the wrong URL</b></summary>

Set **Webhook URL** to your public base URL (e.g. `https://n8n.mydomain.tld/`).
</details>

<br>

## 11. License

This template is MIT-licensed (see [LICENSE](../LICENSE)). n8n itself is developed by
[n8n GmbH](https://n8n.io) under its own
[Sustainable Use License](https://github.com/n8n-io/n8n/blob/master/LICENSE.md); this repo only
packages it for Unraid.

<br>

## 12. How AI is used here

One knight builds this, and AI is one of the tools I work with, the same way I work with an editor or a compiler. It helps me write code and documentation and it checks my work, and that saves me a good many evenings. It does not make the decisions, though. I read and understand everything before it ships, and if something here breaks, that is on me and not on the tool.

You do not have to take my word for it. The code is open and every release note is written by hand. The issue tracker shows how problems actually get handled, including the ones I got wrong the first time. If you find something that is not right, open an issue and I will look at it.

<br>

## 13. Support this project

Questions, bugs, ideas or feature requests? Please [open a GitHub issue](https://github.com/junkerderprovinz/unraid-apps/issues).

This is a one-person project. I put a lot of time and effort into building and maintaining it, in whatever free time I have. If it's helped you, I'd genuinely appreciate the support: you're welcome to buy me a coffee.

<p align="center">
  <a href="https://buymeacoffee.com/junkerderprovinz"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(-23.082,-20.153,888.064,285.606))" alt="Buy me a coffee" width="168.773" height="54.278"></a>
  &nbsp;
  <a href="https://www.paypal.com/donate/?hosted_button_id=76FVV52TKXTUS"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(890.818,-20.153,888.064,285.606))" alt="PayPal" width="168.773" height="54.278"></a>
  &nbsp;
  <a href="https://junkerderprovinz.github.io/junkerderprovinz/"><img src="https://raw.githubusercontent.com/junkerderprovinz/junkerderprovinz/main/donate/buttons/give.svg#svgView(viewBox(1804.718,-20.153,888.064,285.606))" alt="Donate with crypto" width="168.773" height="54.278"></a>
</p>
