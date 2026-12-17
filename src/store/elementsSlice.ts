import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { CheerElement } from "../types";

const API_URL = import.meta.env.VITE_API_URL || "/api";

// Загрузка всех элементов
export const fetchElements = createAsyncThunk<CheerElement[]>(
  "elements/fetchElements",
  async () => {
    const res = await fetch(`${API_URL}/elements`);
    if (!res.ok) throw new Error("Ошибка загрузки элементов");
    return res.json();
  },
);
// Загрузка одного элемента по ID
export const fetchElementById = createAsyncThunk<CheerElement, string>(
  "elements/fetchElementById",
  async (id) => {
    const res = await fetch(`${API_URL}/elements/${id}`);
    if (!res.ok) throw new Error("Элемент не найден");
    return res.json();
  },
);

// Добавление нового элемента
export const addElement = createAsyncThunk<
  CheerElement,
  Omit<CheerElement, "id">
>("elements/addElement", async (data) => {
  const res = await fetch(`${API_URL}/elements`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Ошибка добавления элемента");
  return res.json();
});

// Удаление элемента
export const deleteElement = createAsyncThunk<string, string>(
  "elements/deleteElement",
  async (id) => {
    const res = await fetch(`${API_URL}/elements/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Ошибка удаления элемента");
    return id;
  },
);

interface ElementsState {
  items: CheerElement[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: ElementsState = {
  items: [],
  status: "idle",
  error: null,
};

const elementsSlice = createSlice({
  name: "elements",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchElements.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchElements.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchElements.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Ошибка загрузки";
      })
      .addCase(addElement.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteElement.fulfilled, (state, action) => {
        state.items = state.items.filter((el) => el.id !== action.payload);
        state.status = "idle";
      })
      .addCase(fetchElementById.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchElementById.fulfilled, (state, action) => {
        state.status = "succeeded";
        const exists = state.items.find((el) => el.id === action.payload.id);
        if (!exists) state.items.push(action.payload);
      })
      .addCase(fetchElementById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Элемент не найден";
      })
      .addCase(updateElement.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (el) => el.id === action.payload.id,
        );
        if (index !== -1) state.items[index] = action.payload;
      });
  },
});
export const updateElement = createAsyncThunk<
  CheerElement,
  { id: string; data: Partial<CheerElement> }
>("elements/updateElement", async ({ id, data }) => {
  const res = await fetch(`${API_URL}/elements/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Ошибка обновления элемента");
  return res.json();
});

export default elementsSlice.reducer;
