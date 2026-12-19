# work-contract

## 0.1.0

### Minor Changes

- 75c003e: First release: the `work/` contract (protocol docs in `skills/setup/protocol/`) and its skills, moved out of dorfl so they can be used without a runner. Content is dorfl 0.17.0's skills, minus `drive-tasks` and `merge-prs`, which stay with dorfl; `build-spec` now hands its reviewer the change as a diff file, so a reviewer with no shell can read it.
