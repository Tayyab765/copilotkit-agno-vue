<!-- Doc: generative-ui/components/markdown-mode, "Turn it on" (Vue tab), src/App.vue, verbatim except HARNESS lines. -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
import { CopilotChat } from "@copilotkit/vue/v2"; // HARNESS: chat for the slot
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8620 ("default" = Agno stand-in agent, backend/standin.py). -->
  <CopilotKitProvider runtime-url="http://localhost:8620/api/copilotkit" :generativeUI="{ ui: standardUI, transport: 'markdown' }">
    <!-- HARNESS: the doc's <slot /> (the reader's app) filled with a chat so the agent can render into it -->
    <div style="height: 100vh"><CopilotChat /></div>
  </CopilotKitProvider>
</template>
