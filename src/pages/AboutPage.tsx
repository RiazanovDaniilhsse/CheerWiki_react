export const AboutPage = () => {
  return (
    <>
      <section id="problem" className="section problem">
        <div className="container">
          <h2>Что не так с чир-спортом сейчас</h2>
          <p className="section-lead">
            Знания есть — но они разбросаны по роликам, чатам и сложным
            регламентам.
          </p>
          <div className="grid-4">
            <article className="card problem-card">
              <span className="icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M3 5v14a9 3 0 0 0 18 0V5" />
                  <path d="M3 12a9 3 0 0 0 18 0" />
                </svg>
              </span>
              <h3>Нет единой базы</h3>
              <p>
                В СНГ нет структурированного источника по правилам и технике
                элементов.
              </p>
            </article>
            <article className="card problem-card">
              <span className="icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </span>
              <h3>Фрагментация</h3>
              <p>
                Материалы разбросаны по соцсетям, роликам и тяжёлым
                PDF-документам.
              </p>
            </article>
            <article className="card problem-card">
              <span className="icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </span>
              <h3>Риски для здоровья</h3>
              <p>
                Ошибки в биомеханике стантов и пирамид из-за отсутствия
                наглядных пособий.
              </p>
            </article>
            <article className="card problem-card">
              <span className="icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <line x1="18" y1="8" x2="23" y2="13" />
                  <line x1="23" y1="8" x2="18" y2="13" />
                </svg>
              </span>
              <h3>Нет разбора по ролям</h3>
              <p>
                Спортсменам нужна техника «своей» роли, тренерам — быстрый
                подбор элементов.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section solution">
        <div className="container solution-inner">
          <div>
            <span className="badge badge-light">Решение</span>
            <h2>Вики-энциклопедия, которая понимает чир-спорт</h2>
            <p>
              CheerWiki — структурированный каталог элементов с фильтрами по
              уровню и категории, видеодемонстрациями и разбором техники для
              каждой роли: флайер, база.
            </p>
          </div>
          <ul className="checklist">
            <li>Категории, теги и уровни сложности</li>
            <li>Видео + фото + разбор по ролям</li>
            <li>Мгновенные фильтры за 1 клик</li>
            <li>Правила безопасности в каждой карточке</li>
          </ul>
        </div>
      </section>
      <section id="features" className="section features">
        <div className="container">
          <h2>Возможности</h2>
          <p className="section-lead">
            Всё, что нужно спортсмену и тренеру — в одном месте.
          </p>
          <div className="grid-3">
            <article className="card feature-card">
              <span className="feature-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
              </span>
              <h3>Каталог с фильтрами</h3>
              <p>
                Level 1–6, станты, пирамиды, баскеты. Поиск по названию, тегам и
                категориям.
              </p>
            </article>
            <article className="card feature-card">
              <span className="feature-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <h3>Разбор по ролям</h3>
              <p>
                Отдельные вкладки для флайера и базы — каждый видит свою часть
                техники.
              </p>
            </article>
            <article className="card feature-card">
              <span className="feature-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="10 8 16 12 10 16 10 8" />
                </svg>
              </span>
              <h3>Видеодемонстрации</h3>
              <p>Короткие ролики выполнения элемента и правил безопасности.</p>
            </article>
            <article className="card feature-card">
              <span className="feature-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </span>
              <h3>Безопасность</h3>
              <p>
                Обязательный блок с техникой безопасности для каждого элемента.
              </p>
            </article>
            <article className="card feature-card">
              <span className="feature-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
              </span>
              <h3>User-generated контент</h3>
              <p>
                Возможность добавить страничку для ещё не описанного элемента.
              </p>
            </article>
            <article className="card feature-card">
              <span className="feature-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                  <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
              </span>
              <h3>Удобный интерфейс</h3>
              <p>Адаптивный интерфейс для использования прямо на тренировке.</p>
            </article>
          </div>
        </div>
      </section>
      <section id="how" className="section how">
        <div className="container">
          <h2>Как это работает</h2>
          <div className="grid-2">
            <article className="scenario">
              <div className="scenario-head">
                <span className="scenario-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <h3>Сценарий спортсмена</h3>
              </div>
              <ol className="steps">
                <li>
                  Выбирает фильтр: <strong>Level 2 → Станты</strong>
                </li>
                <li>
                  Открывает карточку элемента <strong>«Prep Extension»</strong>
                </li>
                <li>
                  Переключает роль на <strong>«Флайер»</strong> и изучает работу
                  корпуса
                </li>
                <li>Смотрит короткое видео и правила безопасности</li>
              </ol>
            </article>

            <article className="scenario">
              <div className="scenario-head">
                <span className="scenario-icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                    <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
                    <path d="M9 14l2 2 4-4" />
                  </svg>
                </span>
                <h3>Сценарий тренера</h3>
              </div>
              <ol className="steps">
                <li>Открывает сайт с планшета прямо на занятии</li>
                <li>Фильтрует элементы по нужному тегу</li>
                <li>Наглядно показывает технику спортсменам</li>
                <li>Экономит время на объяснениях</li>
              </ol>
            </article>
          </div>
        </div>
      </section>
      <section id="preview" className="section preview">
        <div className="container">
          <h2>Как это выглядит</h2>
          <p className="section-lead">Превью основных экранов продукта.</p>

          <div className="preview-grid">
            <div className="preview-mock">
              <div className="mock-header">
                <span className="mock-logo">
                  Cheer<strong>Wiki</strong>
                </span>
                <span className="mock-search">Поиск…</span>
              </div>
              <div className="mock-chips">
                <span className="mock-chip is-active">Все</span>
                <span className="mock-chip">Станты</span>
                <span className="mock-chip">Пирамиды</span>
                <span className="mock-chip">Баскеты</span>
              </div>
              <div className="mock-cards">
                <div className="mock-card">
                  <span className="mock-level">Level 3</span>
                  <span className="mock-title">Либерти</span>
                  <span className="mock-sub">Liberty</span>
                </div>
                <div className="mock-card">
                  <span className="mock-level">Level 2</span>
                  <span className="mock-title">Хэндс-блок</span>
                  <span className="mock-sub">Prep Extension</span>
                </div>
                <div className="mock-card">
                  <span className="mock-level">Level 2</span>
                  <span className="mock-title">Пирамида «Two-two-one»</span>
                  <span className="mock-sub">Two-two-one</span>
                </div>
                <div className="mock-card">
                  <span className="mock-level">Level 4</span>
                  <span className="mock-title">Заброс в купи</span>
                  <span className="mock-sub">Cupie</span>
                </div>
              </div>
              <p className="preview-caption">Главная — каталог с фильтрами</p>
            </div>

            <div className="preview-mock">
              <div className="mock-header">
                <span className="mock-back">← Каталог</span>
                <span className="mock-badges">
                  <span className="mock-level">Level 3</span>
                  <span className="mock-tag">Stunt</span>
                </span>
              </div>
              <div className="mock-h1">Либерти</div>
              <div className="mock-sub">Liberty · 4 чел.</div>

              <div className="mock-video">
                <span className="mock-play" aria-hidden="true">
                  ▶
                </span>
              </div>

              <div className="mock-tabs">
                <span className="mock-tab is-active">Флайер</span>
                <span className="mock-tab">База</span>
              </div>
              <div className="mock-panel"></div>
              <div className="mock-panel mock-panel-sm"></div>

              <div className="mock-safety">🛡️ Техника безопасности</div>
              <p className="preview-caption">
                Карточка элемента — вики-страница
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="compare" className="section compare">
        <div className="container">
          <h2>Почему не соцсети и не PDF</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Критерий</th>
                  <th scope="col">Соцсети</th>
                  <th scope="col">PDF-регламенты</th>
                  <th scope="col" className="highlight">
                    CheerWiki
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Структура</th>
                  <td>Низкая (лента, хаос)</td>
                  <td>Формальная</td>
                  <td className="highlight">Высокая</td>
                </tr>
                <tr>
                  <th scope="row">Разбор техники</th>
                  <td>Видео без деталей</td>
                  <td>Нет визуализаций</td>
                  <td className="highlight">Видео + фото + роли</td>
                </tr>
                <tr>
                  <th scope="row">Поиск</th>
                  <td>Отсутствует</td>
                  <td>По 100+ страниц</td>
                  <td className="highlight">Быстрый поиск, фильтры</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};
