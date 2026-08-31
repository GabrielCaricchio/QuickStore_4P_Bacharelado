import { useState } from "react";
import "./App.css";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Header from "./components/header";
import CartDrawer from "./components/CartDrawer";
import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./Pagina/PaginaProduto";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import type { Produto } from "./types/Produto";

function MainContent() {
  const [currentView, setCurrentView] = useState<string>("home");
  const [selectedProduct, setSelectedProduct] = useState<Produto | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  const handleNavigateCatalog = (category?: string) => {
    if (category) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory("Todos");
    }
    setCurrentView("catalog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectProduct = (product: Produto) => {
    setSelectedProduct(product);
    setCurrentView("product-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      setCurrentView("catalog");
    }
  };

  return (
    <div className="qs-app">
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      <main className="qs-main-content">
        {currentView === "home" && (
          <HomePage
            onNavigateCatalog={handleNavigateCatalog}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentView === "catalog" && (
          <CatalogPage
            initialCategory={selectedCategory}
            initialSearch={searchQuery}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentView === "product-detail" && selectedProduct && (
          <ProductPage
            product={selectedProduct}
            onBack={() => setCurrentView("catalog")}
          />
        )}

        {currentView === "login" && (
          <LoginPage
            onSuccess={() => setCurrentView("home")}
            onNavigateRegister={() => setCurrentView("register")}
          />
        )}

        {currentView === "register" && (
          <RegisterPage
            onSuccess={() => setCurrentView("home")}
            onNavigateLogin={() => setCurrentView("login")}
          />
        )}
      </main>

      <footer className="qs-footer">
        <div className="qs-footer-container">
          <div className="qs-footer-col">
            <div className="qs-logo">
              <span className="qs-logo-icon">⚡</span> Quick<span>Store</span>
            </div>
            <p>
              A sua loja online de eletrônicos, periféricos e tecnologia com velocidade e segurança.
            </p>
          </div>

          <div className="qs-footer-col">
            <h4>Navegação Rápida</h4>
            <ul>
              <li><button onClick={() => setCurrentView("home")}>Início</button></li>
              <li><button onClick={() => handleNavigateCatalog()}>Loja Completa</button></li>
              <li><button onClick={() => handleNavigateCatalog("Eletrônicos")}>Eletrônicos</button></li>
              <li><button onClick={() => handleNavigateCatalog("Periféricos")}>Periféricos</button></li>
            </ul>
          </div>

          <div className="qs-footer-col">
            <h4>Minha Conta</h4>
            <ul>
              <li><button onClick={() => setCurrentView("login")}>Entrar</button></li>
              <li><button onClick={() => setCurrentView("register")}>Criar Conta</button></li>
            </ul>
          </div>

          <div className="qs-footer-col">
            <h4>Atendimento</h4>
            <p>suporte@quickstore.com</p>
            <p>(81) 98888-7777</p>
            <p>Recife — PE, Brasil</p>
          </div>
        </div>

        <div className="qs-footer-bottom">
          <p>© {new Date().getFullYear()} QuickStore. Todos os direitos reservados. Backend Spring Boot & PostgreSQL.</p>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <MainContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;