import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { CheerElement } from "../types";
import mockData from "../mocks/elements.json";

// Имитация запроса к серверу
export const fetchElements = createAsyncThunk<CheerElement[]>(
  "elements/fetchElements",
  async () => {
    // Имитируем задержку сети (500 мс)
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockData as CheerElement[];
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
  reducers: {
    // Добавление нового элемента (для страницы /add)
    addElement: (state, action: PayloadAction<CheerElement>) => {
      state.items.push(action.payload);
    },
  },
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
        state.error = action.error.message || "Ошибка загрузки данных";
      });
  },
});

export const { addElement } = elementsSlice.actions;
export default elementsSlice.reducer;
