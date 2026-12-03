import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export const LoginPage = () => {
  return (
    <section className="section">
      <div
        className="container"
        style={{ maxWidth: "480px", textAlign: "center" }}
      >
        <h1>Авторизация</h1>
        <p className="section-lead">
          Вход в систему появится на следующем этапе. Пока вы можете
          просматривать каталог и страницы элементов.
        </p>
        <Link to="/catalog">
          <Button>Перейти в каталог</Button>
        </Link>
      </div>
    </section>
  );
};
