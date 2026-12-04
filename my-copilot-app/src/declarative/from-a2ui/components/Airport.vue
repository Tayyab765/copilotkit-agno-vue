<!-- ADDED: the page's appUI uses Airport and never shows it. -->
<script setup lang="ts">
defineProps<{ code: string; city: string }>();
</script>

<template>
  <div style="text-align: center">
    <strong style="font-size: 1.5rem">{{ code }}</strong>
    <div>{{ city }}</div>
  </div>
</template>
