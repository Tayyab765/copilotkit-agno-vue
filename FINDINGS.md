# Findings: CopilotKit docs, Agno + Vue

Open doc defects for https://docs.copilotkit.ai/vue/agno (Vue 3 + Vite frontend, Agno Python backend). Page statuses come from the team testing doc (Agno > Guides (Vue)); defects below are from the team doc and from building each page verbatim in this harness.
Stack: @copilotkit/vue 1.91.0, @copilotkit/runtime 1.91.0 (npm latest), @ag-ui/client 1.0.5, vue 3.5.46, vite 8.3.8; agno 3.3.0, ag-ui-protocol 1.0.0, fastapi 0.165.1, uvicorn 0.55.0; Python 3.13, Node 24.21.0, npm 12.2.0; Microsoft Windows 11 Home. Docs: https://docs.copilotkit.ai/vue/agno and https://docs.copilotkit.ai/agno/generative-ui/components (Vue tabs) (snapshot 2026-12-04).

## Dev blockers

### [Render agent state in your app](https://docs.copilotkit.ai/vue/agno/shared-state/rendering-in-app)
**#1 Asking the agent to mark an item done never changes the canvas.**
- **Doc:** "Ask the agent to mark the prototype item as done. The item's `data-done` changes to `true` on the canvas without a page reload." The page shows only the Vue canvas (`Canvas.vue`, reading `items`); for the agent it says "the same agent" and links Shared State, whose Agno section reads "Not available for Agno yet" and shows no agent.
- **Result:** team doc: Not Working. No Agno agent on either page writes the canvas's `items`, so `data-done` on "Build a prototype" can't change.

### [Governed Action Approval UI](https://docs.copilotkit.ai/vue/agno/human-in-the-loop/governed-actions)
**#2 No agent, and the approval handler calls an undefined function.**
- **Doc:** `GovernedActionApproval.vue`'s `handleApproval` calls `executeSideEffect(...)`; the page never defines it and shows no Agno agent that raises a governed action.
- **Result:** team doc: Not Working.

## Minor notes

- **#3** HITL Overview: the install step names only `sqlalchemy`; team doc: `uv add greenlet` was needed. The agent snippet declares `offerOptions` while the page's Vue tool is `schedule_meeting`, and it says Agno's AG-UI interface never forwards the request's tools (agno 3.3.0 forwards them to local agents).
- **#4** WebMCP: `searchOrders()` (the reader's own app function) is never defined; stubbed in the harness. (Page rewritten 2026-12-11: the React `DeleteOrder.tsx` block is gone; the `webmcp: false` example is now a bare `useFrontendTool` call, and `deleteOrder` is never defined.)
- **#5** Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them.
- **#6** All pages: `runtime-url="/api/copilotkit"` 404s on Vite (no proxy shown, the quickstart's runtime is on `:8200`).
- **#7** Shared State: the agent section says "Not available for Agno yet" and shows no Agno agent; the harness uses a stand-in that writes `notes`.
- **#8** Tool Call Rendering: `main.py` imports a `tools` package (`get_weather_impl`, `tools.types`, ...) the Vue page never shows, and never builds the `Agent`; `WeatherToolCard` reads `parameters.city` while the tool argument is `location`.
- **#9** Sub-agents: the two `subagents.py` snippets stop before the supervisor `agent`; "Rendering a live delegation log" has no Vue code.
- **#10** MCP Apps: `agents: { default: agent }` uses an undefined `agent`; the server URL is the `mcp.example.com` placeholder.
- **#11** Prebuilt Components / Threads Drawer: `agent-id` "my-agent" / "support" that nothing registers.
- **#12** Quickstart: the page sets up `BuiltInAgent` only and says "use your framework's quickstart" for an existing agent (no link); no Vue page shows how to serve an Agno agent to Copilot Runtime.
- **#13** Slots: two different snippets are both titled `SupportChat.vue`.
- **#14** Components and surfaces / Catalogs: the Declarative pages are not in the Vue sidebar (only under /agno with Vue tabs); `server.ts` hardcodes `.listen(8200)` with no `PORT` override; `shop-ui.ts` imports `zod`, which no install step adds.
- **#15** Surfaces: `Product` ("../product") and `ProductRow.vue`, the surface's fallback, are never shown.
- **#16** State and actions: `src/shop-ui.ts` is shown as two partial snippets to merge, without the `z` / `createGenerativeUI` / `ProductCard` imports; `useCartStore` ("./cart-store") is never shown, and no provider is shown.
- **#17** Adopt from A2UI: the After `appUI` uses `Airport` and `Arrow`, never shown, and `z` without importing it.

## Build-only
