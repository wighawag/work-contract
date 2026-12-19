# Working in work-contract (agent guidance)

This repo is the source of the `work/` contract: the protocol docs in `skills/setup/protocol/` and the skills in `skills/<name>/`. Consumers (dorfl, and every repo that ran `setup`) carry copies; edit here, never in a copy.

- **Skills and protocol docs are documents for agents.** Write them per the `writing-for-agents` skill: one paragraph per line, no em dash characters in new text.
- **The protocol is copied byte-identical** into adopting repos' `work/protocol/` by `setup` (and by `dorfl sync`). A change to a protocol doc is a contract change: say so in its changeset.
- **Every change carries a changeset** (`pnpm changeset`): patch for wording, minor for a new skill or a new contract rule, major for a rule that breaks existing repos.
- **Gate:** see the `## Gate` section of `CONTEXT.md`. Fix formatting with `pnpm format`, never by hand.

## Shipping

1. Commit with a changeset and push to `main`.
2. The `release` workflow opens a "Version Packages" PR; merge it, and the workflow publishes to npm. npm may stage the publish: the human approves it (`npm stage list work-contract`, then `npm stage approve <id>`, or the npmjs.com Staged Packages tab).
3. Downstream, once the version is public: dorfl bumps its exact `work-contract` pin and ships (its own Shipping section); `my-boxes/packages/work-contract.nix` bumps version, lockfile and hashes, and refreshes `passthru.skills` if a skill was added or removed. Converging hosts is the human's command.
