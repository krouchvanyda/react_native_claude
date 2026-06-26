import {createSlice, createSelector} from '@reduxjs/toolkit';

// The cart is authoritative in local Redux state. DummyJSON's /carts endpoints
// are NOT the source of truth — they are not persisted server-side. This state
// is in-memory only and intentionally resets on app restart.

const initialState = {
  // items: [{ id, title, price, thumbnail, quantity }]
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: {
      reducer(state, action) {
        const product = action.payload;
        const existing = state.items.find(i => i.id === product.id);
        if (existing) {
          existing.quantity += product.quantity;
        } else {
          state.items.push(product);
        }
      },
      prepare(product, quantity = 1) {
        return {
          payload: {
            id: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            quantity,
          },
        };
      },
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    incrementQty(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQty(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          state.items = state.items.filter(i => i.id !== action.payload);
        }
      }
    },
    setQuantity(state, action) {
      const {id, quantity} = action.payload;
      const item = state.items.find(i => i.id === id);
      if (item) {
        item.quantity = Math.max(1, quantity);
      }
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQty,
  decrementQty,
  setQuantity,
  clearCart,
} = cartSlice.actions;

// Selectors / computed totals
export const selectCartItems = state => state.cart.items;

export const selectCartCount = createSelector(selectCartItems, items =>
  items.reduce((sum, i) => sum + i.quantity, 0),
);

export const selectSubtotal = createSelector(selectCartItems, items =>
  items.reduce((sum, i) => sum + i.price * i.quantity, 0),
);

// Flat 10% "Vibe Discount" applied to the subtotal — cosmetic order-summary
// math to mirror the design's discount line.
export const VIBE_DISCOUNT_RATE = 0.1;

export const selectDiscount = createSelector(
  selectSubtotal,
  subtotal => subtotal * VIBE_DISCOUNT_RATE,
);

export const selectTotal = createSelector(
  selectSubtotal,
  selectDiscount,
  (subtotal, discount) => subtotal - discount,
);

export default cartSlice.reducer;
