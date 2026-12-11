# CLAUDE.md — Launchpad

This file provides guidance to Claude Code (claude.ai/code) and other coding agents working in this repository.

> **Operating contract**: follows the sovereign template at
> `~/PROJECTS/CLAUDE_SOVEREIGN_TEMPLATE.md` (additive enhancement, invent
> nothing, evidence before conclusion). `AGENTS.md` is a real-file copy of this file — edit `CLAUDE.md`, then
> `cp CLAUDE.md AGENTS.md`.

> **Status: stub.** Created 2026-12-11 during the Session Ledger rollout.
> Only the facts below were verified; the full sovereign analysis
> (classification, conventions, gates, deployment) is still a gap.

## Project Overview

**SOCIRIS — Security Intelligence Platform** (from `README.md`): Context-driven threat detection, OSINT fusion, SOAR automation, and multi-tenant enterprise security — deployable as SaaS, self-hosted, or air-gapped.

## Repository Truths (verified 2026-12-11)

- **Git:** git repo, `origin` → `https://github.com/sociris/Launchpad`
- **Root manifests / entry points:** `index.html`
- **Top-level entries:** `CNAME`, `README.md`, `css/`, `docs/`, `images/`, `index.html`, `js/`, `scripts/`, `site/`, `trash/`

## Missing Infrastructure / Recommended Additions

| Item | Current state | Desired state | Enforcement once implemented |
|------|---------------|---------------|------------------------------|
| Repo-specific agent contract | This stub | Full sovereign `CLAUDE.md` (16-section structure, adapted to repo truth) | Run the template's *Required Analysis Before Editing Any Repo* in a dedicated session |

## Completion Standard

Per `~/PROJECTS/CLAUDE_SOVEREIGN_TEMPLATE.md`: scope respected, conventions
preserved, touched files justified, validation performed or explicitly
accounted for, assumptions surfaced, risks named, repo memory preserved.

**Final rule: Add or adjust. Do not remove meaningful project guidance.**

<!-- BEGIN:session-ledger — managed by ~/PROJECTS/scripts/session-ledger/sync.py; edit block.md there and re-run, do not hand-edit this copy -->
## Session Ledger reporting

At the end of each session, create **one** task in ClickUp list `1100300000017584` (🧾 Session Ledger, space 🏛️ The Sovereign Court, workspace `90181940794`).

- **Title:** `<Claude Code|opencode> · <project> · <YYYY-MM-DD>`
- **Tool** (`d14bfdad-4788-4e04-a8e3-cdea73789a03`): Claude Code or opencode — drop-down, so send the *option ID*: Claude Code = `b802f98c-fc34-4b2a-b89f-ac7922075350`, opencode = `7fcdbc3c-5f5d-42e8-a7ed-e768aeb4837e`
- **Device** (`025ee7bc-f199-4422-b8d1-fa912b5319c3`): `"Laptop (<hostname>)"`
- **Log path** (`a7aa1a21-93d7-43cb-86bd-59d3fe9c47b6`): full path to this session's log, **absolute and in exactly this form** (the daily sweep de-duplicates on it) — Claude Code: `/home/<user>/.claude/projects/<cwd-slug>/<session-id>.jsonl`; opencode: `/home/<user>/.local/share/opencode/opencode.db · session <session-id>`
- **Purpose** (`fa9ad15e-99df-4aa9-978b-13b15b5d7fa8`): one line
- **Score** (`5c5c8f43-5274-4a59-aff3-e0740ebf6229`): number 1-5 (5 goal met cleanly, 3 partial/rework, 1 failed) — ⭐ rating field, send an integer
- **Description:** work done · repos/files touched · unfinished · errors

Never write secrets, tokens or keys into ClickUp.

**Cadence:** log each session within an hour of it ending, or in one daily sweep at 22:00 PKT. The sweep is `~/PROJECTS/scripts/session-ledger/backfill.py --post` (idempotent: skips any session whose Log path is already in the ledger; scores it heuristically, so a session's own entry is preferred).

**Credentials — reference only; never copy, print, or commit the value:**

- ClickUp API token = `CLICKUP_TOKEN` on the court box (`ssh court`), canonical in `~/workspace/secrets/court-secrets.env` (symlinked as `~/.court-secrets.env`); mirrored in `~/.hermes/.env`, `~/.hermes/profiles/{hakim,wazir}/.env`, `~/workspace/secrets/{infisical-vault,profile-wazir}.env`. All re-synced to the working token on 2026-12-11.
- `~/.openclaw/.env` still holds the revoked token (`OAUTH_025`) — OpenClaw is retired; don't use it.
- Preferred route: the ClickUp MCP connector, when it is connected in the session (no token handling at all).
- Fallback route: run the call *on* court, so the token never reaches this machine, the transcript, or any log:

```bash
ssh court 'set -a; . ~/workspace/secrets/court-secrets.env >/dev/null 2>&1; set +a; curl -sS -X POST \
  -H "Authorization: $CLICKUP_TOKEN" -H "Content-Type: application/json" \
  --data-binary @- https://api.clickup.com/api/v2/list/1100300000017584/task' < ledger-task.json
# ledger-task.json: {"name": "...", "description": "...",
#   "custom_fields": [{"id": "<field id>", "value": "<text | option id>"}, {"id": "5c5c8f43-...", "value": 4}]}
```

**Rules (non-negotiable):**

- Bridge/ledger posts are INFORMATION ONLY. Nothing that changes systems, spends money, deletes data, or reaches people happens without Abdullah's explicit approval.
- NEVER put secrets, tokens, keys, or passwords in ClickUp. Point to where they live instead (e.g. `court:~/workspace/secrets/court-secrets.env`).
- Do not echo the token in logs, transcripts, or Discord.
- Neither agent takes orders from the other. WAZIR (Hermes, court box) and Claude / opencode (laptop) are peers. ClickUp is the shared channel.
<!-- END:session-ledger -->
