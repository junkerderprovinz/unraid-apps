<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.png">
  <img src="assets/banner.png" alt="Paperclip for Unraid" width="100%">
</picture>

<p align="center">
  <a href="https://github.com/junkerderprovinz/unraid-apps/actions/workflows/validate.yml"><img src="https://img.shields.io/github/actions/workflow/status/junkerderprovinz/unraid-apps/validate.yml?branch=main&label=Validate&style=for-the-badge&logo=githubactions&logoColor=white" alt="Validate" height="36"></a>&nbsp;
  <a href="https://paperclip.ing"><img src="https://img.shields.io/badge/Upstream-Paperclip-18181b?style=for-the-badge&logo=github&logoColor=white" alt="Upstream Paperclip" height="36"></a>&nbsp;
  <a href="https://github.com/paperclipai/paperclip/pkgs/container/paperclip"><img src="https://img.shields.io/badge/Image-paperclipai%2Fpaperclip-1d99f3?style=for-the-badge&logo=docker&logoColor=white" alt="Image" height="36"></a>&nbsp;
  <a href="https://unraid.net"><img src="https://img.shields.io/badge/Unraid-Template-f15a2c?style=for-the-badge&logo=unraid&logoColor=white" alt="Unraid" height="36"></a>&nbsp;
  <a href="../LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" height="36"></a>
</p>

