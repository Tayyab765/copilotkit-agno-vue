<!-- Doc: generative-ui/components/state-and-actions, "Show live app state" (Vue tab), verbatim.
     CHANGED: import paths "./cart-store" / "./shop-ui" -> "../" (this SFC lives in components/). -->
<script setup lang="ts">
import { useGenerativeUIState } from "@copilotkit/vue/v2/generative-ui";
import { useCartStore } from "../cart-store";
import { shopUI } from "../shop-ui";

const cart = useCartStore();
useGenerativeUIState(shopUI, "cart", () => ({ items: cart.items }));
</script>
