// src/pages/HomePage.tsx
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import heroImage from "../assets/арабеск.jpg";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useEffect } from "react";
import { fetchElements } from "../store/elementsSlice";
const BASE_URL = import.meta.env.VITE_API_URL?.replace(/\/api$/, "") || "";

export const HomePage = () => {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.elements);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchElements());
    }
  }, [status, dispatch]);

  const popular = items.slice(0, 3);
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="badge">Final · Stage 4</span>
            <h1>
              Единая база знаний
              <br />
              по <span className="accent">чир-спорту</span>
            </h1>
            <p className="lead">
              Техника различных элементов чир-спорта: станты, пирамиды, баскеты
              и т.п — с разбором по ролям, видео и правилами безопасности.
            </p>
            <div className="hero-actions">
              {/* Вместо формы подписки — ведем в каталог */}
              <Link to="/catalog">
                <Button className="btn-gradient">Перейти в каталог</Button>
              </Link>
              <Link to="/add">
                <Button variant="ghost">Добавить элемент →</Button>
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src={heroImage}
              alt="Спортсмены выполняют стант — флайер на руках у базы"
              width="520"
              height="640"
              loading="eager"
            />
            <div className="floating-card" aria-hidden="true">
              <span className="dot"></span> Arabesque · Level 3 · Stunt
            </div>
          </div>
        </div>
      </section>

      {/* ===== Блок "Популярные элементы" ===== */}
      <section className="section">
        <div className="container">
          <h2>Популярные элементы</h2>
          <p className="section-lead">
            Начните с самых востребованных стантов и пирамид.
          </p>

          {status === "loading" && <p>Загрузка элементов...</p>}

          {status === "failed" && (
            <p>Не удалось загрузить элементы. Попробуйте позже.</p>
          )}

          {status === "succeeded" && popular.length === 0 && (
            <p>Пока нет элементов. Добавьте первый!</p>
          )}

          {popular.length > 0 && (
            <div className="grid-3">
              {popular.map((item) => (
                <Link
                  key={item.id}
                  to={`/element/${item.id}`}
                  className="card-link"
                >
                  <article className="card">
                    {item.mainPhoto && (
                      <img
                        src={
                          item.mainPhoto?.startsWith("/")
                            ? `${BASE_URL}${item.mainPhoto}`
                            : item.mainPhoto
                        }
                        alt={item.title}
                        style={{
                          width: "100%",
                          height: "160px",
                          objectFit: "cover",
                          borderRadius: "10px",
                          marginBottom: "0.8rem",
                        }}
                      />
                    )}
                    <div
                      style={{
                        display: "flex",
                        gap: "0.4rem",
                        marginBottom: "0.5rem",
                      }}
                    >
                      <span className="badge">Level {item.level}</span>
                      <span
                        className="badge badge-light"
                        style={{ textTransform: "capitalize" }}
                      >
                        {item.category === "stunt"
                          ? "Стант"
                          : item.category === "pyramid"
                            ? "Пирамида"
                            : "Баскет"}
                      </span>
                    </div>
                    <h3>{item.title}</h3>
                    <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                      {item.englishTitle}
                    </p>
                  </article>
                </Link>
              ))}
            </div>
          )}

          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <Link to="/catalog">
              <Button variant="ghost">Смотреть все элементы →</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
