<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="Happier Server for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://github.com/happier-dev/happier"><img src="https://img.shields.io/badge/Upstream-Happier-2a2830?style=for-the-badge&logo=github&logoColor=white" alt="Upstream Happier" height="36"></a>&nbsp;
  <a href="https://hub.docker.com/r/happierdev/relay-server"><img src="https://img.shields.io/badge/Image-happierdev%2Frelay--server-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>Happier Server</b>, the relay of Happier. Happier
lets you follow and steer coding agents such as Claude Code and Codex from your phone,
end-to-end encrypted, and this relay keeps your devices in sync on your own server. It uses
the <b>official</b> <code>happierdev/relay-server</code> image with its built-in SQLite
database and keeps everything in one appdata folder.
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
2. [What this template sets up](#2-what-this-template-sets-up)
3. [Quick Start on Unraid](#3-quick-start-on-unraid)
4. [Connecting your devices](#4-connecting-your-devices)
5. [Security and privacy](#5-security-and-privacy)
6. [Configuration](#6-configuration)
7. [Backup & restore](#7-backup--restore)
8. [Updating](#8-updating)
9. [Troubleshooting](#9-troubleshooting)
10. [License](#10-license)
11. [How AI is used here](#11-how-ai-is-used-here)
12. [Support this project](#12-support-this-project)

<br>

## 1. What is this?

An **Unraid Community Applications template** for Happier Server, the relay of [Happier](https://happier.dev).
It deploys the official [`happierdev/relay-server`](https://hub.docker.com/r/happierdev/relay-server)
image. Happier has three parts. The CLI and its background service, the daemon, run on the
computers where your coding agents work, with your repositories and your own subscriptions.
The apps for phone, desktop and browser are where you watch the sessions, answer questions,
approve changes and start new work. The relay sits in between and passes the encrypted
messages along, so a session you start at your desk shows up on your phone.

Happier Cloud can be the relay for you. This template runs your own instead, so the relay,
its accounts and its database stay on your server. The image also serves the Happier web
app, so one container is all you need.

<br>

## 2. What this template sets up

| What | Why |
|---|---|
| One appdata folder (`/data`) | The SQLite database, uploaded files and the generated master secret survive a recreate or update. |
| Public URL and Web App URL | QR codes, pairing links and the web app use the address your devices actually reach. |
| Master Secret as a masked field | Optional. Left empty, the relay generates one and keeps it in appdata. |
| `--user 99:100` | The relay writes its files as nobody:users, like the rest of your appdata. The image's own user is UID 1000, which cannot always write to a folder Unraid created. |
| `--memory=512m` | A ceiling for the whole container. The relay used about 115 MB when idle in my test. |
| Heartbeat off | The anonymous daily heartbeat to the Happier developers is switched off. |
| Dashboard labels | Homepage, Glance and other dashboards that read container labels pick Happier up with its name and logo. |

<br>

## 3. Quick Start on Unraid

1. **Apps** tab, search **Happier Server** (by junkerderprovinz), **Install**.
2. Give the relay an HTTPS address. In Nginx Proxy Manager, SWAG or another reverse proxy,
   forward a hostname such as `happier.example.lan` to the server's IP on port 3005 and switch
   on WebSocket support. With Tailscale, `tailscale serve` on the Unraid host does the same
   and gives you an `https://...ts.net` address.
3. Enter that address as **Public URL** and **Web App URL**, for example
   `https://happier.example.lan`.
4. **Apply**. The relay is ready within a few seconds. `https://happier.example.lan/health`
   should answer `{"status":"ok"}`.
5. Open the address in a browser or a Happier app and create your account, as in the next
   section.

`http://<server-ip>:3005` is fine for a quick check, but the web app needs HTTPS for its
encryption and shows an error page over plain HTTP.

### Other Docker hosts

[compose.yaml](compose.yaml) runs the relay on any Linux server with Docker. Put it in a folder of its own, set the two URLs and start it with `docker compose up -d`. The data folder is created next to the file. Outside Unraid the compose file runs the container as root, because Docker creates that folder as root and the image's own user could not write to it.

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** Happier has its own [Proxmox guide](https://docs.happier.dev/self-hosting/proxmox), or run the compose file in a VM or an LXC container that has Docker.

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for Happier and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the `appdata` folder the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folder under `volumes` at a share, for example `/share/Container/happier`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for Happier and paste [compose.yaml](compose.yaml).

<br>

## 4. Connecting your devices

Every phone, browser and computer has to use the same relay and the same account. A computer
approved from a phone that is signed in elsewhere does not show up.

1. **Create your account.** Open the web app at your relay's address, or install the Happier
   app on your phone ([downloads](https://happier.dev/download)) and add the relay's address
   under **Relay settings**. Then create an account. There is no password: the account is a
   key on your device. Back it up under **Settings → Account**, because it is the only way
   into the account on a new device.
2. **Add more phones or browsers** with device linking (**Add your phone** or
   **Restore account** in the app), not with a second account.
3. **Point each computer that runs agents at the relay.** Install the CLI
   (`curl -fsSL https://happier.dev/install | bash` on Linux and macOS,
   `iwr https://happier.dev/install.ps1 -useb | iex` on Windows) and run:

   ```bash
   happier setup --relay https://happier.example.lan
   ```

   Setup saves the relay, installs the background service and asks you to approve the
   sign-in on your phone or in the web app. `happier auth login` on its own signs in to
   Happier Cloud unless a relay is already selected, so start with `setup`. The desktop app
   does the same without a terminal: pick your relay, sign in and use **Set up this computer**.

To keep Happier Cloud and your relay side by side on one computer, save the relay as a
profile and switch to it:

```bash
happier server add --name home --server-url https://happier.example.lan --webapp-url https://happier.example.lan --use
```

<br>

## 5. Security and privacy

- Messages and session content are encrypted on your devices before they are sent, and the
  keys stay with your account. The relay stores the ciphertext and the metadata it needs to
  route it: account IDs, timestamps, sizes, the order of sessions and messages, and the push
  token of your phone. A notification carries only a counter. All of this holds while the
  storage policy stays at its default, `required_e2ee`. Setting
  `HAPPIER_FEATURE_ENCRYPTION__STORAGE_POLICY` to `optional` or `plaintext_only` lets the
  relay store readable text, so leave it alone unless you want the server to read your
  sessions.
- Logins of connected services such as GitHub, and your account settings, are sealed with the
  master secret instead of your device key. Whoever has the appdata folder with the master
  secret can open them, so treat backups of that folder like a password store.
- Anyone who reaches the relay can create an account on it. Do not forward port 3005 to the
  internet, and reach it from outside over a VPN such as Tailscale or WireGuard. Once your
  account exists, you can set **Anonymous Signup** to `false`: your account keeps working and
  nobody can add a new one.
- Your backed-up key is the account. Whoever has it can sign in as you and read your
  sessions. Keep it somewhere safe and remove devices you no longer use.
- The agents run on your computers. What they can touch depends on that machine and the
  agent's own permission settings, and this container has no say in it.
- The relay would send the Happier developers one anonymous heartbeat a day with a random
  instance ID, the version, the database type and the operating system. It is off in this
  template.

<br>

## 6. Configuration

Every field is shown in the template. Fields you rarely touch are under **Show more settings**.

| Field | Variable / path | Default | Notes |
|---|---|---|---|
| Relay Port | `3005` | `3005` | API, realtime connection and web app |
| Data | `/data` | `/mnt/user/appdata/happier` | everything the relay keeps, **must be mapped** |
| Public URL | `HAPPIER_PUBLIC_SERVER_URL` | - | required, the HTTPS address your devices reach |
| Web App URL | `HAPPIER_WEBAPP_URL` | - | required, usually the same as the Public URL |
| Master Secret | `HANDY_MASTER_SECRET` | - | optional, masked, `openssl rand -hex 32` |
| Anonymous Signup | `AUTH_ANONYMOUS_SIGNUP_ENABLED` | `true` | advanced, `false` once your account exists |
| Trusted Proxy | `HAPPIER_SERVER_TRUST_PROXY` | - | advanced, your reverse proxy's IP |
| Instance Heartbeat | `HAPPIER_INSTANCE_PING` | `0` | advanced, `1` sends the anonymous heartbeat |
| Metrics | `METRICS_ENABLED` | `false` | advanced, `true` starts an unprotected metrics server on port 9090 |

Further settings, such as GitHub or OIDC sign-in, retention and rate limits, are in Happier's
[environment variable reference](https://docs.happier.dev/self-hosting/env). Add them with
Unraid's **Add another Path, Port, Variable...**.

<br>

## 7. Backup & restore

Everything is in `/mnt/user/appdata/happier`: the database `happier-server-light.sqlite` with
its `-wal` and `-shm` files, uploaded files under `files/`, and `handy-master-secret.txt` if
you left Master Secret empty. Back up the whole folder while the container is stopped, which
the Unraid **CA Backup** plugin does for you. A copy taken while the relay runs can miss the
last writes that still sit in the `-wal` file.

To restore, stop the container, put the folder back and start it again. Use the same master
secret as before, or every device has to sign in again.

<br>

## 8. Updating

`:stable` follows Happier's stable server releases (0.2.28 at the time of writing). Hit
**Force Update** in the Unraid Docker tab, and the database is migrated on the next start. To
stay on one release, pin the image digest from
[Docker Hub](https://hub.docker.com/r/happierdev/relay-server/tags) on the **Repository**
field. The release notes are on [docs.happier.dev](https://docs.happier.dev/releases).

<br>

## 9. Troubleshooting

<details><summary><b>The web app shows an error about WebCrypto or a secure context</b></summary>

You opened it over plain HTTP. Browsers only allow the encryption the web app needs over HTTPS
or on localhost. Open it at your HTTPS address.
</details>

<details><summary><b>Computers register, but stay offline</b></summary>

Your reverse proxy does not pass WebSockets through, or it closes idle connections too early.
Switch on WebSocket support for the host and allow long-lived connections on `/v1/updates`.
</details>

<details><summary><b>The QR code or pairing link does not contain my relay</b></summary>

**Public URL** is empty or points at an address the phone cannot reach. Set it to your HTTPS
address and restart the container.
</details>

<details><summary><b>The container stops right after the start with EACCES in the log</b></summary>

The appdata folder is not writable for 99:100. Run
`chown -R 99:100 /mnt/user/appdata/happier` in the Unraid terminal and start the container
again.
</details>

<details><summary><b>A computer I approved does not show up</b></summary>

It is signed in to another relay or another account. Run `happier setup --relay` with your
relay's address on that computer and approve the sign-in with the same account.
</details>

<br>

## 10. License

This template is MIT-licensed (see [LICENSE](../LICENSE)). Happier itself is made by the
[Happier developers](https://github.com/happier-dev/happier) and distributed under the
[MIT License](https://github.com/happier-dev/happier/blob/dev/LICENCE). The logo belongs to
Happier, and this repo only packages the official image for Unraid.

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
