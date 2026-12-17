import { describe, it, expect } from "vitest";
import elementsReducer, { addElement, fetchElements } from "./elementsSlice";
import type { CheerElement } from "../types";

const mockElement: CheerElement = {
  id: "1",
  title: "Либерти",
  englishTitle: "Liberty",
  level: 3,
  category: "stunt",
  descriptionFlyer: "Техника флайера",
  descriptionBase: "Техника базы",
  safety: "Безопасность",
};

describe("elementsSlice", () => {
  it("возвращает начальное состояние", () => {
    const state = elementsReducer(undefined, { type: "unknown" });
    expect(state.items).toEqual([]);
    expect(state.status).toBe("idle");
    expect(state.error).toBeNull();
  });

  it("addElement.fulfilled добавляет новый элемент", () => {
    const action = {
      type: addElement.fulfilled.type,
      payload: mockElement,
    };
    const newState = elementsReducer(undefined, action);
    expect(newState.items).toHaveLength(1);
    expect(newState.items[0].title).toBe("Либерти");
  });

  it("fetchElements.pending устанавливает статус loading", () => {
    const action = { type: fetchElements.pending.type };
    const newState = elementsReducer(undefined, action);

    expect(newState.status).toBe("loading");
    expect(newState.error).toBeNull();
  });

  it("fetchElements.fulfilled сохраняет данные", () => {
    const action = {
      type: fetchElements.fulfilled.type,
      payload: [mockElement],
    };
    const newState = elementsReducer(undefined, action);

    expect(newState.status).toBe("succeeded");
    expect(newState.items).toHaveLength(1);
    expect(newState.items[0].title).toBe("Либерти");
  });

  it("fetchElements.rejected устанавливает ошибку", () => {
    const action = {
      type: fetchElements.rejected.type,
      error: { message: "Ошибка сети" },
    };
    const newState = elementsReducer(undefined, action);

    expect(newState.status).toBe("failed");
    expect(newState.error).toBe("Ошибка сети");
  });
});
