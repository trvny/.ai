# Codex Universal

Copy [workflow](../.github/workflows/universal-codex.yml) into the target repository's `.github/workflows/`. Disabled until `CODEX_UNIVERSAL_ENABLED=true` (Actions variable).

| Trigger | Mode |
| --- | --- |
| Comment/review starts with `@codex` or `/codex` | Read-only |
| Add `codex` label | Read-only |
| Actions → Codex Universal → Run workflow | Review / investigate / patch |
| Non-draft PR updates | Read-only; additional `CODEX_UNIVERSAL_AUTO=true` |

```sh
gh variable set CODEX_UNIVERSAL_ENABLED --body true
gh secret set OPENAI_API_KEY
gh workflow run universal-codex.yml -f pr=42 -f task="Check auth boundaries" -f effort=high
```

Optional: `CODEX_MODEL`, `CODEX_EFFORT`, `CODEX_VERSION` (CLI/proxy version). Manual overrides win.
OIDC instead of key: `CODEX_AUTH=oidc`, `CODEX_IDENTITY_PROVIDER_ID`, `CODEX_SERVICE_ACCOUNT_ID`. Restrict OpenAI workload identity to the trusted repo/workflow/ref. OIDC runs alone receive `id-token: write`. Never pass both auth methods.

Write collaborators only; actor and rerun actor checked. Same-repo PRs only; default-branch dispatch. No `pull_request_target`. Read-only token and Codex permission profile; PRs inspected via Git objects, never checked out. Patch mode explicit, default branch only, workspace-only, 7-day artifact. Separate comment publisher. No auto-commit/merge. API usage billed separately; no calls while disabled. Workflow runs may appear as skipped.

[Action](https://github.com/openai/codex-action) · [Docs](https://learn.chatgpt.com/docs/github-action)
