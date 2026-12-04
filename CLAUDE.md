# Agno + vue harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Agno (vue): https://docs.copilotkit.ai/vue/agno. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **5220**: frontend (Vite; doc: 5173)
  - **8620**: runtime (my-copilot-app/server.agno.ts, one CopilotRuntime per path prefix; doc: 8200)
  - **8621**: Agno AgentOS (backend/agent_server.py): one AGUI interface per page agent at /<name>/agui
  - **8622**: the Vue quickstart's own server.ts (BuiltInAgent, quickstart route only; doc: 8200, via PORT)
  - **8623**: Components and surfaces page's own server.ts (my-copilot-app/server.genui.ts, BuiltInAgent + TanStack AI; doc: 8200, hardcoded)
- Keys: `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- The doc's ports 5173 / 8200 / 8000 are overridden. The runtime is one CopilotRuntime per path prefix (`/<page>/api/copilotkit`), each an `HttpAgent` to an AGUI interface on 8621.
- The Vue quickstart is the generic BuiltInAgent setup (no Agno agent): it runs verbatim on 8622; every guide page talks to Agno agents on 8621 (harness wiring).
- The Declarative pages (Components and surfaces) live under /agno/generative-ui/components with Vue tabs (not under /vue/agno): their `docPath` is a full URL. The main page runs its own server.ts on 8623; the sub-pages use the Agno stand-in agent on 8621.
- Env files: `backend/.env` (`OPENAI_API_KEY`), `my-copilot-app/.env.intelligence` (`CPK_INTELLIGENCE_API_KEY`).
- `vite` dev never type-checks: `vue-tsc` / `vite build` errors are build-only findings.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
