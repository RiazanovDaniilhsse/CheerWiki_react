import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../store/hooks";
import { addElement } from "../store/elementsSlice";
import { Button } from "../components/ui/Button";
import type { ElementCategory, ElementLevel } from "../types";
const API_URL = import.meta.env.VITE_API_URL || "/api";

export const AddElementPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Текстовые поля
  const [title, setTitle] = useState("");
  const [englishTitle, setEnglishTitle] = useState("");
  const [level, setLevel] = useState<ElementLevel>(1);
  const [category, setCategory] = useState<ElementCategory>("stunt");
  const [descriptionFlyer, setDescriptionFlyer] = useState("");
  const [descriptionBase, setDescriptionBase] = useState("");
  const [safety, setSafety] = useState("");

  // Фото
  const [photos, setPhotos] = useState<string[]>([]);
  const [mainPhotoIndex, setMainPhotoIndex] = useState(0);
  const [videos, setVideos] = useState<{ data: string; name: string }[]>([]);
  // Ошибки
  const [error, setError] = useState("");

  // Загрузка фото (преобразуем в base64)
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos((prev) => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
    // Сбрасываем input, чтобы можно было загрузить те же файлы снова
    e.target.value = "";
  };

  // Удаление фото
  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    if (mainPhotoIndex >= photos.length - 1) {
      setMainPhotoIndex(0);
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    if (videos.length + files.length > 3) {
      setError("Можно загрузить не более 3 видео.");
      e.target.value = "";
      return;
    }

    Array.from(files).forEach((file) => {
      if (file.size > 50 * 1024 * 1024) {
        setError("Видео слишком большое. Максимум 50 МБ.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setVideos((prev) => [
          ...prev,
          { data: reader.result as string, name: file.name },
        ]);
      };
      reader.readAsDataURL(file);
    });

    e.target.value = "";
  };
  const removeVideo = (index: number) => {
    setVideos((prev) => prev.filter((_, i) => i !== index));
  };

  // Преобразование ссылки YouTube в embed
  const base64ToBlob = (base64: string): Blob => {
    const [meta, data] = base64.split(",");
    const mime = meta.match(/:(.*?);/)?.[1] || "application/octet-stream";
    const binary = atob(data);
    const array = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) array[i] = binary.charCodeAt(i);
    return new Blob([array], { type: mime });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !title.trim() ||
      !englishTitle.trim() ||
      !descriptionFlyer.trim() ||
      !descriptionBase.trim() ||
      !safety.trim()
    ) {
      setError("Пожалуйста, заполните все обязательные поля.");
      return;
    }

    if (photos.length === 0) {
      setError("Пожалуйста, загрузите хотя бы одно фото элемента.");
      return;
    }

    if (videos.length === 0) {
      setError("Пожалуйста, загрузите хотя бы одно видео элемента.");
      return;
    }
    try {
      // Загружаем файлы на сервер
      const formData = new FormData();
      photos.forEach((photo, index) => {
        // photo — base64-строка, преобразуем обратно в Blob
        const blob = base64ToBlob(photo);
        formData.append("files", blob, `photo-${index}.jpg`);
      });

      videos.forEach((video, index) => {
        const videoBlob = base64ToBlob(video.data);
        formData.append("files", videoBlob, `video-${index}.mp4`);
      });

      const uploadRes = await fetch(`${API_URL}/elements/upload`, {
        method: "POST",
        body: formData,
      });
      if (!uploadRes.ok) throw new Error("Ошибка загрузки файлов");
      const { urls } = await uploadRes.json();
      const BASE_URL = API_URL.replace(/\/api$/, "");

      const photoUrls = urls
        .filter((u: string) => !u.includes(".mp4"))
        .map((u: string) => `${BASE_URL}${u}`);

      const videoUrls = urls
        .filter((u: string) => u.includes(".mp4"))
        .map((u: string) => `${BASE_URL}${u}`);
      const newElement = {
        title: title.trim(),
        englishTitle: englishTitle.trim(),
        level,
        category,
        descriptionFlyer: descriptionFlyer.trim(),
        descriptionBase: descriptionBase.trim(),
        safety: safety.trim(),
        videoUrl: videoUrls[0] || undefined,
        videos: videoUrls,
        photos: photoUrls,
        mainPhoto: photoUrls[mainPhotoIndex] || photoUrls[0],
      };

      await dispatch(addElement(newElement)).unwrap();
      navigate("/catalog");
    } catch (err: any) {
      setError(err.message || "Ошибка при сохранении элемента");
    }
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "700px" }}>
        <h1>Добавить элемент</h1>
        <p className="section-lead">
          Заполните информацию о новом элементе чир-спорта.
        </p>

        {error && (
          <div
            className="form-status error"
            style={{
              marginBottom: "1rem",
              padding: "0.8rem",
              background: "#fee2e2",
              borderRadius: "8px",
              color: "#b91c1c",
            }}
          >
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}
        >
          {/* Название (рус.) */}
          <div>
            <label
              htmlFor="title"
              style={{
                display: "block",
                marginBottom: "0.3rem",
                fontWeight: 600,
              }}
            >
              Название (рус.) *
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "8px",
                border: "1px solid var(--line)",
              }}
            />
          </div>

          {/* Название (англ.) */}
          <div>
            <label
              htmlFor="englishTitle"
              style={{
                display: "block",
                marginBottom: "0.3rem",
                fontWeight: 600,
              }}
            >
              Название (англ.) *
            </label>
            <input
              id="englishTitle"
              type="text"
              value={englishTitle}
              onChange={(e) => setEnglishTitle(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "8px",
                border: "1px solid var(--line)",
              }}
            />
          </div>

          {/* Уровень и категория */}
          <div style={{ display: "flex", gap: "1rem" }}>
            <div style={{ flex: 1 }}>
              <label
                htmlFor="level"
                style={{
                  display: "block",
                  marginBottom: "0.3rem",
                  fontWeight: 600,
                }}
              >
                Уровень
              </label>
              <select
                id="level"
                value={level}
                onChange={(e) =>
                  setLevel(Number(e.target.value) as ElementLevel)
                }
                style={{
                  width: "100%",
                  padding: "0.7rem",
                  borderRadius: "8px",
                  border: "1px solid var(--line)",
                }}
              >
                {[1, 2, 3, 4, 5, 6].map((l) => (
                  <option key={l} value={l}>
                    Level {l}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label
                htmlFor="category"
                style={{
                  display: "block",
                  marginBottom: "0.3rem",
                  fontWeight: 600,
                }}
              >
                Категория
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ElementCategory)}
                style={{
                  width: "100%",
                  padding: "0.7rem",
                  borderRadius: "8px",
                  border: "1px solid var(--line)",
                }}
              >
                <option value="stunt">Стант</option>
                <option value="pyramid">Пирамида</option>
                <option value="basket">Баскет</option>
              </select>
            </div>
          </div>

          {/* Техника флайера */}
          <div>
            <label
              htmlFor="descriptionFlyer"
              style={{
                display: "block",
                marginBottom: "0.3rem",
                fontWeight: 600,
              }}
            >
              Техника для флайера *
            </label>
            <textarea
              id="descriptionFlyer"
              value={descriptionFlyer}
              onChange={(e) => setDescriptionFlyer(e.target.value)}
              rows={3}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "8px",
                border: "1px solid var(--line)",
                resize: "vertical",
              }}
            />
          </div>

          {/* Техника базы */}
          <div>
            <label
              htmlFor="descriptionBase"
              style={{
                display: "block",
                marginBottom: "0.3rem",
                fontWeight: 600,
              }}
            >
              Техника для базы *
            </label>
            <textarea
              id="descriptionBase"
              value={descriptionBase}
              onChange={(e) => setDescriptionBase(e.target.value)}
              rows={3}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "8px",
                border: "1px solid var(--line)",
                resize: "vertical",
              }}
            />
          </div>

          {/* Безопасность */}
          <div>
            <label
              htmlFor="safety"
              style={{
                display: "block",
                marginBottom: "0.3rem",
                fontWeight: 600,
              }}
            >
              Техника безопасности *
            </label>
            <textarea
              id="safety"
              value={safety}
              onChange={(e) => setSafety(e.target.value)}
              rows={2}
              required
              style={{
                width: "100%",
                padding: "0.7rem",
                borderRadius: "8px",
                border: "1px solid var(--line)",
                resize: "vertical",
              }}
            />
          </div>

          {/* Загрузка фото */}
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.3rem",
                fontWeight: 600,
              }}
            >
              Фото элемента *
            </label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              style={{ display: "block", marginBottom: "0.8rem" }}
            />

            {photos.length > 0 && (
              <>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Выберите главное фото (оно будет на карточке):
                </p>
                <div
                  style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}
                >
                  {photos.map((photo, index) => (
                    <div key={index} style={{ position: "relative" }}>
                      <label style={{ cursor: "pointer" }}>
                        <input
                          type="radio"
                          name="mainPhoto"
                          checked={mainPhotoIndex === index}
                          onChange={() => setMainPhotoIndex(index)}
                          style={{
                            position: "absolute",
                            top: "6px",
                            left: "6px",
                            zIndex: 2,
                          }}
                        />
                        <img
                          src={photo}
                          alt={`Фото ${index + 1}`}
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "cover",
                            borderRadius: "8px",
                            border:
                              mainPhotoIndex === index
                                ? "3px solid var(--primary)"
                                : "1px solid var(--line)",
                            display: "block",
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => removePhoto(index)}
                        style={{
                          position: "absolute",
                          top: "-6px",
                          right: "-6px",
                          width: "22px",
                          height: "22px",
                          borderRadius: "50%",
                          background: "var(--primary)",
                          color: "#fff",
                          border: "none",
                          cursor: "pointer",
                          fontSize: "0.8rem",
                          lineHeight: 1,
                        }}
                        title="Удалить фото"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
          {/* Загрузка видео */}
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.3rem",
                fontWeight: 600,
              }}
            >
              Видео элемента * (до 3 штук)
            </label>
            <input
              type="file"
              accept="video/*"
              multiple
              onChange={handleVideoUpload}
              style={{ display: "block" }}
            />
            {videos.length > 0 && (
              <ul style={{ marginTop: "0.5rem", paddingLeft: "1.2rem" }}>
                {videos.map((video, index) => (
                  <li
                    key={index}
                    style={{ fontSize: "0.85rem", color: "var(--muted)" }}
                  >
                    {video.name}{" "}
                    <button
                      type="button"
                      onClick={() => removeVideo(index)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "var(--primary)",
                        cursor: "pointer",
                        fontWeight: 600,
                        textDecoration: "underline",
                      }}
                    >
                      Удалить
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <p
              style={{
                fontSize: "0.8rem",
                color: "var(--muted)",
                marginTop: "0.3rem",
              }}
            >
              Максимум 3 видео по 20 МБ.
            </p>
          </div>
          {/* Кнопки */}
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <Button type="submit">Сохранить</Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate("/catalog")}
            >
              Отмена
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};
