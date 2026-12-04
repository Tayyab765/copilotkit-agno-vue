<!-- Doc: generative-ui/components/theming, "What is this?" (Vue tab), verbatim except HARNESS lines. -->
<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI, type GenerativeUITheme } from "@copilotkit/vue/v2/generative-ui";
import { CopilotChat } from "@copilotkit/vue/v2"; // HARNESS: chat for the slot

const theme: GenerativeUITheme = {
  "--a2ui-color-accent": "#d97706",
  "--a2ui-font-family": "Inter, sans-serif",
  "--a2ui-radius-md": "10px",
};
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8620 ("default" = Agno stand-in agent, backend/standin.py). -->
  <CopilotKitProvider runtime-url="http://localhost:8620/api/copilotkit" :generativeUI="{ ui: standardUI, theme }">
    <!-- HARNESS: the doc's <slot /> (the reader's app) filled with a chat so the agent can render into it -->
    <div style="height: 100vh"><CopilotChat /></div>
  </CopilotKitProvider>
</template>
