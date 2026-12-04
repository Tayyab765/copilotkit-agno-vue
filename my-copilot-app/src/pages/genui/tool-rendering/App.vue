<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8620, /tool-rendering prefix = the page's Agno agent (backend/pages/tool-rendering/main.py, 8621). -->
  <CopilotKitProvider runtime-url="http://localhost:8620/tool-rendering/api/copilotkit"><AgentExperience /></CopilotKitProvider>
</template>
