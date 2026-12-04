<script setup lang="ts">
// HARNESS: one Vite app, one root per doc page, chosen by path (the docs' main.ts mounts ./App.vue).
// One async route per page: a page whose import is broken only breaks its own route.
import { defineAsyncComponent } from "vue";
import QuickstartApp from "./pages/QuickstartApp.vue";
const page = (l: () => Promise<any>) => defineAsyncComponent(l);
const routes: Record<string, unknown> = {
  "/": QuickstartApp,
  "/quickstart": QuickstartApp,
  // chat pages
  "/prebuilt-components": page(() => import("./pages/PrebuiltComponentsApp.vue")),
  "/slots": page(() => import("./pages/SlotsApp.vue")),
  "/headless-ui": page(() => import("./pages/HeadlessUiApp.vue")),
  "/threads-drawer": page(() => import("./pages/ThreadsDrawerApp.vue")),
  "/headless-threads": page(() => import("./pages/HeadlessThreadsApp.vue")),
  // generative UI pages
  "/frontend-tools": page(() => import("./pages/FrontendToolsApp.vue")),
  "/tool-based": page(() => import("./pages/ToolBasedApp.vue")),
  "/tool-rendering": page(() => import("./pages/ToolRenderingApp.vue")),
  "/mcp-apps": page(() => import("./pages/McpAppsApp.vue")),
  // declarative generative UI (Components and surfaces)
  "/components": page(() => import("./pages/declarative/ComponentsApp.vue")),
  "/components-surfaces": page(() => import("./pages/declarative/SurfacesApp.vue")),
  "/components-catalogs": page(() => import("./pages/declarative/CatalogsApp.vue")),
  "/components-standard-catalog": page(() => import("./pages/declarative/StandardCatalogApp.vue")),
  "/components-state-actions": page(() => import("./pages/declarative/StateActionsApp.vue")),
  "/components-theming": page(() => import("./pages/declarative/ThemingApp.vue")),
  "/components-transports": page(() => import("./pages/declarative/TransportsApp.vue")),
  "/components-markdown-mode": page(() => import("./pages/declarative/MarkdownModeApp.vue")),
  "/components-from-a2ui": page(() => import("./pages/declarative/FromA2uiApp.vue")),
  // interactivity pages
  "/shared-state": page(() => import("./pages/SharedStateApp.vue")),
  "/shared-state-rendering": page(() => import("./pages/RenderingInAppApp.vue")),
  "/shared-state-readonly": page(() => import("./pages/AgentReadonlyApp.vue")),
  "/hitl": page(() => import("./pages/HitlApp.vue")),
  "/governed-actions": page(() => import("./pages/GovernedActionsApp.vue")),
  "/webmcp": page(() => import("./pages/WebmcpApp.vue")),
  "/subagents": page(() => import("./pages/SubagentsApp.vue")),
};
const Root = routes[location.pathname.replace(/\/$/, "") || "/"] ?? QuickstartApp;
</script>
<template><component :is="Root" /></template>
