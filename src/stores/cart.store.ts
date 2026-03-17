import { computed, reactive, readonly } from "vue";
import { productsCatalog } from "../data/catalog";
import { Cart, type CartItem } from "../model/cart.model";

const STORAGE_KEY = "mini-ecommerce-cart";

type PersistedCartItem = {
  productId: number | string;
  quantity: number;
};

const cartState = reactive({
  cart: new Cart(),
  items: [] as CartItem[]
});

function syncItems(): void {
  cartState.items = cartState.cart.getItems();
  persistCart();
}

function persistCart(): void {
  const payload: PersistedCartItem[] = cartState.items.map((item) => ({
    productId: item.product.id,
    quantity: item.quantity
  }));

  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function restoreCart(): void {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return;
  }

  try {
    const parsed = JSON.parse(raw) as PersistedCartItem[];

    parsed.forEach((item) => {
      const product = productsCatalog.find((catalogProduct) => catalogProduct.id === item.productId);

      if (product && item.quantity > 0) {
        cartState.cart.addItem(product, item.quantity);
      }
    });

    syncItems();
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function addToCart(productId: number | string, quantity = 1): void {
  const product = productsCatalog.find((catalogProduct) => catalogProduct.id === productId);

  if (!product) {
    return;
  }

  cartState.cart.addItem(product, quantity);
  syncItems();
}

function setItemQuantity(productId: number | string, quantity: number): void {
  cartState.cart.setItemQuantity(productId, quantity);
  syncItems();
}

function removeItem(productId: number | string): void {
  cartState.cart.removeItem(productId);
  syncItems();
}

function clearCart(): void {
  cartState.cart.clear();
  syncItems();
}

restoreCart();
syncItems();

export function useCartStore() {
  return {
    state: readonly(cartState),
    cartItems: computed(() => cartState.items),
    totalItems: computed(() => cartState.items.reduce((acc, item) => acc + item.quantity, 0)),
    finalPrice: computed(() => cartState.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0)),
    addToCart,
    setItemQuantity,
    removeItem,
    clearCart
  };
}
