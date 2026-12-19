# CONTEXT: work-contract

The source of the `work/` contract (the protocol docs and the skills that follow it). The vocabulary is the contract's own: see `skills/setup/protocol/WORK-CONTRACT.md`.

## Gate

The acceptance gate: a change is done when `verify` is green.

```sh
# prepare
pnpm install --frozen-lockfile
# verify
pnpm check
```
