<!-- Doc: generative-ui/components, "Try it" step 3 (Vue tab), src/App.vue, verbatim except the CHANGED line.
     Not the page's step 2 server.ts (BuiltInAgent + TanStack AI): the page's own path for an existing setup ("Already have
     CopilotKit running? Do step 3 only ... Your agent must pass the run's tools and context to its model") on the Agno agent. -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { standardUI } from "@copilotkit/vue/v2/generative-ui";
</script>

<template>
  <!-- CHANGED: doc http://localhost:8200/api/copilotkit (its BuiltInAgent server.ts); harness runtime 8620 ("default" = Agno stand-in agent, backend/standin.py). -->
  <CopilotKitProvider
    runtime-url="http://localhost:8620/api/copilotkit"
    :generativeUI="{ ui: standardUI }"
  >
    <div style="height: 100vh">
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
