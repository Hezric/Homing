<div align="center">
  <h1>📶 Homing</h1>
  <p>A quiet way back to your Wi-Fi.</p>
  <p><a href="https://github.com/Hezric/Homing/actions/workflows/ci.yml"><img src="https://github.com/Hezric/Homing/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI"></a> <a href="https://github.com/Hezric/ScoopZephyr#install"><img src="https://img.shields.io/badge/Scoop-Zephyr-blue" alt="Scoop Zephyr"></a> <a href="https://github.com/Hezric/Homing/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a></p>
  <p>English · <a href="README.zh-CN.md">中文</a></p>
</div>

<p align="center"><img src="docs/images/flyout.en.png" width="864" alt="Homing flyout in light and dark themes"><br><sub>Browser preview with simulated networks. Windows uses its native material.</sub></p>

After a sleep/wake cycle or a router reboot, a Windows PC can sit disconnected—or drift onto the wrong network—leaving you offline or locked out of a remote session. Homing quietly watches a saved Windows Wi-Fi network from the tray and asks Windows to reconnect whenever it slips away, with a one-click pause when you want to stay elsewhere.

| Capability | Homing | Windows auto-connect | Hand-written `netsh` scheduled task |
| --- | :---: | :---: | :---: |
| Keeps retrying after router reboots or dropouts | ✓ | ✗ | ✓ |
| Re-enables a software-off Wi-Fi radio before reconnecting | ✓ | ✗ | ✗ |
| Tray status, saved-network picker, and timed pause | ✓ | ✗ | ✗ |
| Works without Location permission or password prompts | ✓ | ✓ | ✓ |

## Install

On Windows 11 with WebView2, install from [ScoopZephyr](https://github.com/Hezric/ScoopZephyr):

```powershell
scoop bucket add zephyr https://github.com/Hezric/ScoopZephyr
scoop install zephyr/homing
```

Or download the Windows x64 archive from [Releases](https://github.com/Hezric/Homing/releases/latest), verify `SHA256SUMS`, and extract it. Launching with an existing target or saving a target enables reconnect. Manage login startup separately; with Scoop, point it at the `current` executable.

## Use with an agent

Copy this installation prompt to your agent.

```text
Install Homing from https://github.com/Hezric/Homing/releases/latest.
Verify the Windows x64 archive against SHA256SUMS, extract it, and check
homing.exe exists and read (Get-Item <path-to-homing.exe>).VersionInfo.FileVersion
without launching. Preserve settings and startup registration.
An existing or newly saved target enables Wi-Fi reconnect; ask before activation.
Install the homing Skill separately through my existing Skill manager. If I have
none, ask first and recommend npx skills add Hezric/Homing -g (Vercel skills CLI,
https://github.com/vercel-labs/skills; Node.js 22.20+). Verify its path and contents.
```

## Use

Click the tray icon, open settings, and pick a Wi-Fi network already saved in Windows. **Use current** fills in the network you are on; **Save** applies it and enables reconnect.

If Windows turns off the software Wi-Fi switch, Homing tries to turn it back on before reconnecting. Hardware switches and global airplane mode stay under your control. Homing never scans for networks or asks for passwords.

Pause stops reconnect requests, and restarting resumes them. Settings default to `%APPDATA%\Homing\Homing.toml`.

Scoop enables portable data automatically. Outside Scoop, stop the app and create an empty `portable` file beside the executable; settings then use `data/Homing.toml`. See the behavior guide below for exact matching rules, retry timing, and migration steps.

[Usage and behavior](https://github.com/Hezric/Homing/blob/main/docs/features/wifi-reconnect.md)

The portable archive includes license notices in `licenses/`.
