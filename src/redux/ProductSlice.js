import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: []
};

const productSlice = createSlice({

  name: "products",

  initialState,

  reducers: {

    addProduct: (state, action) => {
      state.products.push(action.payload);
    },

    removeProduct: (state, action) => {
      state.products =
        state.products.filter(
          item => item.id !== action.payload
        );
    },

    updateQuantity: (state, action) => {

      const { id, quantity } = action.payload;

      const product =
        state.products.find(
          item => item.id === id
        );

      if (product) {
        product.quantity = quantity;
      }
    }
  }
});

export const {
  addProduct,
  removeProduct,
  updateQuantity
} = productSlice.actions;

export default productSlice.reducer;