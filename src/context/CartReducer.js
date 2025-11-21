export const ADD_ITEM = "ADD_ITEM";
export const REMOVE_ITEM = "REMOVE_ITEM";
export const CLEAR_CART = "CLEAR_CART";

export const initialState = {
  items: [],
};

export function cartReducer(state, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const item = action.payload;
      const existing = state.items.find((p) => p.id === item.id);

      if (existing) {
        return {
          ...state,
          items: state.items.map((p) =>
            p.id === item.id
              ? { ...p, quantity: p.quantity + item.quantity }
              : p
          ),
        };
      }

      return { ...state, items: [...state.items, item] };
    }

    case REMOVE_ITEM:
      return {
        ...state,
        items: state.items.filter((p) => p.id !== action.payload.id),
      };

    case CLEAR_CART:
      return { ...state, items: [] };

    default:
      return state;
  }
}
