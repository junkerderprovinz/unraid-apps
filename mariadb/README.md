<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="MariaDB for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://mariadb.org"><img src="https://img.shields.io/badge/Upstream-MariaDB-003545?style=for-the-badge&logo=mariadb&logoColor=white" alt="Upstream MariaDB" height="36"></a>&nbsp;
  <a href="https://hub.docker.com/_/mariadb"><img src="https://img.shields.io/badge/Image-mariadb-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>MariaDB</b>. It uses the
<b>official</b> <code>mariadb</code> image on the <code>lts</code> tag, upgrades its system
tables by itself when the long-term release moves on and reports its health to the Docker tab.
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
5. [Connecting an app](#5-connecting-an-app)
6. [Configuration](#6-configuration)
7. [Backup & restore](#7-backup--restore)
8. [Updates and the lts tag](#8-updates-and-the-lts-tag)
9. [Troubleshooting](#9-troubleshooting)
10. [License](#10-license)
11. [How AI is used here](#11-how-ai-is-used-here)
12. [Support this project](#12-support-this-project)

<br>

## 1. What is this?

An **Unraid Community Applications template** for [MariaDB](https://mariadb.org). It deploys the
official [`mariadb`](https://hub.docker.com/_/mariadb) image from Docker Hub, maintained by the
MariaDB Foundation together with Docker. MariaDB is the community fork of MySQL and speaks the
same protocol, so every app that asks for MySQL works with it: Nextcloud, Seafile, Home Assistant's
recorder, a shared Kodi library and many more.

The server listens on port 3306.

<br>

## 2. What this template adds

| What | Why |
|---|---|
| The `lts` tag | It follows MariaDB's current long-term support release, which gets years of fixes, instead of every short-term release that `latest` would bring. |
| Automatic upgrade (`MARIADB_AUTO_UPGRADE=1`) | When the `lts` tag moves to a newer release, the container upgrades the system tables on the next start and saves a copy of them first. Without it, you run `mariadb-upgrade` by hand. |
| Health check | `healthcheck.sh --connect --innodb_initialized` runs every 30 seconds, so the Docker tab shows when the server is ready and when it is not. |
| Masked passwords | The root password is required and hidden, and so is the optional app user's. |
| Database and user for an app | Created on the first start, so a new app has its login ready. |
| Dashboard labels | Homepage, Glance and other dashboards that read container labels pick MariaDB up with its name and logo. |

<br>

## 3. Quick Start on Unraid

1. **Apps** tab, search **MariaDB** (by junkerderprovinz), **Install**.
2. Generate a **Root Password** in the Unraid terminal and paste it in:

   ```bash
   openssl rand -hex 24
   ```

3. Optional: fill in **Database**, **User** and **User Password** for the first app that will use
   the server.
4. Leave **Data** on its default, or point it at a pool path such as
   `/mnt/cache/appdata/mariadb`. Keep databases off the array.
5. **Apply**. The Docker tab shows the container as healthy once the server accepts connections.
6. Open a SQL prompt from the Unraid terminal to check it works:

   ```bash
   docker exec -it MariaDB mariadb -u root -p
   ```

### Other Docker hosts

[compose.yaml](compose.yaml) runs MariaDB on any Linux server with Docker. Put it in a folder of its own, fill in `MARIADB_ROOT_PASSWORD` under `environment` and start it with `docker compose up -d`. The folders are created next to the file.

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** run it in a VM or an LXC container that has Docker.
- **MOS:** install MariaDB from the [MOS Hub](https://mos-official.net/apps.html?search=mariadb).

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for MariaDB and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the ones the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folders under `volumes` at a share, for example `/share/Container/mariadb`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for MariaDB and paste [compose.yaml](compose.yaml).

<br>

## 4. Passwords and access

The image reads the root password and the optional database, user and user password only on the
very first start, when it creates the system databases. Changing the fields later changes nothing.
To change a password, use SQL:

```sql
ALTER USER 'root'@'%' IDENTIFIED BY 'new-password';
```

Give each app a user and a database of its own instead of root:

```sql
CREATE DATABASE nextcloud;
CREATE USER 'nextcloud'@'%' IDENTIFIED BY 'another-password';
GRANT ALL PRIVILEGES ON nextcloud.* TO 'nextcloud'@'%';
```

Port 3306 has no encryption on the LAN. Never forward it to the internet. Reach the server from
outside through a VPN such as WireGuard or Tailscale.

<br>

## 5. Connecting an app

Apps connect with host `SERVER_IP`, port `3306`, and the user, password and database you created
for them. When the app runs as another container on the same Unraid server, the server's IP
works, and so does the container name `MariaDB` on a shared custom network. An app that asks for
MySQL takes the same details.

**From another machine** (the client asks for the password):

```bash
mariadb -h SERVER_IP -u root -p
```

HeidiSQL, DBeaver and phpMyAdmin connect the same way.

<br>

## 6. Configuration

Every field is shown in the template. Fields you rarely touch are under **Show more settings**.

| Field | Variable / path | Default | Notes |
|---|---|---|---|
| MariaDB Port | `3306` | `3306` | |
| Data | `/var/lib/mysql` | `/mnt/user/appdata/mariadb` | every database, **must be mapped** |
| Root Password | `MARIADB_ROOT_PASSWORD` | - | masked, **required**, first start only |
| Database | `MARIADB_DATABASE` | - | optional, first start only |
| User | `MARIADB_USER` | - | optional, first start only |
| User Password | `MARIADB_PASSWORD` | - | masked, needed with a user |
| Auto Upgrade | `MARIADB_AUTO_UPGRADE` | `1` | advanced |
| Extra Parameters | `--health-cmd=...` | | the health check |

Server settings such as `innodb_buffer_pool_size` go into a file of your own. Add a path that maps
a folder, for example `/mnt/user/appdata/mariadb-conf`, to `/etc/mysql/conf.d`, put a `.cnf` file
there and restart:

```ini
[mariadb]
innodb_buffer_pool_size = 1G
```

<br>

## 7. Backup & restore

A copy of the data folder is only consistent when the container is stopped, which the Unraid
**CA Backup** plugin does for you. A dump works while the server runs. Put the root password in
`MARIADB_ROOT_PASSWORD` in the terminal first:

```bash
docker exec MariaDB mariadb-dump -u root -p"$MARIADB_ROOT_PASSWORD" --all-databases --single-transaction > /mnt/user/backups/mariadb.sql
```

To restore it:

```bash
docker exec -i MariaDB mariadb -u root -p"$MARIADB_ROOT_PASSWORD" < /mnt/user/backups/mariadb.sql
```

<br>

## 8. Updates and the lts tag

Hit **Force Update** in the Docker tab. While the `lts` tag stays on the same release series, an
update only brings bug and security fixes. When MariaDB names a newer long-term release, the tag
moves to it, and the next start upgrades the system tables by itself (look for
`[Entrypoint]: MariaDB upgrade` in the log).

A database that a newer release has opened cannot go back to an older one, so take a dump before
an update that moves to a new series. To stay on one series, change **Repository** to a version
tag such as `mariadb:11.8`.

<br>

## 9. Troubleshooting

<details><summary><b>Access denied for user 'root'</b></summary>

The root password was set on the first start, and changing the field afterwards did not change
it. Use the password from the first start. If it is lost, see MariaDB's
[guide to resetting the root password](https://mariadb.com/kb/en/resetting-the-root-password/).
</details>

<details><summary><b>The container stays "unhealthy"</b></summary>

The health check could not connect. Look at the log for the reason. A data folder taken over from
another MariaDB container may lack the login the health check uses. With **Auto Upgrade** at `1`,
as in this template, the container creates it on the next start, so restart it once.
</details>

<details><summary><b>Port 3306 is already in use</b></summary>

Another MariaDB or MySQL container already uses it. Set a free host port such as 3307 in
**MariaDB Port** and use that port in the apps.
</details>

<details><summary><b>An app reports "Server has gone away" during large imports</b></summary>

Raise `max_allowed_packet` in a config file as shown in [Configuration](#6-configuration).
</details>

<br>

## 10. License

This template is MIT-licensed (see [LICENSE](../LICENSE)). MariaDB Server is developed by the
[MariaDB Foundation](https://mariadb.org) and the community and released under the
[GNU General Public License v2](https://github.com/MariaDB/server/blob/main/COPYING). The sea lion
logo belongs to MariaDB, and this repo only packages the official image for Unraid.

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
