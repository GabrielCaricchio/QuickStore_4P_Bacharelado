import React, { useEffect, useState } from "react";
import type { Produto } from "../types/Produto";
import { api } from "../services/api";
import { useCart } from "../context/CartContext";

interface CatalogPageProps {
  initialCategory?: string;
  initialSearch?: string;
  onSelectProduct: (product: Produto) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  initialCategory = "Todos",
  initialSearch = "",
  onSelectProduct,
}) => {
  const [products, setProducts] = useState<Produto[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const [sortBy, setSortBy] = useState("default");
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();

  const categories = ["Todos", "Eletrônicos", "Wearables", "Periféricos", "Áudio"];

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setSearch(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    let isMounted = true;
    const fetchCatalog = async () => {
      setIsLoading(true);
      try {
        const data = await api.getProducts(search, selectedCategory);
        if (isMounted) {
          setProducts(data);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchCatalog();
    return () => {
      isMounted = false;
    };
  }, [search, selectedCategory]);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === "price-asc") return a.preco - b.preco;
    if (sortBy === "price-desc") return b.preco - a.preco;
    if (sortBy === "name") return a.nome.localeCompare(b.nome);
    return 0;
  });

  return (
    <div className="qs-catalog-page">
      <div className="qs-catalog-header">
        <div>
          <h1>Catálogo de Produtos 🛍️</h1>
          <p>Confira nossa seleção completa com garantia de procedência e entrega rápida.</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="qs-catalog-toolbar">
        <div className="qs-category-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`qs-pill-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="qs-toolbar-controls">
          <div className="qs-filter-search">
            <input
              type="text"
              placeholder="Filtrar por nome..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="qs-clear-search" onClick={() => setSearch("")}>
                ✕
              </button>
            )}
          </div>

          <div className="qs-sort-wrapper">
            <label htmlFor="sort-select">Ordenar por:</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Relevância</option>
              <option value="price-asc">Menor Preço</option>
              <option value="price-desc">Maior Preço</option>
              <option value="name">Nome (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {isLoading ? (
        <div className="qs-loading-grid">
          <div className="qs-spinner"></div>
          <p>Carregando catálogo do banco de dados...</p>
        </div>
      ) : sortedProducts.length === 0 ? (
        <div className="qs-no-results">
          <div className="qs-no-results-icon">🔎</div>
          <h3>Nenhum produto encontrado</h3>
          <p>Tente buscar por outro termo ou selecione uma categoria diferente.</p>
          <button
            className="qs-btn-primary"
            onClick={() => {
              setSearch("");
              setSelectedCategory("Todos");
            }}
          >
            Limpar Filtros
          </button>
        </div>
      ) : (
        <div className="qs-products-grid">
          {sortedProducts.map((prod) => (
            <div key={prod.id} className="qs-product-card">
              <div
                className="qs-product-img-box"
                onClick={() => onSelectProduct(prod)}
              >
                <img src={prod.imagem} alt={prod.nome} />
                {prod.categoria && (
                  <span className="qs-card-category">{prod.categoria}</span>
                )}
              </div>
              <div className="qs-product-content">
                <div className="qs-product-rating">
                  <span>⭐ {prod.rating || 4.8}</span>
                  <span className="qs-reviews-count">({prod.reviewsCount || 45})</span>
                </div>
                <h3
                  className="qs-product-title"
                  onClick={() => onSelectProduct(prod)}
                >
                  {prod.nome}
                </h3>
                <p className="qs-product-desc-snippet">{prod.descricao}</p>
                <div className="qs-product-bottom">
                  <div className="qs-price-tag">
                    <span className="qs-currency">R$</span>
                    <span className="qs-amount">{prod.preco.toFixed(2)}</span>
                  </div>
                  <div className="qs-card-actions">
                    <button
                      className="qs-btn-icon"
                      onClick={() => addToCart(prod)}
                      title="Adicionar ao Carrinho"
                    >
                      🛒 +
                    </button>
                    <button
                      className="qs-btn-primary qs-btn-sm"
                      onClick={() => onSelectProduct(prod)}
                    >
                      Ver Detalhes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CatalogPage;
