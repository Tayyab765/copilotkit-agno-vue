<!-- Doc: generative-ui/components, "Try it" step 3 (Vue tab), src/App.vue, verbatim except the HARNESS line.
     The runtime is the page's own server.ts (my-copilot-app/server.genui.ts, BuiltInAgent + TanStack AI). -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <!-- HARNESS: runtime port 8200 -> 8623 (server.genui.ts hardcodes .listen(8200), QA-RULES §4) -->
  <CopilotKitProvider
    runtime-url="http://localhost:8623/api/copilotkit"
    :generativeUI="{ ui: standardUI }"
  >
    <div style="height: 100vh">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
