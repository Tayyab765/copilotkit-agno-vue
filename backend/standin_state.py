# ADDED: the Shared State page (vue/agno/shared-state) shows only the Vue side (`useAgent` reading
# `notes`, `setState` writing `preferences.tone`); its agent section says "Not available for Agno yet"
# and shows no code. Stand-in Agno agent: the quickstart's agent plus one tool that writes `notes` into
# the run's session_state, the way the Sub-agents page writes `delegations` (run_context.session_state),
# which Agno's AGUI interface streams to the browser as shared state.
from agno.agent import Agent
from agno.db.sqlite import SqliteDb
from agno.models.openai import OpenAIChat
from agno.run import RunContext


def set_notes(run_context: RunContext, notes: list[str]) -> str:
    """Replace the notes list in shared state with the FULL updated list (existing notes + new ones).

    Call this whenever the user asks you to remember something. Keep each note short.
    """
    if run_context.session_state is None:
        run_context.session_state = {}
    run_context.session_state["notes"] = notes
    return "Notes updated."


agent = Agent(
    model=OpenAIChat(reasoning_effort="none", id="gpt-6-luna"),
    tools=[set_notes],
    description="A helpful assistant that remembers things for the user in shared state.",
    instructions=(
        "Be helpful and concise. The shared state may hold `notes` (what you remembered so far) and "
        "`preferences.tone` (the user's preferred tone): always respect the tone. When the user asks you to "
        "remember something, call set_notes with the full updated list of notes."
    ),
    add_session_state_to_context=True,
    db=SqliteDb(db_file="tmp/standin.db"),
)
