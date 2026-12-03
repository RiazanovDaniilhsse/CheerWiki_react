import { useState, useEffect } from "react";

export type GalleryItemType = "image" | "video" | "iframe";

export interface GalleryItem {
  type: GalleryItemType;
  src: string;
}

interface GalleryProps {
  items: GalleryItem[];
  title: string;
}

export const Gallery = ({ items, title }: GalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Сброс индекса, если items изменились
  useEffect(() => {
    setCurrentIndex(0);
  }, [items.length]);

  // Управление с клавиатуры
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  if (items.length === 0) return null;

  const current = items[currentIndex];

  const goPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const renderMedia = () => {
    switch (current.type) {
      case "image":
        return (
          <img
            src={current.src}
            alt={`${title} — изображение ${currentIndex + 1}`}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        );
      case "video":
        return (
          <video
            key={current.src}
            controls
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          >
            <source src={current.src} type="video/mp4" />
            Ваш браузер не поддерживает видео.
          </video>
        );
      case "iframe":
        return (
          <iframe
            key={current.src}
            src={current.src}
            title={`${title} — видео ${currentIndex + 1}`}
            style={{ width: "100%", height: "100%", border: "none" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ marginBottom: "2rem" }}>
      <div
        style={{
          position: "relative",
          background: "#0f172a",
          borderRadius: "12px",
          overflow: "hidden",
          aspectRatio: "16 / 9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {renderMedia()}

        {/* Кнопки навигации */}
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Предыдущее"
              style={navButtonStyle("left")}
            >
              ‹
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Следующее"
              style={navButtonStyle("right")}
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Точки-индикаторы */}
      {items.length > 1 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.4rem",
            marginTop: "0.8rem",
          }}
        >
          {items.map((item, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Перейти к слайду ${index + 1} (${item.type})`}
              style={{
                width: index === currentIndex ? "24px" : "8px",
                height: "8px",
                borderRadius: "999px",
                border: "none",
                background:
                  index === currentIndex ? "var(--primary)" : "var(--line)",
                cursor: "pointer",
                transition: "all 0.25s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      )}

      {/* Подпись с типом текущего медиа */}
      <p
        style={{
          textAlign: "center",
          color: "var(--muted)",
          fontSize: "0.85rem",
          marginTop: "0.5rem",
        }}
      >
        {current.type === "image"
          ? "Фото"
          : current.type === "video"
            ? "Видео"
            : "Видео (внешнее)"}{" "}
        {currentIndex + 1} из {items.length}
      </p>
    </div>
  );
};

const navButtonStyle = (side: "left" | "right"): React.CSSProperties => ({
  position: "absolute",
  top: "50%",
  [side]: "10px",
  transform: "translateY(-50%)",
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  border: "none",
  background: "rgba(255, 255, 255, 0.85)",
  color: "#0f172a",
  fontSize: "1.4rem",
  fontWeight: 700,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
  zIndex: 2,
});
