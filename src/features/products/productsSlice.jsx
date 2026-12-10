import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";
import { getErrorMessage } from "../../api/errors";


// GET /products
export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async () => (await api.get("/products")).data
);
export const addProduct = createAsyncThunk("products/add", async (product) =>
  (await api.post("/products", product)).data
);

export const updateProduct = createAsyncThunk("products/update", async (product) =>
  (await api.put(`/products/${product.id}`, product)).data
);

export const deleteProduct = createAsyncThunk("products/delete", async (id) => {
  await api.delete(`/products/${id}`);
  return id;
});

export const patchStock = createAsyncThunk(
  "products/patchStock",
  async ({ id, stock }) => (await api.patch(`/products/${id}`, { stock })).data
);

const productsSlice = createSlice({
  name: "products",
  initialState: { list: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (s) => { s.status = "loading"; s.error = null; })
      .addCase(fetchProducts.fulfilled, (s, a) => { s.status = "succeeded"; s.list = a.payload; })
      .addCase(fetchProducts.rejected, (s, a) => { s.status = "failed"; s.error = getErrorMessage(a.error); })
      .addCase(addProduct.fulfilled, (s, a) => { s.list.push(a.payload); })
      .addCase(addProduct.rejected, (s, a) => { s.error = getErrorMessage(a.error); })
      .addCase(updateProduct.fulfilled, (s, a) => {
        s.list = s.list.map((p) => (String(p.id) === String(a.payload.id) ? a.payload : p));
      })
      .addCase(updateProduct.rejected, (s, a) => { s.error = getErrorMessage(a.error); })
      .addCase(deleteProduct.fulfilled, (s, a) => {
        s.list = s.list.filter((p) => String(p.id) !== String(a.payload));
      })
      .addCase(deleteProduct.rejected, (s, a) => { s.error = getErrorMessage(a.error); 
      })
      .addCase(patchStock.fulfilled, (s, a) => {
        s.list = s.list.map((p) => (String(p.id) === String(a.payload.id) ? a.payload : p));
      })
      .addCase(patchStock.rejected, (s, a) => { s.error = getErrorMessage(a.error); });


      
  },
});

export default productsSlice.reducer;