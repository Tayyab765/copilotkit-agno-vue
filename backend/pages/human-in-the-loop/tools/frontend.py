# Doc: vue/agno human-in-the-loop, "Declare the tool as an external tool" (tools/frontend.py), verbatim.
from agno.tools import tool

@tool(external_execution=True)
def offerOptions(option_1: str, option_2: str):
    """
    Give the user a choice between two options and have them select one.

    Args:
        option_1: str: The first option
        option_2: str: The second option
    """
