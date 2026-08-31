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

  const handleNavigateCatalog = () => {
    setCurrentView("catalog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectProduct = (product: Produto) => {
    setSelectedProduct(product);
    setCurrentView("product-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-container">
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      <div className="app-main-body">
        {currentView === "home" && (
          <HomePage
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onNavigateCatalog={handleNavigateCatalog}
            onNavigateRegister={() => setCurrentView("register")}
          />
        )}

        {currentView === "catalog" && (
          <CatalogPage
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
      </div>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} QuickStore. Todos os direitos reservados.</p>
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