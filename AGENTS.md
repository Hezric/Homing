<!-- hezric-kit: rev=9 -->
# Scope

GitHub hosts the canonical public product repository at Hezric/Homing.

Homing is a Windows-only Rust + Tauri tray app that keeps a saved Wi-Fi network reachable. Keep all network operations behind `WifiBackend` and test with simulated networks; never disconnect, reconnect or launch with an existing configuration while remote sessions are active.

## Authorities

Start with [README](README.md). Before changing reconnect, settings or flyout behavior read [wifi reconnect](docs/features/wifi-reconnect.md). Before building or checking locally read [build from source](CONTRIBUTING.md#build-from-source) and [build cache](docs/features/build-cache.md). Before native tooltip, material, motion or update-retention checks, read [tray verification](https://github.com/Hezric/Linen/blob/main/docs/verification.md). Before committing or releasing read [Git and checks](CONTRIBUTING.md#git-and-checks) and [Release](CONTRIBUTING.md#release). GitHub Issues is the tracker.

## Verification

With Windows 11, Rust, Node.js, WebView2 and Vite+ prepared as in [build from source](CONTRIBUTING.md#build-from-source), run `vp install --frozen-lockfile`, `vp run test`, `vp run test:rust` and `vp run build:app`; run local Cargo and Tauri commands through `pwsh -NoProfile -File scripts/with-build-cache.ps1 <tool> <arguments>`. Build verification reads file metadata without launching. Run `python -B tools/test_product_policy.py` and `python -B tools/product_policy.py` offline. Run `truing validate .` locally and `truing run .` before landing.

## Capability contracts

Update the corresponding `docs/features/` contract and its tests together. Keep startup external and destroy the flyout on dismissal.

## Public collaboration

Obtain a one-time PIN before opening a public issue, pull request or discussion. Sign commits and release tags with SSH. Direct updates to linear main require verified signatures and green checks for the exact commit.

Public source, issues, PRs, commits, and documentation are English; `README.zh-CN.md` is the synchronized Chinese version of authoritative `README.md`, phrased natively rather than translated literally. The README and the GitHub About description keep a literary, humane voice; commands, options, and facts stay exact.

Before creating issues or planning delivery, read [Delivery and tracker](CONTRIBUTING.md#delivery-and-tracker). Before committing or integrating, read [Git and checks](CONTRIBUTING.md#git-and-checks). Before handing off, follow [Delivery closeout](CONTRIBUTING.md#delivery-closeout).
