<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="Claper for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://claper.co"><img src="https://img.shields.io/badge/Upstream-Claper-14bfdb?style=for-the-badge&logo=github&logoColor=white" alt="Upstream Claper" height="36"></a>&nbsp;
  <a href="https://github.com/ClaperCo/Claper/pkgs/container/claper"><img src="https://img.shields.io/badge/Image-claperco%2Fclaper-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://www.postgresql.org"><img src="https://img.shields.io/badge/DB-PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>Claper</b>, the open-source,
self-hosted Mentimeter/Slido alternative. Wraps the official
<code>ghcr.io/claperco/claper</code> image: run live polls, Q&amp;A and quizzes alongside
your slides, your audience joins from their own phone or laptop, no app install. Every
option is exposed in the template form.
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
5. [Configuration](#5-configuration)
6. [Reverse proxy & HTTPS](#6-reverse-proxy--https)
7. [Backup & restore](#7-backup--restore)
8. [Updating](#8-updating)
9. [Troubleshooting](#9-troubleshooting)
10. [License](#10-license)
11. [How AI is used here](#11-how-ai-is-used-here)
12. [Support this project](#12-support-this-project)

<br>

## 1. What is this?

An **Unraid Community Applications template** for [Claper](https://claper.co)
([source](https://github.com/ClaperCo/Claper)). It deploys the official
[`ghcr.io/claperco/claper`](https://github.com/ClaperCo/Claper/pkgs/container/claper) image,
an open-source (AGPL-3.0) tool for running live polls, Q&A and quizzes alongside a
presentation. The audience joins from a link or QR code on their own device; no app to
install, no account required to participate.

<br>

## 2. Features

- **Live polls, quizzes and Q&A** during a presentation, results update in real time
- **Slide upload** (PDF/PPTX/images) with a join link and QR code generated per event
- **Self-hosted, AGPL-3.0**: your events and responses stay on your own server
- Optional self-registration for presenter accounts (toggle in the template)
- Multi-language UI (English, French, Spanish, Italian, German by default)
- Multi-arch upstream image: amd64 + arm64

<br>

## 3. PostgreSQL setup (do this first)

Claper needs a reachable PostgreSQL server and takes **one combined connection string**
(`DATABASE_URL`), not separate host/user/password fields. Create a database and user first,
for example via `docker exec -it <postgres-container> psql -U postgres`:

```sql
CREATE DATABASE claper;
CREATE USER claper WITH ENCRYPTED PASSWORD 'change-me';
GRANT ALL PRIVILEGES ON DATABASE claper TO claper;
```

Then build the **Database URL** field from those values:

```
postgres://claper:change-me@192.168.1.10:5432/claper
```

Migrations run automatically on container start, with no manual step needed.

<br>

## 4. Quick Start on Unraid

1. Install from Community Applications, or add this template's URL directly:
   `https://raw.githubusercontent.com/junkerderprovinz/unraid-apps/main/claper/claper.xml`
2. Fill in **Database URL** (see section 3).
3. Set **Secret Key Base**. Generate one on the Unraid console: `openssl rand -base64 48`.
4. Set **Base URL** to your server's real address or reverse-proxy domain.
5. Start the container, open the WebUI, log in with the seeded admin account
   `admin@claper.co` / `claper`, and **change that password immediately.**

### Other Docker hosts

[compose.yaml](compose.yaml) runs Claper on any Linux server with Docker. Put it in a folder of its own, fill in every value marked `required` and start it with `docker compose up -d`. The folders are created next to the file.

Claper needs a PostgreSQL database first, set up as in [section 3](#3-postgresql-setup-do-this-first).

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** run it in a VM or an LXC container that has Docker.

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for Claper and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the ones the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folders under `volumes` at a share, for example `/share/Container/claper`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for Claper and paste [compose.yaml](compose.yaml).

<br>

## 5. Configuration

| Setting | Container Variable | Default | Notes |
|---|---|---|---|
| WebUI Port | (port) | `4000` | Claper's web interface. |
| Uploads | (path) | `/mnt/user/appdata/claper/uploads` | Presentation files. Must be mapped. |
| Database URL | `DATABASE_URL` | *(empty)* | `postgres://USER:PASSWORD@HOST:PORT/DBNAME`. Required. |
| Secret Key Base | `SECRET_KEY_BASE` | *(empty)* | Session/cookie signing key, `openssl rand -base64 48`. Required, ≥32 bytes. |
| Base URL | `BASE_URL` | *(placeholder)* | Public URL used in join links and QR codes. |
| Enable Account Creation | `ENABLE_ACCOUNT_CREATION` | `true` | Advanced. Set `false` once your presenter accounts exist. |
| Max File Size (MB) | `MAX_FILE_SIZE_MB` | `15` | Advanced. Per-file upload cap. |
| Languages | `LANGUAGES` | `en,fr,es,it,de` | Advanced. UI languages to offer. |

Claper also supports SMTP/Postmark mail, OIDC login, and S3-compatible storage instead of
the local Uploads path. None of these are exposed as template fields (advanced, rarely
needed for a home install); set them as extra container variables if you need them. See
[Claper's own configuration docs](https://docs.claper.co/self-hosting/configuration.html)
for the full variable list.

<br>

## 6. Reverse proxy & HTTPS

Claper works fine on plain LAN HTTP. For access from outside your network, put it behind a
reverse proxy with HTTPS and set **Base URL** to the public `https://` address, which is
what gets embedded in join links and QR codes shown to your audience.

<br>

## 7. Backup & restore

Back up two things: the **Uploads** volume (presentation files) and the **PostgreSQL
database** (everything else: accounts, events, poll/quiz results). Restoring both
together restores a working instance; restoring only one leaves uploads and database
references out of sync.

<br>

## 8. Updating

Community Applications shows an update badge when a new image is available. Stop the
container, pull the new `:latest`, start it again; migrations run automatically.

<br>

## 9. Troubleshooting

- **Container won't start, log mentions `SECRET_KEY_BASE`**: the field is empty or under
  32 bytes. Generate a real one: `openssl rand -base64 48`.
- **Container won't start, log mentions `BASE_URL`**: the value must start with `http://`
  or `https://` (a bare hostname is rejected).
- **Can't reach the database**: check `DATABASE_URL`'s host/port are reachable from this
  container (same Docker network or a routable IP), and that the database/user from
  section 3 actually exist.
- **Forgot the admin password**: reset it directly in Postgres, or drop and let it reseed
  on a fresh database (loses all data).

<br>

## 10. License

This template is MIT-licensed (see [`../LICENSE`](../LICENSE)). Claper itself is licensed
AGPL-3.0 by [ClaperCo](https://github.com/ClaperCo/Claper). This is an independent,
community-maintained Unraid packaging and is not affiliated with the Claper project.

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
