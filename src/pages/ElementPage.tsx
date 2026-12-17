import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { fetchElementById, deleteElement } from "../store/elementsSlice";
import { Button } from "../components/ui/Button";
import { Gallery, type GalleryItem } from "../components/ui/Gallery";
import { ConfirmDialog } from "../components/ui/ConfirmDialog";
const BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/api$/, "") || "";
export const ElementPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.elements);
  const [activeTab, setActiveTab] = useState<"flyer" | "base">("flyer");
  const element = items.find((el) => el.id === id);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const handleDelete = async () => {
    if (!element) return;
    try {
      await dispatch(deleteElement(element.id)).unwrap();
      navigate("/");
    } catch {
      alert("Не удалось удалить элемент");
    }
  };
  useEffect(() => {
    if (id && !element) {
      dispatch(fetchElementById(id));
    }
  }, [id, element, dispatch]);

  // Если данные ещё грузятся
  if ((status === "loading" || status === "idle") && !element) {
    return (
      <div className="container section">
        <h2>Загрузка...</h2>
      </div>
    );
  }

  if (status === "failed" || !element) {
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

  if (element.videos && element.videos.length > 0) {
    element.videos.forEach((video) => {
      if (video.startsWith("/")) {
        mediaItems.push({ type: "video", src: `${BASE_URL}${video}` });
      } else {
        mediaItems.push({ type: "video", src: video });
      }
    });
  } else if (element.videoUrl) {
    // fallback для старых элементов
    if (element.videoUrl.startsWith("/")) {
      mediaItems.push({ type: "video", src: `${BASE_URL}${element.videoUrl}` });
    } else {
      mediaItems.push({ type: "iframe", src: element.videoUrl });
    }
  }

  // Фото
  if (element.photos) {
    element.photos.forEach((photo) => {
      const fullUrl = photo.startsWith("/") ? `${BASE_URL}${photo}` : photo;
      mediaItems.push({ type: "image", src: fullUrl });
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

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Button onClick={() => navigate("/catalog")}>
            Вернуться в каталог
          </Button>
          <Button variant="ghost" onClick={() => setConfirmOpen(true)}>
            Удалить
          </Button>
          <ConfirmDialog
            open={confirmOpen}
            title="Удалить элемент?"
            message={`Элемент «${element.title}» будет удалён без возможности восстановления.`}
            onConfirm={() => {
              setConfirmOpen(false);
              handleDelete();
            }}
            onCancel={() => setConfirmOpen(false)}
          />
          <Link to={`/edit/${element.id}`}>
            <Button variant="ghost">Редактировать</Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
