<!-- Doc: generative-ui/components/state-and-actions, "Run your code on a click" (Vue tab), verbatim.
     CHANGED: import paths "./cart-store" / "./shop-ui" -> "../" (this SFC lives in components/). -->
<script setup lang="ts">
import { useGenerativeUIFunction } from "@copilotkit/vue/v2/generative-ui";
import { useCartStore } from "../cart-store";
import { shopUI } from "../shop-ui";

const cart = useCartStore();
useGenerativeUIFunction(shopUI, "addToCart", ({ productId, quantity }) => {
  cart.addItem(productId, quantity);
  return { added: productId };
});
</script>
