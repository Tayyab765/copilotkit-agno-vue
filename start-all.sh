#!/usr/bin/env bash
# HARNESS: starts Agno + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8621 Agno AgentOS (backend/agent_server.py; doc: 8000): one AGUI interface per page agent at /<name>/agui
#   8620 runtime (my-copilot-app/server.agno.ts; doc: 8200), one CopilotRuntime per path prefix
#   8622 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), used by the quickstart route only
#   8623 Components and surfaces page's own server.ts (my-copilot-app/server.genui.ts; doc: 8200, hardcoded)
#   5220 Vite (doc: 5173)
# Keys: backend/.env (OPENAI_API_KEY), my-copilot-app/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs backend/tmp
(cd backend && uv run --env-file .env python agent_server.py > ../logs/backend-8621.log 2>&1) &
cd my-copilot-app
(PORT=8620 npx tsx server.agno.ts > ../logs/runtime-8620.log 2>&1) &
# HARNESS: Vue quickstart: its own server.ts verbatim (BuiltInAgent), port 8200 -> 8622 via the doc's PORT override
(PORT=8622 npx tsx --env-file=../backend/.env server.ts > ../logs/runtime-8622.log 2>&1) &
# HARNESS: Components and surfaces page: its own server.ts verbatim (BuiltInAgent + TanStack AI), listen(8200) -> 8623
(npx tsx --env-file=../backend/.env server.genui.ts > ../logs/runtime-8623.log 2>&1) &
(npm run dev > ../logs/vite-5220.log 2>&1) &
wait
