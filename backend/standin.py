# ADDED: stand-in Agno agent for the Vue guide pages that show only frontend code and no Agno agent
# (Prebuilt Components, Slots, Headless UI, Threads Drawer, Headless Threads, Frontend Tools, Components
# as Tools, MCP Apps, Agent Read-Only Context, Render agent state, Governed Actions, WebMCP).
# The Vue quickstart registers a BuiltInAgent, not an Agno agent, so this is the Agno quickstart's agent
# (docs.copilotkit.ai/agno/quickstart, main.py), plus the `db` the HITL page says an agent needs to resume
# after a frontend (external) tool call. Agno's AGUI interface forwards the page's frontend tools to it.
from agno.agent import Agent
from agno.db.sqlite import SqliteDb
from agno.models.openai import OpenAIChat

agent = Agent(
    model=OpenAIChat(reasoning_effort="none", id="gpt-6-luna"),
    description="A helpful assistant that can answer questions and provide information.",
    instructions="Be helpful and friendly. Format your responses using markdown where appropriate.",
    db=SqliteDb(db_file="tmp/standin.db"),
)
