import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  productData: null,
  productCategory: [],
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setProductList: (state, action) => {
      state.productData = action?.payload || null;
    },
    setProductCategory: (state, action) => {
      state.productCategory = action?.payload || null;
    },
  },
});
export const fetchProductList = (payload) => (dispatch) => {
  var newPayload = JSON.parse(JSON.stringify(payload));
  var urlString = `${import.meta.env.VITE_API_URL}/products`;
  if (newPayload.category) {
    urlString = urlString + `/category/${newPayload.category}`;
    delete newPayload.category;
  } else {
    delete newPayload.category;
  }
  if (newPayload.q) {
    urlString = urlString + "/search";
  }
  const queryString = new URLSearchParams(newPayload).toString();
  fetch(`${urlString}?${queryString}`).then(async (res) => {
    const resData = await res.json();
    dispatch(setProductList(resData));
  });
};
export const fetchProductCategory = () => (dispatch) => {
  fetch(`${import.meta.env.VITE_API_URL}/products/category-list`).then(
    async (res) => {
      const resData = await res.json();
      dispatch(setProductCategory(resData));
    },
  );
};
export const { setProductList, setProductCategory } = productSlice.actions;

export default productSlice.reducer;
