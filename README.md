# work-contract

The `work/` contract: a file-based protocol for running a project's specs, tasks and builds inside its own git repo, plus the agent skills that follow it. It needs no runner: an agent that can spawn other agents is enough, and a human can drive every step by hand.

- **The protocol** lives in [`skills/setup/protocol/`](skills/setup/protocol/WORK-CONTRACT.md). The `setup` skill copies it into each adopting repo's `work/protocol/`.
- **The skills** live in `skills/<name>/`: `setup` (adopt the contract), `to-spec`, `to-task`, `build-spec` (build one spec on its own branch with a Ralph loop), `review`, `capture-signal`, `promote`, `surface-questions`, `answer-questions`, `triage-observations`, `from-idea`, `one-shot`, `orchestrate`, `convert-from-prd-to-spec`, and `work` (the router that says which to use when).

## Install the skills

- **Nix hosts:** a package that fetches this npm tarball and exposes `skills/` as `share/agent-skills/` (see `my-boxes/packages/work-contract.nix`), linked into `~/.agents/skills`.
- **Anywhere else:** copy or symlink `skills/<name>/` into your agent harness's skills directory (for pi, `~/.agents/skills/`), from a checkout or from `node_modules/work-contract/skills/`.

## Runners

[dorfl](https://github.com/wighawag/dorfl) is a runner for this contract (claim locks, isolated builds, PRs, CI). It depends on this package at an exact version and bundles the protocol and the skills into its own package.

## License

AGPL-3.0-only.
