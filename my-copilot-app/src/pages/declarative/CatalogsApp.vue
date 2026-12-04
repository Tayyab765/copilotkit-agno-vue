<!-- Doc: generative-ui/components/catalogs, "Create a catalog" (Vue tab): the provider line with the page's shopUI. -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2"; // HARNESS: the snippet is one line, no imports
import { shopUI } from "../../declarative/shop-ui"; // HARNESS: the page's src/shop-ui.ts
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8620 ("default" = Agno stand-in agent, backend/standin.py). -->
  <CopilotKitProvider runtime-url="http://localhost:8620/api/copilotkit" :generativeUI="{ ui: shopUI }">
    <!-- HARNESS: the doc's <slot /> (the reader's app) filled with a chat so the agent can render into it -->
    <div style="height: 100vh"><CopilotChat /></div>
  </CopilotKitProvider>
</template>
