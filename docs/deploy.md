# Deploy guide

Step by step to put **crisbraatz.github.io** online on **GitHub Pages**. Tailor generated the pipeline file `.github/workflows/deploy.yml`; these steps happen in GitHub and are done by you.

## 1. Account

Ensure you are signed in to your GitHub account (`crisbraatz`) with repository admin permissions on `crisbraatz/crisbraatz.github.io`.

## 2. Credentials and secrets

No third-party tokens or repository secrets are required. `.github/workflows/deploy.yml` uses GitHub's native OIDC `id-token: write` and `pages: write` permissions via `actions/deploy-pages@v4`.

## 3. Connect the repository

1. Open `https://github.com/crisbraatz/crisbraatz.github.io/settings/pages`.
2. Under **Build and deployment → Source**, select **GitHub Actions** (instead of _Deploy from a branch_).
3. Confirm **Enforce HTTPS** is enabled.
4. Under **Settings → Branches** (or **Rulesets**), protect `main` (require pull requests or status checks from `CI` before merge, block force-pushes).

## 4. First deploy

1. Merge a [verified pull request](repository.md) into `main` (or trigger `.github/workflows/deploy.yml` manually under **Actions → Deploy to GitHub Pages → Run workflow**).
2. Wait for the `build` and `deploy` jobs to complete.
3. Verify `https://crisbraatz.github.io/`, `https://crisbraatz.github.io/en/`, `https://crisbraatz.github.io/pt-br/`, and `https://crisbraatz.github.io/crisbraatz.png`.

## 5. Backups

The site is 100% static with no database or external state; the Git history in `main` (and your local clone) is the complete source of truth.

## 6. Rollback

On a new branch from the latest `main`, revert the faulty change with `git revert <sha>`. Run verification and merge the revert through a pull request. Check the new deployment and all three routes.
