# CHANGED: shared helper for agent_server.py. No doc page shows how several page
# agents are served side by side; agent_server.py is one AgentOS app with one AGUI interface per page
# agent, the way the quickstart serves its agent (`AGUI(agent=agent)`), with the `prefix` the
# Agno pages' own Code-tab routes use (`${AGENT_URL}/<name>/agui`).
#
# Page files keep the doc's own names (main.py, tools/frontend.py, ...), so several pages ship a
# module called `tools`. Each page file is loaded from its own folder with a clean `tools` import,
# and a page that fails to import is logged (traceback in logs/backend-8621.log) without taking the
# other pages of its group down.
from __future__ import annotations

import importlib.util
import os
import sys
import traceback

from agno.os.interfaces.agui import AGUI

HERE = os.path.dirname(os.path.abspath(__file__))


def _drop_page_modules() -> None:
    for name in list(sys.modules):
        if name == "tools" or name.startswith("tools."):
            del sys.modules[name]


def load(path: str, attr: str = "agent"):
    """Import backend/<path> (a .py file) from its own folder and return its `attr`."""
    file = os.path.join(HERE, path)
    folder = os.path.dirname(file)
    _drop_page_modules()
    sys.path.insert(0, folder)
    try:
        mod_name = "page_" + path.replace("/", "_").replace("\\", "_").removesuffix(".py")
        spec = importlib.util.spec_from_file_location(mod_name, file)
        module = importlib.util.module_from_spec(spec)
        sys.modules[mod_name] = module
        spec.loader.exec_module(module)
        return getattr(module, attr)
    finally:
        sys.path.remove(folder)
        _drop_page_modules()


class Group:
    """Collects (agent, AGUI interface) pairs for one AgentOS app."""

    def __init__(self, label: str):
        self.label = label
        self.agents: list = []
        self.interfaces: list = []

    def add(self, name: str, agent) -> None:
        if not any(a is agent for a in self.agents):
            self.agents.append(agent)
        self.interfaces.append(AGUI(agent=agent, prefix=f"/{name}"))
        print(f"[{self.label}] /{name}/agui", flush=True)

    def mount(self, names: list[str] | str, path: str, attr: str = "agent") -> None:
        names = [names] if isinstance(names, str) else names
        try:
            agent = load(path, attr)
        except Exception:
            print(f"[{self.label}] FAILED {path}:{attr} for {', '.join(names)}", flush=True)
            traceback.print_exc()
            return
        for name in names:
            self.add(name, agent)
