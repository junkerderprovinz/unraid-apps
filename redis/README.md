<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="Redis for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://redis.io"><img src="https://img.shields.io/badge/Upstream-Redis-FF4438?style=for-the-badge&logo=redis&logoColor=white" alt="Upstream Redis" height="36"></a>&nbsp;
  <a href="https://hub.docker.com/_/redis"><img src="https://img.shields.io/badge/Image-redis-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>Redis 8</b>. It uses the
<b>official</b> <code>redis</code> image, keeps its data in appdata and has append-only
persistence switched on, so a restart or an update keeps what was written.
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
4. [Setting a password](#4-setting-a-password)
5. [Connecting an app](#5-connecting-an-app)
6. [Configuration](#6-configuration)
7. [Persistence, backup & restore](#7-persistence-backup--restore)
8. [Updating](#8-updating)
9. [Troubleshooting](#9-troubleshooting)
10. [License](#10-license)
11. [How AI is used here](#11-how-ai-is-used-here)
12. [Support this project](#12-support-this-project)

<br>

## 1. What is this?

An **Unraid Community Applications template** for [Redis](https://redis.io). It deploys the
official [`redis`](https://hub.docker.com/_/redis) image on the `8` tag. Redis keeps its data in
memory and answers in well under a millisecond, which is why Nextcloud, Immich, Paperless-ngx,
Authentik and many other apps use it as their cache, job queue or session store.

Redis 8 ships with JSON documents, time series, probabilistic structures, the Query Engine and
vector sets built in. With them it can also serve as a small vector store, for example for a cache
of LLM answers.

The server listens on port 6379.

<br>

## 2. What this template adds

| What | Why |
|---|---|
| Append-only persistence (`--appendonly yes`) | Redis writes every change to a log on disk. Out of the box it only saves a snapshot now and then, and a crash loses everything written since. |
| Data in appdata (`/data`) | The snapshot and the append-only log survive an update and end up in your backups. |
| The `8` tag | Updates bring every Redis 8 release. Moving to Redis 9 takes a tag change. |
| Password instructions | Redis has no password by default. Section 4 shows how to require one. |
| Dashboard labels | Homepage, Glance and other dashboards that read container labels pick Redis up with its name and logo. |

<br>

## 3. Quick Start on Unraid

1. **Apps** tab, search **Redis** (by junkerderprovinz), **Install**.
2. To require a password, switch to **Advanced View** and add it to **Post Arguments** as shown in
   [Setting a password](#4-setting-a-password).
3. Leave **Data** on its default.
4. **Apply**, then check it answers from the Unraid terminal:

   ```bash
   docker exec -it Redis redis-cli ping
   ```

### Other Docker hosts

[compose.yaml](compose.yaml) runs Redis on any Linux server with Docker. Put it in a folder of its own and start it with `docker compose up -d`. To require a password, add `--requirepass` and the password to the `command` line. The folders are created next to the file.

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** run it in a VM or an LXC container that has Docker.
- **MOS:** install Redis from the [MOS Hub](https://mos-official.net/apps.html?search=redis).

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for Redis and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the ones the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folders under `volumes` at a share, for example `/share/Container/redis`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for Redis and paste [compose.yaml](compose.yaml).

<br>

## 4. Setting a password

The official image has no variable for a password. Redis takes it as a start option instead, so it
goes into **Post Arguments** (in the **Advanced View** of the template), after the options that are
already there:

```text
redis-server --appendonly yes --requirepass YOUR_PASSWORD
```

Generate one in the Unraid terminal with `openssl rand -hex 24`, apply, and from then on every
client has to send it. The password shows in the template and in `docker inspect`, so anyone who
can open the Unraid web UI can read it.

Without a password, anyone on your network can read, change and delete everything in Redis. On a
server where only containers on a shared custom network use Redis, you can also remove the port
mapping, so nothing outside that network reaches it.

Never forward port 6379 to the internet, with or without a password.

<br>

## 5. Connecting an app

Apps connect with host `SERVER_IP` and port `6379`, plus the password if you set one. Many take a
URL instead, such as `redis://:YOUR_PASSWORD@SERVER_IP:6379/0`. When the app runs as another
container on the same Unraid server, the server's IP works, and so does the container name
`Redis` on a shared custom network.

**redis-cli** from the Unraid terminal (put the password in `REDISCLI_AUTH` first if you set one,
and `redis-cli` picks it up):

```bash
docker exec -it -e REDISCLI_AUTH="$REDISCLI_AUTH" Redis redis-cli
```

Redis Insight, the graphical client, connects with the same host, port and password.

<br>

## 6. Configuration

Every field is shown in the template. Fields you rarely touch are under **Show more settings**.

| Field | Variable / path | Default | Notes |
|---|---|---|---|
| Redis Port | `6379` | `6379` | |
| Data | `/data` | `/mnt/user/appdata/redis` | snapshot and append-only log, **must be mapped** |
| Post Arguments | | `redis-server --appendonly yes` | start options, add `--requirepass` here |

Every other setting from Redis's [configuration reference](https://redis.io/docs/latest/operate/oss_and_stack/management/config/)
goes into **Post Arguments** the same way, as `--name value`. A common one is a memory limit for a
pure cache:

```text
redis-server --appendonly yes --maxmemory 512mb --maxmemory-policy allkeys-lru
```

<br>

## 7. Persistence, backup & restore

With append-only persistence on, Redis logs every write and flushes the log to disk once a
second, so a crash loses at most about one second of writes. The log lives in `appendonlydir`
inside the data folder, next to `dump.rdb`, the snapshot Redis takes now and then. On a start,
Redis reads the log back.

Back up the whole `redis` appdata folder while the container is stopped, which the Unraid
**CA Backup** plugin does for you. To restore, stop the container, put the folder back and start it
again.

<br>

## 8. Updating

Hit **Force Update** in the Docker tab. The `8` tag follows every Redis 8 release, and the data in
appdata is read by the new version on its first start. When Redis 9 comes out, change the tag
yourself after reading its release notes.

<br>

## 9. Troubleshooting

<details><summary><b>NOAUTH Authentication required</b></summary>

A password is set and the client does not send it. Add it to the app's settings or to the Redis URL.
</details>

<details><summary><b>The log warns "Memory overcommit must be enabled"</b></summary>

Redis would like the host to allow memory overcommit, so a background save cannot fail when memory
is tight. On Unraid, add `sysctl vm.overcommit_memory=1` to `/boot/config/go` and reboot, or run it
once in the terminal to try it. Redis runs without it, and on a server with plenty of free memory
the warning rarely matters.
</details>

<details><summary><b>My data is gone after an update</b></summary>

The data folder was not mapped, or **Post Arguments** lost `--appendonly yes` and Redis started
from an old snapshot. Check both, then restore from your backup.
</details>

<details><summary><b>Port 6379 is already in use</b></summary>

Another Redis container, for example one that came with Immich or Paperless-ngx, already uses it.
Set a free host port such as 6380 in **Redis Port** and use that port in the apps.
</details>

<br>

## 10. License

This template is MIT-licensed (see [LICENSE](../LICENSE)). Redis is made by
[Redis Ltd.](https://redis.io) and, from version 8 on, available under your choice of the
[AGPLv3, RSALv2 or SSPLv1](https://github.com/redis/redis/blob/unstable/LICENSE.txt) licenses. The
logo belongs to Redis, and this repo only packages the official image for Unraid.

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
