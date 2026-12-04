# CHANGED: the Agno side of the Vue harness, one AgentOS app on port 8621 (start-all.sh; doc: 8000).
# The Vue quickstart registers a BuiltInAgent and shows no Agno server, and no page shows how several page
# agents are served side by side: one AGUI interface per page agent at POST /<name>/agui (see _mount.py),
# each reached by an HttpAgent in my-copilot-app/server.agno.ts. GET /health is AgentOS's own.
import os

from agno.os import AgentOS

from _mount import Group

os.makedirs("tmp", exist_ok=True)  # SqliteDb files (db_file="tmp/...")

g = Group("agno-vue")
# ADDED: pages that show only Vue code and no Agno agent: the stand-in (standin.py)
g.mount("default", "standin.py")
# ADDED: Shared State and Render agent state: stand-in that writes `notes` to shared state (standin_state.py)
g.mount("shared-state", "standin_state.py")
# Tool Call Rendering: the page's src/agents/main.py (excerpt + ADDED Agent)
g.mount("tool-rendering", "pages/tool-rendering/main.py")
# HITL Overview: the page's main.py + tools/frontend.py
g.mount("hitl", "pages/human-in-the-loop/main.py")
# Sub-agents: the page's src/agents/subagents.py (supervisor `agent` ADDED from the React Code tab)
g.mount("subagents", "pages/subagents/subagents.py")

agent_os = AgentOS(agents=g.agents, interfaces=g.interfaces)
app = agent_os.get_app()

if __name__ == "__main__":
    agent_os.serve(app="agent_server:app", port=int(os.environ.get("PORT", "8621")))
