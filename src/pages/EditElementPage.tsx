import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchElementById, updateElement } from "../store/elementsSlice";
import { Button } from "../components/ui/Button";
import type { ElementCategory, ElementLevel } from "../types";

const API_URL = import.meta.env.VITE_API_URL || "/api";

export const EditElementPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.elements);
  const element = items.find((el) => el.id === id);

  const [title, setTitle] = useState("");
  const [englishTitle, setEnglishTitle] = useState("");
  const [level, setLevel] = useState<ElementLevel>(1);
  const [category, setCategory] = useState<ElementCategory>("stunt");
  const [descriptionFlyer, setDescriptionFlyer] = useState("");
  const [descriptionBase, setDescriptionBase] = useState("");
  const [safety, setSafety] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [mainPhotoIndex, setMainPhotoIndex] = useState(0);
  const [videos, setVideos] = useState<{ data: string; name: string }[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id && !element) {
      dispatch(fetchElementById(id));
    }
  }, [id, element, dispatch]);

  useEffect(() => {
    if (element) {
      setTitle(element.title);
      setEnglishTitle(element.englishTitle);
      setLevel(element.level);
      setCategory(element.category);
      setDescriptionFlyer(element.descriptionFlyer);
      setDescriptionBase(element.descriptionBase);
      setSafety(element.safety);
      setPhotos(element.photos || []);
      setVideos(
        (element.videos || []).map((url) => ({
          data: url,
          name: url.split("/").pop() || "video",
        })),
      );
      const mainIdx = element.mainPhoto
        ? (element.photos || []).indexOf(element.mainPhoto)
        : 0;
      setMainPhotoIndex(mainIdx >= 0 ? mainIdx : 0);
    }
  }, [element]);

  if (status === "loading" && !element) {
    return (
      <div className="container section">
        <h2>Загрузка...</h2>
      </div>
    );
  }

  if (!element) {
    return (
      <div className="container section">
        <h2>Элемент не найден</h2>
        <Button onClick={() => navigate("/catalog")}>
          Вернуться в каталог
        </Button>
      </div>
    );
  }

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
    e.target.value = "";
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    if (mainPhotoIndex >= photos.length - 1) setMainPhotoIndex(0);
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
      if (file.size > 20 * 1024 * 1024) {
        setError("Видео слишком большое. Максимум 20 МБ.");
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
      // Загружаем новые файлы (те, что начинаются с data:)
      const formData = new FormData();
      const existingPhotos = photos.filter((p) => !p.startsWith("data:"));
      const newPhotos = photos.filter((p) => p.startsWith("data:"));
      const existingVideos = videos
        .filter((v) => !v.data.startsWith("data:"))
        .map((v) => v.data);
      const newVideos = videos.filter((v) => v.data.startsWith("data:"));

      newPhotos.forEach((photo, index) => {
        formData.append("files", base64ToBlob(photo), `photo-${index}.jpg`);
      });
      newVideos.forEach((video, index) => {
        formData.append(
          "files",
          base64ToBlob(video.data),
          `video-${index}.mp4`,
        );
      });

      let uploadedUrls: string[] = [];
      if (formData.has("files")) {
        const uploadRes = await fetch(`${API_URL}/elements/upload`, {
          method: "POST",
          body: formData,
        });
        if (!uploadRes.ok) throw new Error("Ошибка загрузки файлов");
        const data = await uploadRes.json();
        uploadedUrls = data.urls;
      }

      const BASE_URL = API_URL.replace(/\/api$/, "");
      const uploadedPhotos = uploadedUrls
        .filter((u) => !u.includes(".mp4"))
        .map((u) => `${BASE_URL}${u}`);
      const uploadedVideos = uploadedUrls
        .filter((u) => u.includes(".mp4"))
        .map((u) => `${BASE_URL}${u}`);

      const allPhotos = [...existingPhotos, ...uploadedPhotos];
      const allVideos = [...existingVideos, ...uploadedVideos];

      await dispatch(
        updateElement({
          id: element.id,
          data: {
            title: title.trim(),
            englishTitle: englishTitle.trim(),
            level,
            category,
            descriptionFlyer: descriptionFlyer.trim(),
            descriptionBase: descriptionBase.trim(),
            safety: safety.trim(),
            photos: allPhotos,
            mainPhoto: allPhotos[mainPhotoIndex] || allPhotos[0],
            videos: allVideos,
            videoUrl: allVideos[0],
          },
        }),
      ).unwrap();

      navigate(`/element/${element.id}`);
    } catch (err: any) {
      setError(err.message || "Ошибка при сохранении элемента");
    }
  };

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: "700px" }}>
        <h1>Редактировать элемент</h1>
        {error && (
          <div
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
          {/* Поля аналогично AddElementPage */}
          <div>
            <label>Название (рус.) *</label>
            <input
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
          <div>
            <label>Название (англ.) *</label>
            <input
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
          <div style={{ display: "flex", gap: "1rem" }}>
            <div style={{ flex: 1 }}>
              <label>Уровень</label>
              <select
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
              <label>Категория</label>
              <select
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
          <div>
            <label>Техника для флайера *</label>
            <textarea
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
          <div>
            <label>Техника для базы *</label>
            <textarea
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
          <div>
            <label>Техника безопасности *</label>
            <textarea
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

          {/* Фото */}
          <div>
            <label>Фото *</label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              style={{ display: "block", marginBottom: "0.8rem" }}
            />
            {photos.length > 0 && (
              <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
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
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Видео */}
          <div>
            <label>Видео * (до 3 штук)</label>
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
          </div>

          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <Button type="submit">Сохранить</Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate(`/element/${element.id}`)}
            >
              Отмена
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};
