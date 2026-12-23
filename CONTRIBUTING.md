# Contributing to Homing

## Delivery and tracker

GitHub Issues in `Hezric/Homing` is the formal tracker. A specification is a parent issue; implementation tickets are native sub-issues. Use `gh issue create` and `gh api repos/Hezric/Homing/issues/<parent>/sub_issues -F sub_issue_id=<child-database-id>` to attach them. Dependencies are explicit issue links in the body. This declaration is complete: no separate tracker setup document is required, and formal delivery stays in Issues rather than `.scratch/`.

Labels map ticket state: `ready-for-agent` -> `in-progress` -> `done`; a blocked ticket uses `blocked` with the exact prerequisite. Accepting completion closes the ticket and records its commit/PR plus verification; close the parent when every sub-issue is accepted. Use Git and Issues for progress. Canonical domain language belongs in root `GLOSSARY.md` when needed, architectural rationale in `docs/adr/`, and delivered behavior in `docs/features/`. Create these lazily for real consumers. See [Public collaboration](AGENTS.md#public-collaboration).

## Delivery closeout

Finish the authorized delivery before ending: land the verified changes on main through the applicable CI, signing, and review gates; close completed delivery issues with evidence; safely remove owned temporary branches and test resources by exact identity; and synchronize both READMEs with the actual public result. Complete release, distribution, installation, and readback when already authorized; report missing authorization or prerequisites as remaining work. Confirm integration through the merged PR or main reachability before deleting delivery branches; preserve unmerged work, user-owned long-lived branches, and unrelated resources.

For a bounded task, resolve its delivery issues and PRs without sweeping unrelated backlog. When the user explicitly requests whole-repository closeout, inventory every open issue and PR in each named repository and give each a real disposition: complete and verify applicable work; close duplicate, obsolete, or incompatible proposals with the reason; retain genuinely unresolved items with their exact blocker and report them to the designated coordinator or user. Never merge failing CI, bypass signature/review gates, or close unresolved work merely to reach zero open items. State actual main, PR/issue, release/install, verification, cleanup, and remaining-work status in the handoff.

## Git and checks

- Work on `<type>/<short-desc>` branches and open one squash PR per coherent change. Every commit and PR title follows scoped Conventional Commits in `cchk.toml`, lowercase where meaning permits. Use a scoped `feat` for the initial product.
- Sign every commit and release tag with a GitHub-registered signing key. Never turn off signing to work around an unavailable key; retain work locally and restore signatures before publishing.
- GitHub CI is the test authority. Local runs are builds and simulated tests; install missing development tools through Scoop. Run the CI commands in [`.github/workflows/ci.yml`](.github/workflows/ci.yml) before delivery. Required job names are `test` and `policy`. Preserve both names when adding platform jobs.
- Keep Wi-Fi tests simulated. A saved Homing configuration enables reconnect on launch; use a separate safe hardware session for native network changes. Never change Wi-Fi carrying remote sessions. `vp run dev` previews only the frontend and is safe.
- Main is signed and linear, with strict current checks and no force pushes, deletion, or bypass actors. Maintainers squash-merge with the PR title and body, verify GitHub's resulting signature, and delete merged branches. A direct update requires that exact signed SHA to have passed CI on another branch against current main.
- Update a stale PR by rebasing locally onto `origin/main`, re-signing rewritten commits, and pushing with `--force-with-lease` to its development branch. Re-run checks.
- Dependabot keeps native `dependabot/` branch names; only its branch-name check is exempt. Weekly grouped updates configured in `.github/dependabot.yml` require scoped messages, green checks, signatures, and squash merging.
- Run `python -B tools/test_product_policy.py` and `python -B tools/product_policy.py` before delivery. Keep headers within 72 characters and aim for 50. Use lowercase prose, preserve brand casing and reserve backticks for technical tokens. Explain one change in a sentence or list multiple changes with `- ` bullets. Keep both README languages synchronized.

## Build from source

On Windows 11, install stable MSVC Rust, Visual Studio C++ Build Tools, Node.js LTS, WebView2 and Vite+. Run `vp install --frozen-lockfile`, `vp run test`, `vp run test:rust` and `vp run build:app`. The executable is `src-tauri/target/release/homing.exe`. Build verification reads file metadata without launching; launching can change real audio or reconnect Wi-Fi. `vp run dev` is the simulated frontend preview. Both native entries use the [project build cache](docs/features/build-cache.md); run `pwsh -NoProfile -File scripts/test-build-cache.ps1` to verify its cleanup.

## Release

Release only on explicit user instruction. The single `Release due` issue is advisory: security/breaking change, five user-visible changes, or one after 30 days. Ship an immediate change with its version bump and changelog in the same PR under a descriptive scoped Conventional Commit title. A release without an accompanying change uses a separate `chore(release): prepare the release` PR containing only version bumps, changelog updates and lockfile version fields. Preserve merged history and never move an existing tag.

Use git-cliff with `cliff.toml` and update the version fields in `package.json`, `package-lock.json`, `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`, and `src-tauri/tauri.conf.json` together. After the tested squash merge, verify its signature and create a signed annotated immutable `vX.Y.Z` tag. The release workflow validates the source, builds portable archives with dependency notices, and publishes changelog notes and SHA256. Verify the downloaded artifacts and signatures before reporting a release.

Report vulnerabilities privately using the repository Security tab. Contributions use the repository's MIT license.
