<!-- Doc: generative-ui/components/state-and-actions, "Keep what the user types" (Vue tab), src/components/CheckoutForm.vue, verbatim. -->
<script setup lang="ts">
const email = defineModel<string>("email");
</script>

<template>
  <input v-model="email" />
</template>
