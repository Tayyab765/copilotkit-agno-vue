<!-- Doc: generative-ui/components/surfaces, "When a component fails" (Vue tab) provider, verbatim, around the
     page's FeaturedProducts.vue ("Add a page target"). HARNESS: sample products and the layout. -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import type { GenerativeUIErrorInfo } from "@copilotkit/vue/v2/generative-ui";
import RetryFallback from "../../declarative/components/RetryFallback.vue"; // HARNESS: path (doc: ./components/RetryFallback.vue)
import { shopUI } from "../../declarative/shop-ui"; // HARNESS: path (doc: ./shop-ui)
import FeaturedProducts from "../../declarative/components/FeaturedProducts.vue"; // HARNESS: the page's page target
import type { Product } from "../../declarative/product"; // HARNESS

function onError(info: GenerativeUIErrorInfo) {
  console.warn(info.kind, info.surfaceId, info.error.message);
}

const products: Product[] = [ // HARNESS: sample data for the fallback row
  { id: "tee", name: "Classic Tee", price: 20 },
  { id: "tote", name: "Canvas Tote", price: 15 },
];
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8620 ("default" = Agno stand-in agent, backend/standin.py). -->
  <CopilotKitProvider
    runtime-url="http://localhost:8620/api/copilotkit"
    :generativeUI="{ ui: shopUI, errorBoundary: { onError, fallback: RetryFallback } }"
  >
    <!-- HARNESS: the doc's <slot /> (the reader's app) filled with a chat so the agent can render into it -->
    <div style="display: flex; height: 100vh">
      <div style="flex: 1; padding: 24px">
        <h2>Featured Products</h2>
        <FeaturedProducts :products="products" />
      </div>
      <div style="width: 420px; border-left: 1px solid #ddd"><CopilotChat /></div>
    </div>
  </CopilotKitProvider>
</template>
