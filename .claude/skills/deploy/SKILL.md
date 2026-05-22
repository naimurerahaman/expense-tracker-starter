---
name: deploy
description: Deploy this project by running tests, building the production bundle, and pushing to the staging branch. Use when the user says "deploy", "ship to staging", or "push a staging build".
---

# Deploy

Runs the project's deploy pipeline end-to-end: tests, then production build, then a push to the `staging` branch.

## Steps

Run these in order. If any step fails, stop and report the failure — do not proceed to the next step.

1. **Run tests** — `npm test`
   - Note: this repo does not currently have a test runner configured (see CLAUDE.md). If the command fails with "Missing script: test" or similar, surface that to the user and ask whether to skip tests for this deploy or abort.

2. **Build the production bundle** — `npm run build`
   - Confirm `dist/` was produced. Surface any build warnings.

3. **Push to staging** — commit any build artifacts that should ship, then push the current branch to `staging` on `origin`:
   ```
   git push origin HEAD:staging
   ```
   - If the push would not be a fast-forward, stop and ask the user before force-pushing. Never force-push without explicit confirmation (see [[feedback_confirm_destructive_actions]]).

## Reporting

After a successful deploy, report:
- Test outcome (pass / skipped / N tests)
- Build output size or any warnings worth flagging
- The commit SHA that was pushed to `staging`

On failure, report which step failed and the relevant output — do not retry automatically.
