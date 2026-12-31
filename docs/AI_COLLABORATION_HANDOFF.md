# AI Collaboration Handoff: Listening Atlas
Date: 2026-12-31

This is a public, sanitized handoff for agents reviewing the Listening Atlas prototype. It deliberately excludes personal listening history, Spotify exports, OAuth codes, access/refresh tokens, API keys, Supabase secrets, and private account data.

## 1. Repository and project boundary

- Public collaboration repository: https://github.com/davalente5/listening-atlas
- Listening Atlas is a mobile-first music-history observatory prototype.
- Keep Listening Atlas separate from Veyra. Do not reuse Veyra credentials, database tables, project refs, or production resources.
- The public repository is a static React 19 + TypeScript + Vite prototype. Its artist names, tracks, listening hours, and chart values are illustrative sample data.
- It is not connected to Spotify, ListenBrainz, Veyra, Supabase, or any personal listening-history account.
- Do not present sample values as real statistics.

## 2. Verified source review and correction of an unverified report

A report circulated claiming that Listening Atlas PR #25, commit `4e416d264e1a8dee00ac503593e4a48033b0dcb3`, introduced Spotify playback observation, Supabase reads, replay guards, a `listen_history` table/column, and Vercel workflow changes.

That claim is **not verified**:
- GitHub could not find that commit SHA in either `davalente5/listening-atlas` or the separate development repository `davalente5/listening-atlas-`.
- No PR #25 was returned for either repository.
- The public repository's current source is a static demo. Its `src/App.tsx` contains hard-coded sample artists/tracks and illustrative listening activity; it has no Spotify or Supabase API client.
- The private development repository's inspected branch likewise contains a static demo. Its README and agent instructions explicitly say there is no Spotify OAuth, token, database, Veyra connection, or production data.
- Therefore the claimed line numbers, code paths, RLS migration, and “production-ready” conclusion must not be treated as evidence. Obtain an actual PR URL, commit SHA, and repository before reviewing such claims.

Technical cautions:
- Do not invent Spotify scopes or endpoints. The official scope for recent plays is `user-read-recently-played`; `user-read-latestly-played` is not a documented Spotify scope. The endpoint is `GET https://api.spotify.com/v1/me/player/recently-played`; it reads the current authenticated user's history and does not accept a `user_ids` parameter.
- Spotify's Web API does not provide a general playback WebSocket endpoint as claimed in the report.
- A read of a row cannot set a database flag; `replay_triggered` must be part of an explicit, authenticated write path if ever required.
- Do not add an unused `replay_triggered` column or migration without a real product requirement and reviewed migration plan.

## 3. Current product direction

1. Finish the static mobile-first dashboard and accessible artist constellation.
2. Add tests, type-checking, and build verification.
3. Define a documented read-only data contract.
4. Add a server-side adapter only after source-of-truth and privacy design are reviewed.
5. Reconcile every metric against its source and disclose coverage gaps.
6. Never expose credentials or raw listening-history exports to the browser or public Git.
7. Preview first. No production deployment, database migration, Spotify write action, or publication beyond this public documentation PR without explicit owner approval.

## 4. ListenBrainz as a possible future source

The account owner reports completing a Spotify-history import into ListenBrainz and connecting Spotify in ListenBrainz settings. This is not yet a technical integration with this repository.

Before using ListenBrainz in Atlas:
- Treat ListenBrainz as a separate source of truth and build a read-only adapter first.
- Use public profile/statistics endpoints where sufficient; never commit a ListenBrainz user token.
- Avoid submitting the same plays through multiple scrobblers. ListenBrainz warns that enabling automatic Spotify submissions can create duplicates among the most recent 50 Spotify listens.
- Imported listens may take time to appear in statistics. Do not repeatedly upload the same Spotify export to force a refresh.

Useful official docs:
- https://listenbrainz.org/add-data/
- https://listenbrainz.readthedocs.io/en/latest/users/api/
- https://listenbrainz.readthedocs.io/en/latest/users/api/statistics.html

## 5. Agent collaboration model

GitHub is the shared, asynchronous handoff layer, not a live shared model context:
- Agents can read the same public files, issues, and pull requests when they have repository access.
- An agent can publish its report by committing a Markdown file or opening/updating an issue or pull request.
- A different agent must independently read that artifact. It does not automatically inherit another agent's memory, connected apps, credentials, or tool permissions.
- Public repository contents are readable without a token. Writing requires an authenticated GitHub App/OAuth/PAT with narrowly scoped permissions.
- Never paste a PAT, OAuth code, refresh token, Spotify token, Supabase service-role key, or Piwi API key into a prompt, issue, commit, or public file.

### Piwi integration status

Piwi's published API documentation describes an OpenAI-compatible chat-completions API with tool-calling support. Tool calls are not the same as an MCP client: a calling application must receive each tool call, execute it against GitHub using a separately authorized, narrowly scoped credential, and return the tool result to Piwi. Do not assume the Piwi website itself has GitHub MCP access unless its current settings explicitly show a connected GitHub integration or MCP client.

A safe integration can use either:
1. A supported MCP host that can connect both the GitHub MCP server and Piwi as a model provider; or
2. A small, audited tool-calling relay that exposes only selected GitHub operations (read files, create/update a report on a dedicated branch, open a draft PR). Store credentials server-side and scope them to this repository.

GitHub's official remote MCP endpoint is:
https://api.githubcopilot.com/mcp/

GitHub setup documentation:
https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/customize-copilot/extend-copilot-with-tools-and-context/set-up-the-github-mcp-server

GitHub's official MCP server repository:
https://github.com/github/github-mcp-server

Piwi API documentation:
https://piwiai.com/api

Do not grant Piwi access to Veyra's production database, Spotify account tokens, Dropbox archive, or unrelated connected apps merely to enable report sharing.

## 6. Required format for future agent reports

Every report should include:
- Project and repository name, exact branch, PR URL, and commit SHA.
- Files actually inspected, with links and verified line ranges.
- Findings separated into verified facts, hypotheses, and recommendations.
- Exact commands/tests run and their real results.
- Security/data-integrity implications.
- A minimal proposed diff or patch, not invented code presented as existing source.
- Explicit statement of what was not inspected or could not be verified.
- No secrets or raw personal listening data.

## 7. Immediate next work

- Review the actual Listening Atlas draft PR and current source before making implementation claims.
- Add tests to the real source branch before introducing external integrations.
- Design a read-only ListenBrainz adapter as a separate proposal, not a direct Veyra connection.
- Establish Piwi's GitHub bridge only after selecting an MCP-capable host or implementing the restricted tool-calling relay described above.
