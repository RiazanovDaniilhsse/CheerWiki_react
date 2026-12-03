import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Gallery, type GalleryItem } from "./Gallery";

const items: GalleryItem[] = [
  { type: "image", src: "/img1.jpg" },
  { type: "image", src: "/img2.jpg" },
];

describe("Gallery", () => {
  it("рендерит первое изображение", () => {
    render(<Gallery items={items} title="Либерти" />);
    const img = screen.getByAltText("Либерти — изображение 1");
    expect(img).toHaveAttribute("src", "/img1.jpg");
  });

  it("переключает на следующее изображение по кнопке", () => {
    render(<Gallery items={items} title="Либерти" />);

    fireEvent.click(screen.getByLabelText("Следующее"));
    const img = screen.getByAltText("Либерти — изображение 2");
    expect(img).toHaveAttribute("src", "/img2.jpg");
  });

  it("переключает на предыдущее изображение по кнопке", () => {
    render(<Gallery items={items} title="Либерти" />);

    fireEvent.click(screen.getByLabelText("Предыдущее"));
    const img = screen.getByAltText("Либерти — изображение 2");
    expect(img).toHaveAttribute("src", "/img2.jpg");
  });

  it("не показывает кнопки навигации, если один элемент", () => {
    render(<Gallery items={[items[0]]} title="Либерти" />);
    expect(screen.queryByLabelText("Следующее")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Предыдущее")).not.toBeInTheDocument();
  });
});
