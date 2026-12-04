// HARNESS: the Vue pages use runtime-url="/api/copilotkit", which 404s on Vite (no proxy shown), and the Vue
// quickstart's server.ts registers a BuiltInAgent, never an Agno agent. This is that server.ts
// (createCopilotNodeListener, cors: true) with HttpAgents to the Agno AgentOS (backend/agent_server.py, 8621)
// in place of BuiltInAgent. One CopilotRuntime per path prefix, each pointing at one AGUI interface:
//   /api/copilotkit            -> 8621 /default/agui (stand-in agent, backend/standin.py)
//   /<page>/api/copilotkit     -> 8621 /<page>/agui   (see RUNTIMES below)
// Port 8620 (doc: 8200, QA-RULES §4).
import { createServer } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { chatListeners } from "./server.chat"; // HARNESS (chat pages): their runtimes, see server.chat.ts

const AGNO = process.env.AGNO_URL ?? "http://localhost:8621"; // HARNESS: Agno AgentOS (doc: 8000)
const agui = (name: string) => `${AGNO}/${name}/agui`;

function runtimeFor(url: string, extra: Record<string, unknown> = {}) {
  return new CopilotRuntime({
    ...extra,
    agents: {
      default: new HttpAgent({ url }),
      // HARNESS: Shared State uses agentId "workspace"; same agent under that name.
      workspace: new HttpAgent({ url }),
    },
  });
}

// prefix -> AGUI interface on the Agno AgentOS
const RUNTIMES: Record<string, string> = {
  "": agui("default"),
  "/shared-state": agui("shared-state"), // Shared State + Render agent state in your app
  "/tool-rendering": agui("tool-rendering"),
  "/hitl": agui("hitl"),
  "/subagents": agui("subagents"),
  "/mcp-apps": agui("default"),
};
const RUNTIME_OPTIONS: Record<string, Record<string, unknown>> = {};
// doc (MCP Apps, server.ts), the mcpApps block verbatim except the url. The doc's `agents: { default: agent }`
// uses an `agent` it never defines: the HttpAgent from runtimeFor() stands in.
RUNTIME_OPTIONS["/mcp-apps"] = {
  mcpApps: {
    servers: [
      {
        type: "http",
        url: process.env.MCP_URL ?? "https://mcp.excalidraw.com/mcp", // HARNESS: doc placeholder https://mcp.example.com/mcp; Excalidraw is the page's own example server
        serverId: "support-tools",
      },
    ],
  },
};

const listeners = Object.entries(RUNTIMES)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([prefix, url]) => ({
    prefix,
    listener: createCopilotNodeListener({
      runtime: runtimeFor(url, RUNTIME_OPTIONS[prefix]),
      basePath: `${prefix}/api/copilotkit`,
      cors: true,
    }),
  }));

listeners.unshift(...chatListeners); // HARNESS (chat pages): before the "" fallback

const port = Number(process.env.PORT ?? 8620);

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
