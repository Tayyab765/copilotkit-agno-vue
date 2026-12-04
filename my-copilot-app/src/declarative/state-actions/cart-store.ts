// ADDED: the page imports useCartStore from "./cart-store" and never shows it. Minimal reactive store.
import { reactive } from "vue";

const cart = reactive({
  items: [] as { productId: string; quantity: number }[],
  addItem(productId: string, quantity = 1) {
    const item = cart.items.find((i) => i.productId === productId);
    if (item) item.quantity += quantity;
    else cart.items.push({ productId, quantity });
  },
});

export function useCartStore() {
  return cart;
}
