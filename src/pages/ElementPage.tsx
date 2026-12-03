import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import { Button } from "../components/ui/Button";
import { Gallery, type GalleryItem } from "../components/ui/Gallery";
export const ElementPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { items, status } = useAppSelector((state) => state.elements);
  const [activeTab, setActiveTab] = useState<"flyer" | "base">("flyer");

  // Находим элемент по ID
  const element = items.find((el) => el.id === id);

  // Если данные ещё грузятся
  if (status === "loading") {
    return (
      <div className="container section">
        <h2>Загрузка...</h2>
      </div>
    );
  }

  // Если элемент не найден
  if (!element) {
    return (
      <div className="container section">
        <h2>Элемент не найден</h2>
        <p>Возможно, он был удалён или вы перешли по неверной ссылке.</p>
        <Button onClick={() => navigate("/catalog")}>
          Вернуться в каталог
        </Button>
      </div>
    );
  }
  // Собираем все медиа в один массив
  const mediaItems: GalleryItem[] = [];

  // Сначала видео (если есть) — или можно фото первыми
  if (element.videoUrl) {
    if (element.videoUrl.startsWith("/")) {
      // Локальный файл из public
      mediaItems.push({ type: "video", src: element.videoUrl });
    } else {
      // YouTube или внешняя ссылка
      mediaItems.push({ type: "iframe", src: element.videoUrl });
    }
  }

  // 3. Фото
  if (element.photos && element.photos.length > 0) {
    element.photos.forEach((photo) => {
      mediaItems.push({ type: "image", src: photo });
    });
  }
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "800px" }}>
        {/* Хлебные крошки / Назад */}
        <Link
          to="/catalog"
          style={{ color: "var(--muted)", fontSize: "0.9rem" }}
        >
          ← Назад в каталог
        </Link>

        {/* Заголовок и бейджи */}
        <div style={{ marginTop: "1rem", marginBottom: "2rem" }}>
          <div
            style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}
          >
            <span className="badge">Level {element.level}</span>
            <span
              className="badge badge-light"
              style={{ textTransform: "capitalize" }}
            >
              {element.category === "stunt"
                ? "Стант"
                : element.category === "pyramid"
                  ? "Пирамида"
                  : "Баскет"}
            </span>
          </div>
          <h1>{element.title}</h1>
          <p style={{ color: "var(--muted)", fontSize: "1.1rem" }}>
            {element.englishTitle}
          </p>
        </div>

        {mediaItems.length > 0 && (
          <Gallery items={mediaItems} title={element.title} />
        )}
        {/* Вкладки */}
        <div className="mock-tabs" style={{ marginBottom: "1.5rem" }}>
          <button
            className={`mock-tab ${activeTab === "flyer" ? "is-active" : ""}`}
            onClick={() => setActiveTab("flyer")}
            style={{
              cursor: "pointer",
              background: activeTab === "flyer" ? "#e11d48" : "transparent",
              color: activeTab === "flyer" ? "#fff" : "inherit",
            }}
          >
            Флайер
          </button>
          <button
            className={`mock-tab ${activeTab === "base" ? "is-active" : ""}`}
            onClick={() => setActiveTab("base")}
            style={{
              cursor: "pointer",
              background: activeTab === "base" ? "#e11d48" : "transparent",
              color: activeTab === "base" ? "#fff" : "inherit",
            }}
          >
            База
          </button>
        </div>

        {/* Контент вкладки */}
        <div className="card" style={{ marginBottom: "2rem" }}>
          <h3>Техника для {activeTab === "flyer" ? "флайера" : "базы"}</h3>
          <p style={{ marginTop: "0.5rem", lineHeight: "1.7" }}>
            {activeTab === "flyer"
              ? element.descriptionFlyer
              : element.descriptionBase}
          </p>
        </div>

        {/* Блок безопасности */}
        <div className="mock-safety" style={{ marginBottom: "2rem" }}>
          🛡️ <strong>Техника безопасности:</strong> {element.safety}
        </div>

        {/* Кнопка действия */}
        <Button onClick={() => navigate("/catalog")}>
          Вернуться в каталог
        </Button>
      </div>
    </section>
  );
};
