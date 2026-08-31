import React from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchSubmit: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
}) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems, setIsCartOpen } = useCart();

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSearchSubmit();
    }
  };

  return (
    <header className="qs-header">
      <div className="qs-header-container">
        {/* Brand Logo */}
        <div className="qs-logo" onClick={() => setCurrentView("home")} role="button" tabIndex={0}>
          <div className="qs-logo-icon">⚡</div>
          <div className="qs-logo-text">
            Quick<span>Store</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="qs-search-bar">
          <input
            type="text"
            placeholder="Buscar fones, teclados, smartwatches..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyPress}
          />
          <button onClick={onSearchSubmit} title="Pesquisar">
            🔍
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="qs-nav">
          <button
            className={`qs-nav-link ${currentView === "home" ? "active" : ""}`}
            onClick={() => setCurrentView("home")}
          >
            Início
          </button>
          <button
            className={`qs-nav-link ${currentView === "catalog" ? "active" : ""}`}
            onClick={() => setCurrentView("catalog")}
          >
            Loja / Catálogo
          </button>
        </nav>

        {/* Actions (Auth & Cart) */}
        <div className="qs-header-actions">
          {isAuthenticated ? (
            <div className="qs-user-profile">
              <div className="qs-user-avatar">
                👤
              </div>
              <div className="qs-user-info">
                <span className="qs-user-greeting">Olá,</span>
                <span className="qs-user-name">{user?.name}</span>
              </div>
              <button
                className="qs-btn-logout"
                onClick={logout}
                title="Sair da conta"
              >
                Sair
              </button>
            </div>
          ) : (
            <div className="qs-auth-buttons">
              <button
                className="qs-btn-outline"
                onClick={() => setCurrentView("login")}
              >
                Entrar
              </button>
              <button
                className="qs-btn-primary"
                onClick={() => setCurrentView("register")}
              >
                Cadastre-se
              </button>
            </div>
          )}

          {/* Cart Trigger Button */}
          <button
            className="qs-cart-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label="Carrinho de compras"
          >
            🛒
            {totalItems > 0 && (
              <span className="qs-cart-badge">{totalItems}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;