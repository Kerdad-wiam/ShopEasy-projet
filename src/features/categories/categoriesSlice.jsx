import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

//Affichage d'un message en cas d'erreur réseau
const getErrorMessage = (error) => {
  const msg = error.message || "";

  if (msg === "Network Error")
    return "Impossible de contacter le serveur. Vérifiez que json-server est lancé.";
  if (msg.includes("404"))
    return "Ressource introuvable (erreur 404).";
  if (msg.includes("500"))
    return "Erreur du serveur (500). Veuillez réessayer plus tard.";

  return "Une erreur est survenue. Veuillez réessayer.";
}; 

export const fetchCategories = createAsyncThunk(
  "categories/fetch",
  async () => (await api.get("/categories")).data
);

export const addCategory = createAsyncThunk(
  "categories/add",
  async (category) => (await api.post("/categories", category)).data
);

export const updateCategory = createAsyncThunk(
  "categories/update",
  async (category) =>
    (await api.put(`/categories/${category.id}`, category)).data
);

export const deleteCategory = createAsyncThunk(
  "categories/delete",
  async (id) => {
    await api.delete(`/categories/${id}`);
    return id;
  }
);

const categoriesSlice = createSlice({
  name: "categories",
  initialState: { list: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
  builder
    .addCase(fetchCategories.pending, (s) => {
      s.status = "loading";
      s.error = null;
    })
    .addCase(fetchCategories.fulfilled, (s, a) => {
      s.status = "succeeded";
      s.list = a.payload;
    })
    .addCase(fetchCategories.rejected, (s, a) => {
      s.status = "failed";
      s.error = getErrorMessage(a.error);
    })
    .addCase(addCategory.fulfilled, (s, a) => {
      s.list.push(a.payload);
    })
    .addCase(addCategory.rejected, (s, a) => {
      s.error = getErrorMessage(a.error);
    })
    .addCase(updateCategory.fulfilled, (s, a) => {
      s.list = s.list.map((c) => (c.id === a.payload.id ? a.payload : c));
    })
    .addCase(updateCategory.rejected, (s, a) => {
      s.error = getErrorMessage(a.error);
    })
    .addCase(deleteCategory.fulfilled, (s, a) => {
      s.list = s.list.filter((c) => c.id !== a.payload);
    })
    .addCase(deleteCategory.rejected, (s, a) => {
      s.error = getErrorMessage(a.error);
    });

},
});

export default categoriesSlice.reducer;