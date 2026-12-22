import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";
import { getErrorMessage } from "../../api/errors";

export const fetchOrders = createAsyncThunk(
  "orders/fetch",
  async () => (await api.get("/orders")).data
);

export const updateOrderStatus = createAsyncThunk(
  "orders/updateStatus",
  async ({ id, statut }) => {
    const order = (await api.get(`/orders/${id}`)).data;

    if (statut === "expédiée" && !order.stockDecrete) {
      for (const ligne of order.lignes || []) {
        const product = (await api.get(`/products/${ligne.id}`)).data;
        await api.patch(`/products/${ligne.id}`, {
          stock: Math.max(0, Number(product.stock) - Number(ligne.quantite)),
        });
      }
      return (await api.patch(`/orders/${id}`, { statut, stockDecrete: true })).data;
    }

    return (await api.patch(`/orders/${id}`, { statut })).data;
  }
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
        s.list = s.list.map((o) => String(o.id) === String(a.payload.id) ? a.payload : o);
      })

      .addCase(addOrder.fulfilled, (s, a) => {
        s.list.push(a.payload);
      })
      .addCase(deleteOrder.fulfilled, (s, a) => {
        s.list = s.list.filter((o) => o.id !== a.payload);
      });

  },
});

export default ordersSlice.reducer;

