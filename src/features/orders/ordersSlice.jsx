import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";
import { getErrorMessage } from "../../api/errors";

export const fetchOrders = createAsyncThunk(
  "orders/fetch",
  async () => (await api.get("/orders")).data
);

export const updateOrderStatus = createAsyncThunk(
  "orders/updateStatus",
  async ({ id, statut }) =>
    (await api.patch(`/orders/${id}`, { statut })).data
);

export const addOrder = createAsyncThunk("orders/add", async (order) => {

  const newOrder = {
    ...order,
    statut: "en attente",
    date: new Date().toISOString().slice(0, 10),
  };
  return (await api.post("/orders", newOrder)).data;
});

export const deleteOrder = createAsyncThunk("orders/delete", async (id) => {
  await api.delete(`/orders/${id}`);
  return id;
});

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
      s.error = getErrorMessage(a.error);
    })
    .addCase(updateOrderStatus.fulfilled, (s, a) => {
      s.list = s.list.map((o) => (o.id === a.payload.id ? a.payload : o));
    })
    .addCase(updateOrderStatus.rejected, (s, a) => {
      s.error = getErrorMessage(a.error);
    })
    .addCase(addOrder.fulfilled, (s, a) => {
      s.list.push(a.payload);
    })
    .addCase(addOrder.rejected, (s, a) => {
      s.error = getErrorMessage(a.error);
    })
    .addCase(deleteOrder.fulfilled, (s, a) => {
      s.list = s.list.filter((o) => o.id !== a.payload);
    })
    .addCase(deleteOrder.rejected, (s, a) => {
      s.error = getErrorMessage(a.error);
    });
},
});

export default ordersSlice.reducer;

