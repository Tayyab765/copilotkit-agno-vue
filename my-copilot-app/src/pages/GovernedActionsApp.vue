<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import GovernedActionApproval from "../components/interact/governed/GovernedActionApproval.vue"; // HARNESS: path (doc: ./components/)
import GovernedActionTool from "../components/interact/governed/GovernedActionTool.vue"; // HARNESS: path (doc: ./components/)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8620 (doc: /api/copilotkit). The page shows no agent: "default" = the Agno stand-in agent (backend/standin.py, 8621 /default/agui) -->
  <CopilotKitProvider runtime-url="http://localhost:8620/api/copilotkit">
    <GovernedActionApproval />
    <GovernedActionTool />
    <CopilotChat />
  </CopilotKitProvider>
</template>
