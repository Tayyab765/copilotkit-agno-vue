// Doc: generative-ui/components/state-and-actions (Vue tabs), src/shop-ui.ts. The page shows this file as two
// partial snippets ("Show live app state": state + bind; "Run your code on a click": functions + events).
// CHANGED: merged into one createGenerativeUI call, every line from the two snippets.
import { z } from "zod"; // ADDED: both snippets use z without importing it
import { createGenerativeUI } from "@copilotkit/vue/v2/generative-ui"; // ADDED: used, never imported
import ProductCard from "./components/ProductCard.vue"; // ADDED: used, never imported

const cartSchema = z.object({
  items: z.array(z.object({ productId: z.string(), quantity: z.number() })),
});

export const shopUI = createGenerativeUI({
  id: "acme/shop@1",
  state: { cart: cartSchema },
  functions: {
    addToCart: {
      description: "Add a product to the cart",
      parameters: z.object({ productId: z.string(), quantity: z.number().default(1) }),
    },
  },
  components: {
    ProductCard: {
      component: ProductCard,
      props: z.object({ productId: z.string(), name: z.string(), inCart: z.number() }),
      bind: {
        inCart: (state, { productId }) =>
          state.cart.items.find((item) => item.productId === productId)?.quantity ?? 0,
      },
      events: { onAddToCart: {} },
    },
  },
});
