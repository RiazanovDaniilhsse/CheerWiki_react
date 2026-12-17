import { HashRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { CatalogPage } from "./pages/CatalogPage";
import { ElementPage } from "./pages/ElementPage";
import { AddElementPage } from "./pages/AddElementPage";
import { LoginPage } from "./pages/LoginPage";
import { EditElementPage } from "./pages/EditElementPage";
function App() {
  return (
    <HashRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/element/:id" element={<ElementPage />} />{" "}
          <Route path="/add" element={<AddElementPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/edit/:id" element={<EditElementPage />} />
        </Routes>
      </main>
      <Footer />
    </HashRouter>
  );
}

export default App;
