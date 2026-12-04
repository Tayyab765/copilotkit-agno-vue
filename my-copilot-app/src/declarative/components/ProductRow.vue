<!-- ADDED: the Surfaces page uses ProductRow (the surface's fallback) and never shows it. -->
<script setup lang="ts">
import type { Product } from "../product";
defineProps<{ products: Product[] }>();
</script>

<template>
  <div style="display: flex; gap: 12px">
    <div v-for="p in products" :key="p.id" style="border: 1px solid #ddd; border-radius: 8px; padding: 12px">
      {{ p.name }} - ${{ p.price }}
    </div>
  </div>
</template>
