<div align="center">
  <h1>📶 Homing</h1>
  <p>让 Wi-Fi 静静归来。</p>
  <p><a href="https://github.com/Hezric/Homing/actions/workflows/ci.yml"><img src="https://github.com/Hezric/Homing/actions/workflows/ci.yml/badge.svg?branch=main" alt="持续集成"></a> <a href="https://github.com/Hezric/ScoopZephyr#install"><img src="https://img.shields.io/badge/Scoop-Zephyr-blue" alt="Scoop Zephyr"></a> <a href="https://github.com/Hezric/Homing/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT 许可"></a></p>
  <p><a href="README.md">English</a> · 中文</p>
</div>

<p align="center"><img src="docs/images/flyout.zh-CN.png" width="864" alt="Homing 浅色与深色浮窗"><br><sub>使用模拟网络的浏览器预览；Windows 中使用原生材质。</sub></p>

休眠唤醒或是路由器重启之后，Windows 电脑有时会静静掉线，或者悄悄连去别的网络——让人白白断联，远程主机甚至从此失联。Homing 守在系统托盘里，盯住你在 Windows 中已保存的目标 Wi-Fi：一旦断开或走偏，它就会请系统重新连回；想临时切去别的网络，一键即可暂停。

| 能力 | Homing | Windows 自带自动连接 | 手写 `netsh` 计划任务 |
| --- | :---: | :---: | :---: |
| 路由器重启或掉线后持续尝试重连 | ✓ | ✗ | ✓ |
| 软件 Wi-Fi 被关时先尝试恢复再重连 | ✓ | ✗ | ✗ |
| 托盘状态面板、网络选择与定时暂停 | ✓ | ✗ | ✗ |
| 不申请定位权限，也不索要网络密码 | ✓ | ✓ | ✓ |

## 安装

在装有 WebView2 的 Windows 11 上，通过 [ScoopZephyr](https://github.com/Hezric/ScoopZephyr) 安装：

```powershell
scoop bucket add zephyr https://github.com/Hezric/ScoopZephyr
scoop install zephyr/homing
```

也可从[发布页](https://github.com/Hezric/Homing/releases/latest)下载 Windows x64 便携包，对照 `SHA256SUMS` 校验后解压。已有目标时启动或保存目标都会启用重连。登录启动请另行管理；使用 Scoop 时指向 `current` 目录下的程序。

## 交给智能体

将下面的安装提示复制给你的智能体。

```text
从 https://github.com/Hezric/Homing/releases/latest 安装 Homing。
对照 SHA256SUMS 校验 Windows x64 便携包，解压并确认 homing.exe 存在；不要启动，
用 (Get-Item <homing.exe 路径>).VersionInfo.FileVersion 读取文件版本。
保留已有设置和登录启动登记。已有目标或新保存目标会启用 Wi-Fi 重连，激活前先取得授权。
通过我已有的 Skill 管理方式单独安装 homing Skill。若没有，请先询问，建议使用
npx skills add Hezric/Homing -g（Vercel skills CLI，https://github.com/vercel-labs/skills；
要求 Node.js 22.20 及以上）。确认安装位置和完整内容。
```

## 使用

单击托盘图标，打开设置，选择 Windows 中已保存的网络。点**使用当前**会填入此刻连接的网络，点**保存**才会生效并启用重连。

如果 Windows 关掉了软件 Wi-Fi 开关，Homing 会尝试先打开它再重连；硬件开关与全局飞行模式仍完全由你控制。Homing 不扫描网络，也不会索要密码。

暂停会停止重连请求，重启后自动恢复。设置默认保存在 `%APPDATA%\Homing\Homing.toml`。

Scoop 会自动启用便携数据。手动使用时，先停止程序，在 exe 旁建立空文件 `portable`，设置便会改用旁边的 `data/Homing.toml`。了解具体匹配规则、重试节奏和迁移步骤，请参阅下方说明。

[使用与行为](https://github.com/Hezric/Homing/blob/main/docs/features/wifi-reconnect.md)

便携包的 `licenses/` 中附有许可声明。
