<!-- Doc: generative-ui/components/surfaces, "When a component fails" (Vue tab), src/components/RetryFallback.vue, verbatim. -->
<script setup lang="ts">
import type { GenerativeUIErrorFallbackProps } from "@copilotkit/vue/v2/generative-ui";

defineProps<GenerativeUIErrorFallbackProps>();
</script>

<template>
  <button @click="retry">Try again</button>
</template>
