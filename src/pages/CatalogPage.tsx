import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchElements } from "../store/elementsSlice";
import { Button } from "../components/ui/Button";

export const CatalogPage = () => {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.elements);
  const [filterLevel, setFilterLevel] = useState<number | "all">("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchElements());
    }
  }, [status, dispatch]);

  const filteredItems = items.filter((item) => {
    const levelMatch = filterLevel === "all" || item.level === filterLevel;
    const categoryMatch =
      filterCategory === "all" || item.category === filterCategory;
    return levelMatch && categoryMatch;
  });

  if (status === "loading") {
    return (
      <div className="container section">
        <h2>Загрузка элементов...</h2>
        <p>Пожалуйста, подождите.</p>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="container section">
        <h2>Ошибка</h2>
        <p>{error}</p>
        <Button onClick={() => dispatch(fetchElements())}>Повторить</Button>
      </div>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <h1>Каталог элементов</h1>
        <p className="section-lead">
          Выберите категорию и уровень, чтобы найти нужный элемент.
        </p>

        {/* Фильтр по категориям */}
        <div style={{ marginBottom: "1.5rem" }}>
          <p
            style={{
              fontWeight: 700,
              marginBottom: "0.5rem",
              fontSize: "0.9rem",
              color: "var(--muted)",
            }}
          >
            Категория
          </p>
          <div className="filter-chips">
            {[
              { value: "all", label: "Все" },
              { value: "stunt", label: "Станты" },
              { value: "pyramid", label: "Пирамиды" },
              { value: "basket", label: "Баскеты" },
            ].map((cat) => (
              <button
                key={cat.value}
                className={`filter-chip ${filterCategory === cat.value ? "is-active" : ""}`}
                onClick={() => setFilterCategory(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Фильтр по уровням */}
        <div style={{ marginBottom: "2rem" }}>
          <p
            style={{
              fontWeight: 700,
              marginBottom: "0.5rem",
              fontSize: "0.9rem",
              color: "var(--muted)",
            }}
          >
            Уровень
          </p>
          <div className="filter-chips">
            <button
              className={`filter-chip ${filterLevel === "all" ? "is-active" : ""}`}
              onClick={() => setFilterLevel("all")}
            >
              Все
            </button>
            {[1, 2, 3, 4, 5, 6].map((lvl) => (
              <button
                key={lvl}
                className={`filter-chip ${filterLevel === lvl ? "is-active" : ""}`}
                onClick={() => setFilterLevel(lvl)}
              >
                Level {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Сетка карточек */}
        {filteredItems.length === 0 ? (
          <p>Элементы не найдены. Попробуйте изменить фильтры.</p>
        ) : (
          <div className="grid-3">
            {filteredItems.map((item) => (
              <Link
                key={item.id}
                to={`/element/${item.id}`}
                className="card-link"
              >
                <article className="card">
                  {item.mainPhoto && (
                    <img
                      src={item.mainPhoto}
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
      </div>
    </section>
  );
};
