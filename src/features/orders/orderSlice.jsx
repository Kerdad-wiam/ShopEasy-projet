import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchOrders = createAsyncThunk(
  "orders/fetch",
  async () => (await api.get("/orders")).data
);

export const updateOrderStatus = createAsyncThunk(
  "orders/updateStatus",
  async ({ id, statut }) =>
    (await api.patch(`/orders/${id}`, { statut })).data
);

// Wiam : addOrder (POST) et deleteOrder (DELETE) à ajouter ici

const ordersSlice = createSlice({
  name: "orders",
  initialState: { list: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (s) => {
        s.status = "loading";
        s.error = null;
      })
      .addCase(fetchOrders.fulfilled, (s, a) => {
        s.status = "succeeded";
        s.list = a.payload;
      })
      .addCase(fetchOrders.rejected, (s, a) => {
        s.status = "failed";

        s.error = a.error.message;
      })
      .addCase(updateOrderStatus.fulfilled, (s, a) => {
        s.list = s.list.map((o) => (o.id === a.payload.id ? a.payload : o));
      });
  },
});

export default ordersSlice.reducer;