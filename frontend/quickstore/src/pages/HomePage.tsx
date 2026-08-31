import React from "react";
import { useAuth } from "../context/AuthContext";

interface HomePageProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onNavigateCatalog: () => void;
  onNavigateRegister: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  searchQuery,
  setSearchQuery,
  onNavigateCatalog,
  onNavigateRegister,
}) => {
  const { isAuthenticated } = useAuth();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigateCatalog();
  };

  return (
    <main className="main main--home">
      <section className="hero" aria-labelledby="hero-titulo">
        <h1 id="hero-titulo">Bem-vindo à QuickStore</h1>
        <p>Encontre produtos diversos com praticidade e segurança.</p>
      </section>

      <form
        className="search-form"
        onSubmit={handleSearchSubmit}
        role="search"
        aria-label="Buscar produtos"
      >
        <label className="visually-hidden" htmlFor="busca">
          Pesquisar no site
        </label>
        <input
          type="search"
          id="busca"
          name="q"
          placeholder="O que você procura?"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="btn btn--primary">
          Buscar
        </button>
      </form>

      <div className="home-action-buttons">
        <button
          type="button"
          className="btn btn--primary"
          onClick={onNavigateCatalog}
        >
          Ver Produtos da Loja
        </button>
        {!isAuthenticated && (
          <button
            type="button"
            className="btn btn--secondary"
            onClick={onNavigateRegister}
          >
            Criar conta
          </button>
        )}
      </div>
    </main>
  );
};

export default HomePage;
