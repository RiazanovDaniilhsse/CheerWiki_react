import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "./Button";

describe("Button", () => {
  it("рендерит текст кнопки", () => {
    render(<Button>Нажми меня</Button>);
    expect(screen.getByText("Нажми меня")).toBeInTheDocument();
  });

  it("вызывает onClick при клике", () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Клик</Button>);

    fireEvent.click(screen.getByText("Клик"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("применяет класс btn-primary по умолчанию", () => {
    render(<Button>Кнопка</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("btn-primary");
  });

  it('применяет класс btn-ghost при variant="ghost"', () => {
    render(<Button variant="ghost">Кнопка</Button>);
    const button = screen.getByRole("button");
    expect(button).toHaveClass("btn-ghost");
  });

  it("не вызывает onClick, если кнопка disabled", () => {
    const handleClick = vi.fn();
    render(
      <Button onClick={handleClick} disabled>
        Кнопка
      </Button>,
    );

    fireEvent.click(screen.getByText("Кнопка"));
    expect(handleClick).not.toHaveBeenCalled();
  });
});
