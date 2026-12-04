# Doc: vue/agno generative-ui/tool-rendering, "The backend tool definition", src/agents/main.py (verbatim excerpt).
import json

from agno.agent.agent import Agent
from agno.models.openai import OpenAIChat
from agno.tools import tool
from dotenv import load_dotenv
from tools import (
    RENDER_A2UI_TOOL_SCHEMA,
    build_a2ui_operations_from_tool_call,
    get_weather_impl,
    query_data_impl,
    schedule_meeting_impl,
    search_flights_impl,
)
from tools.types import Flight

load_dotenv()


@tool
def get_weather(location: str):
    """
    Get the weather for a given location. Ensure location is fully spelled out.

    Args:
        location (str): The location to get the weather for.

    Returns:
        str: Weather data as JSON.
    """
    return json.dumps(get_weather_impl(location))


# ADDED: the page's excerpt ends after get_weather and never builds the Agent or serves it. Built like the
# quickstart's agent, with the page's get_weather tool (served by agent_server.py at /tool-rendering/agui).
agent = Agent(
    model=OpenAIChat(reasoning_effort="none", id="gpt-6-luna"),
    tools=[get_weather],
    description="A helpful assistant that can answer questions and provide information.",
    instructions="Be helpful and friendly. Format your responses using markdown where appropriate.",
)