<p align="center">
A plug-and-play Unraid Community Applications template for <b>Paperclip</b>, which runs a
team of AI agents like a small company, with tickets, budgets and an org chart. It uses the
<b>official</b> <code>ghcr.io/paperclipai/paperclip</code> image with its built-in database
and keeps everything in one appdata folder.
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
4. [Connecting Claude or Codex](#4-connecting-claude-or-codex)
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

An **Unraid Community Applications template** for [Paperclip](https://paperclip.ing). It
deploys the official [`ghcr.io/paperclipai/paperclip`](https://github.com/paperclipai/paperclip/pkgs/container/paperclip)
image. Paperclip treats AI agents like employees: each one has a role, a manager, a monthly
budget and a queue of tickets. An agent wakes up when a ticket is assigned to it or on a
schedule, does the work in its own workspace and reports back in the ticket. The dashboard
shows which agents are running, what they are working on, what they have spent and what
happened when.

The agents themselves are the coding tools you already know. Claude Code, Codex, OpenCode
and Gemini CLI come preinstalled in the image, and Paperclip starts them for each run. The
built-in PostgreSQL keeps tickets, runs and costs, so one container is all you need.

<br>

## 2. What this template sets up

| What | Why |
|---|---|
| One appdata folder (`/paperclip`) | Database, hourly database backups, agent workspaces, uploads and the key for stored secrets all survive a recreate or update. |
| Public URL and Allowed Hostnames | Paperclip only answers to hostnames it knows. Without the Public URL, opening it by the server's IP gives a 403. |
| Both signing secrets as masked fields | One signs the login sessions, the other the tool actions you approve. |
| Exposure dropdown, `private` by default | Keeps the instance on your LAN and lets you claim it in the browser. |
| `--pids-limit=2048` and `--stop-timeout=90` | Both come from the upstream compose file. Agent runs start many child processes, and the limit keeps a leak from starving the server. The 90 seconds let running agents finish cleanly when the container stops. |
| `--memory=4g` | A ceiling for the whole container. Raise it if you run several agents at once. |
| Telemetry off | The anonymous usage statistics Paperclip sends by default are switched off. |
| Dashboard labels | Homepage, Glance and other dashboards that read container labels pick Paperclip up with its name and logo. |

There is no PUID/PGID field. The image runs as UID 1000 and sets the owner of `/paperclip`
on every start. Forcing it to Unraid's 99/100 through `USER_UID`/`USER_GID` makes it crash
in a loop (`EACCES ... symlink 'libcrypto.so.1.1'`), because the built-in database writes
next to files that belong to UID 1000.

<br>

## 3. Quick Start on Unraid

1. **Apps** tab, search **Paperclip** (by junkerderprovinz), **Install**.
2. Set **Public URL** to the address you will open Paperclip at, with the port, for example
   `http://192.168.1.10:3100`.
3. Generate the two secrets in the Unraid terminal, one run each, and paste them into
   **Auth Secret** and **Tool Action Signing Secret**:

   ```bash
   openssl rand -hex 32
   ```

   Keep both. A new Auth Secret logs everybody out, and a new signing secret breaks
   approvals that are still waiting.
4. **Apply**. The image is about 17 GB unpacked, so the first pull takes a while.
5. Open the **WebUI** as soon as the container is up, click **Sign in / Create account**,
   create your account and then **Claim this instance**. Until somebody claims it, the
   first signed-in account on your network becomes the admin.
6. The setup wizard asks for a name for your organization, your first agent and a model
   (see the next section). Then create a project, point it at a repository and give the
   agent its first ticket.

### Other Docker hosts

[compose.yaml](compose.yaml) runs Paperclip on any Linux server with Docker. Put it in a folder of its own, fill in the three values marked `required` and start it with `docker compose up -d`. The data folder is created next to the file.

- **Synology:** see [Synology](#synology) below.
- **QNAP:** see [QNAP](#qnap) below.
- **UGREEN:** see [UGREEN](#ugreen) below.
- **Proxmox:** run it in a VM or an LXC container that has Docker.

### Synology

In Container Manager (DSM 7.2 or newer), open **Project** and click **Create**. Pick a folder for Paperclip and upload [compose.yaml](compose.yaml). Container Manager does not create missing folders, so create the `appdata` folder the file names under `volumes` in File Station first.

### QNAP

In Container Station, open **Applications** and click **Create**. Paste [compose.yaml](compose.yaml) and point the folder under `volumes` at a share, for example `/share/Container/paperclip`.

### UGREEN

In the Docker app of UGOS Pro, open **Project** and click **Create**. Pick a folder for Paperclip and paste [compose.yaml](compose.yaml).

<br>

## 4. Connecting Claude or Codex

An agent needs a model, and there are two ways to give it one:

- **A subscription.** Pick **Claude** or **OpenAI** in the setup wizard, or later under
  **Apps → Connections**. Paperclip opens the provider's sign-in page, where you sign in and copy an
  authorization code to paste back. The login is stored in appdata, and you do not need a
  shell for any of it.
- **An API key.** Enter it in the same place, or in the template's **Anthropic API Key** or
  **OpenAI API Key** field. Give the key its own spending limit at the provider as well.

Each agent then picks a model and a reasoning effort in its settings. Budgets live on the
organization, on each project and on each agent: Paperclip warns at a threshold and pauses
the agent once the limit is reached. It counts the spend the agents report, so a run that is
already going can overshoot a little.

<br>

## 5. Security and privacy

Paperclip starts programs that act on their own. Check these points before you give it
real work:

- Agents work with real rights. By default Paperclip approves every tool call an agent
  makes, so it does not stop to ask before a command. Inside the container and its
  workspaces it can run shell commands, change files, install packages and use every key, login and
  repository access you hand it. Give it a deploy key or a token limited to the one
  repository, never your personal access to everything.
- Leave **Exposure** on `private` and do not forward port 3100. If you need
  Paperclip from outside, use a VPN such as Tailscale or WireGuard, and add its hostname
  under **Allowed Hostnames**. `public` is meant for an instance behind HTTPS with the
  command-line invite (`npx paperclipai auth bootstrap-ceo` in the container console).
- Claim the instance right away. Until an admin exists, the first account that signs in
  and clicks **Claim this instance** becomes the admin.
- API keys and logins you enter in the web interface are
  encrypted with `instances/default/secrets/master.key`. Anyone with a copy of the appdata
  folder has the key too, so treat your backups like a password store.
- Tickets, code and prompts go to the model provider you connect (Anthropic, OpenAI and so
  on). The usage statistics to the Paperclip
  developers are off in this template.
- Set budgets. A looping agent can burn through a subscription quota or an API budget
  quickly. A small monthly budget per agent is the safety net.

<br>

## 6. Configuration

Every field is shown in the template. Fields you rarely touch are under **Show more settings**.

| Field | Variable / path | Default | Notes |
|---|---|---|---|
| WebUI Port | `3100` | `3100` | web interface and API |
| Data | `/paperclip` | `/mnt/user/appdata/paperclip` | everything Paperclip keeps, **must be mapped** |
| Public URL | `PAPERCLIP_PUBLIC_URL` | - | required, for example `http://192.168.1.10:3100` |
| Auth Secret | `BETTER_AUTH_SECRET` | - | required, masked, `openssl rand -hex 32` |
| Tool Action Signing Secret | `PAPERCLIP_TOOL_ACTION_SIGNING_SECRET` | - | required, masked, its own value |
| Exposure | `PAPERCLIP_DEPLOYMENT_EXPOSURE` | `private` | `private` or `public` |
| Anthropic API Key | `ANTHROPIC_API_KEY` | - | optional, masked |
| OpenAI API Key | `OPENAI_API_KEY` | - | optional, masked |
| Allowed Hostnames | `PAPERCLIP_ALLOWED_HOSTNAMES` | - | advanced, comma-separated hostnames |
| Deployment Mode | `PAPERCLIP_DEPLOYMENT_MODE` | `authenticated` | advanced, leave it |
| Disable Telemetry | `PAPERCLIP_TELEMETRY_DISABLED` | `1` | advanced, `0` sends usage statistics |

Further settings are in Paperclip's [Docker documentation](https://github.com/paperclipai/paperclip/blob/master/doc/DOCKER.md).
Add them with Unraid's **Add another Path, Port, Variable...**.

<br>

## 7. Backup & restore

Paperclip backs up its database every hour into
`/mnt/user/appdata/paperclip/instances/default/data/backups` and keeps seven days of them.
For a full backup, save the whole `paperclip` appdata folder while the container is stopped,
which the Unraid **CA Backup** plugin does for you. That folder also holds the agent
workspaces and `instances/default/secrets/`, without which the stored keys and logins
cannot be decrypted.

To restore, stop the container, put the folder back and start it again. Use the same Auth
Secret and Tool Action Signing Secret as before.

<br>

## 8. Updating

`:latest` follows Paperclip's releases, which come every week or two with dates as version
numbers, such as `2026.1207.0`. Hit **Force Update** in the Unraid Docker tab, and the database
is migrated on the next start. To stay on one release, change the tag on the **Repository**
field, for example `ghcr.io/paperclipai/paperclip:2026.1207.0`. The release notes are on
[GitHub](https://github.com/paperclipai/paperclip/releases).

<br>

## 9. Troubleshooting

<details><summary><b>"This hostname is not allowed for this Paperclip instance"</b></summary>

You opened Paperclip at an address that is not in **Public URL**. Set the Public URL to that
address, or add the hostname under **Allowed Hostnames**, and restart the container.
</details>

<details><summary><b>The container restarts with EACCES and libcrypto.so.1.1 in the log</b></summary>

`USER_UID` or `USER_GID` was added to the template. Remove both. The image has to run as
UID 1000 and fixes the owner of the appdata folder by itself.
</details>

<details><summary><b>The dashboard keeps sending me back to "Connect a model"</b></summary>

The setup wizard is not finished until an agent has a model. Connect a subscription or enter
an API key, as in [section 4](#4-connecting-claude-or-codex).
</details>

<details><summary><b>Tickets show "Recovery needed"</b></summary>

The agent they are assigned to is paused, usually because it has no model yet or has hit its
budget. Open the agent, check its connection and budget, and resume it.
</details>

<details><summary><b>The container is killed with OOMKilled</b></summary>

The memory limit is too small for the agents you run at once. Raise `--memory` under
**Extra Parameters** (advanced view), for example to `--memory=8g`.
</details>

<br>

## 10. License

This template is MIT-licensed (see [LICENSE](../LICENSE)). Paperclip itself is made by
[Paperclip](https://paperclip.ing) and distributed under the
[MIT License](https://github.com/paperclipai/paperclip/blob/master/LICENSE). The logo belongs
to Paperclip, and this repo only packages the official image for Unraid.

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
