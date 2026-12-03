// src/pages/HomePage.tsx
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import heroImage from "../assets/арабеск.jpg";

export const HomePage = () => {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="badge">MVP · Stage 3</span>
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
          <div className="grid-3">
            <Link to="/element/1" className="card-link">
              <article className="card">
                <span className="badge">Level 3</span>
                <h3>Либерти</h3>
                <p>Классический стант с одной ногой на бедре базы.</p>
              </article>
            </Link>
            <Link to="/element/2" className="card-link">
              <article className="card">
                <span className="badge">Level 2</span>
                <h3>Хэндс-блок</h3>
                <p>Базовый элемент для начинающих флайеров.</p>
              </article>
            </Link>
            <Link to="/element/4" className="card-link">
              <article className="card">
                <span className="badge">Level 4</span>
                <h3>Купи</h3>
                <p>Заброс флайера в верхнюю позицию.</p>
              </article>
            </Link>
          </div>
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
