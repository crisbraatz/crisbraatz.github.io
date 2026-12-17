# Repository policy

This public personal site is maintained by one person. Work on a branch and open a pull request to `main`. Wait for [CI](../.github/workflows/ci.yml) before merging your own pull request.

## GitHub rules

Under Settings → Rules → Rulesets, target `main` with an active branch ruleset. Require a pull request with zero required approvals and the `verify` status check from GitHub Actions. Block force pushes and deletion. No additional tag restrictions are planned.

Check the effective rules and confirm that a pending or failed check blocks merging. The active ruleset requires `verify` from GitHub Actions.

[Pages deployment](deploy.md) starts independently on pushes to `main`. Check both workflows after merging.
