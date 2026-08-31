import React from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="header">
      <div className="header__inner">
        <a
          href="index.html"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            setCurrentView("home");
          }}
        >
          QuickStore
        </a>
        <nav className="nav" aria-label="Navegação principal">
          <a
            href="index.html"
            className={currentView === "home" ? "nav__active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setCurrentView("home");
            }}
          >
            Início
          </a>
          <a
            href="loja.html"
            className={currentView === "catalog" || currentView === "product-detail" ? "nav__active" : ""}
            onClick={(e) => {
              e.preventDefault();
              setCurrentView("catalog");
            }}
          >
            Loja
          </a>
          {isAuthenticated ? (
            <>
              <span className="nav-user-greeting">
                Olá, <strong>{user?.name}</strong>
              </span>
              <a
                href="#logout"
                className="nav-link-logout"
                onClick={(e) => {
                  e.preventDefault();
                  logout();
                }}
              >
                Sair
              </a>
            </>
          ) : (
            <>
              <a
                href="login.html"
                className={currentView === "login" ? "nav__active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView("login");
                }}
              >
                Entrar
              </a>
              <a
                href="cadastro.html"
                className={currentView === "register" ? "nav__active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentView("register");
                }}
              >
                Cadastro
              </a>
            </>
          )}
          <a
            href="#carrinho"
            className="nav-cart-btn"
            onClick={(e) => {
              e.preventDefault();
              setIsCartOpen(true);
            }}
          >
            🛒 Carrinho {totalItems > 0 && `(${totalItems})`}
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;