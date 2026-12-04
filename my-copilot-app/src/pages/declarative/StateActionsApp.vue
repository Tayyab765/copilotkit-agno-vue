<!-- Doc: generative-ui/components/state-and-actions (Vue tabs): the page's shopUI, useGenerativeUIState and
     useGenerativeUIFunction components under a provider. HARNESS: the provider (the page shows none; same line
     as the Catalogs page), the cart readout and the layout. -->
<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import { shopUI } from "../../declarative/state-actions/shop-ui";
import CartState from "../../declarative/state-actions/components/CartState.vue";
import CartFunctions from "../../declarative/state-actions/components/CartFunctions.vue";
import { useCartStore } from "../../declarative/state-actions/cart-store";

const cart = useCartStore(); // HARNESS: shows the cart so a click is visible
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8620 ("default" = Agno stand-in agent, backend/standin.py). -->
  <CopilotKitProvider runtime-url="http://localhost:8620/api/copilotkit" :generativeUI="{ ui: shopUI }">
    <CartState />
    <CartFunctions />
    <div style="display: flex; height: 100vh">
      <div style="flex: 1; padding: 24px">
        <h2>Cart</h2>
        <p v-if="!cart.items.length">Empty</p>
        <ul><li v-for="i in cart.items" :key="i.productId">{{ i.productId }} x {{ i.quantity }}</li></ul>
      </div>
      <div style="width: 480px; border-left: 1px solid #ddd"><CopilotChat /></div>
    </div>
  </CopilotKitProvider>
</template>
