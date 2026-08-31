import React, { useEffect, useState } from "react";
import type { Produto } from "../types/Produto";
import { api } from "../services/api";
import { useCart } from "../context/CartContext";

interface HomePageProps {
  onNavigateCatalog: (category?: string) => void;
  onSelectProduct: (product: Produto) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateCatalog,
  onSelectProduct,
}) => {
  const [featuredProducts, setFeaturedProducts] = useState<Produto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.getProducts();
        setFeaturedProducts(data.slice(0, 4));
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = [
    { name: "Eletrônicos", icon: "🎧", count: "12+ produtos" },
    { name: "Wearables", icon: "⌚", count: "8+ produtos" },
    { name: "Periféricos", icon: "⌨️", count: "15+ produtos" },
    { name: "Áudio", icon: "🔊", count: "10+ produtos" },
  ];

  return (
    <div className="qs-home">
      {/* Hero Section */}
      <section className="qs-hero">
        <div className="qs-hero-content">
          <div className="qs-badge-pill">🔥 Super Ofertas de Inauguração</div>
          <h1 className="qs-hero-title">
            Tecnologia de ponta com a <span className="qs-gradient-text">velocidade</span> que você merece.
          </h1>
          <p className="qs-hero-subtitle">
            Encontre os melhores gadgets, periféricos gamers e eletrônicos premium com entrega expressa para todo o Brasil.
          </p>
          <div className="qs-hero-actions">
            <button
              className="qs-btn-primary qs-btn-lg"
              onClick={() => onNavigateCatalog()}
            >
              Explorar Catálogo 🚀
            </button>
            <button
              className="qs-btn-secondary qs-btn-lg"
              onClick={() => onNavigateCatalog("Eletrônicos")}
            >
              Ver Destaques ⭐
            </button>
          </div>

          <div className="qs-hero-stats">
            <div className="qs-stat-item">
              <span className="qs-stat-number">+10.000</span>
              <span className="qs-stat-label">Clientes Satisfeitos</span>
            </div>
            <div className="qs-stat-divider"></div>
            <div className="qs-stat-item">
              <span className="qs-stat-number">24h</span>
              <span className="qs-stat-label">Envio Expresso</span>
            </div>
            <div className="qs-stat-divider"></div>
            <div className="qs-stat-item">
              <span className="qs-stat-number">100%</span>
              <span className="qs-stat-label">Segurança no Checkout</span>
            </div>
          </div>
        </div>

        <div className="qs-hero-visual">
          <div className="qs-hero-card-glow"></div>
          <div className="qs-hero-card">
            <div className="qs-hero-img-wrapper">
              <img src="/fone.jpg" alt="Fone Bluetooth QuickStore" className="qs-hero-img" />
              <div className="qs-floating-tag">
                <span>⭐ 4.8</span> 120+ avaliações
              </div>
            </div>
            <div className="qs-hero-card-details">
              <h3>Fone Bluetooth Pro Wireless</h3>
              <p className="qs-hero-card-price">
                <span className="qs-old-price">R$ 149,90</span> R$ 89,90
              </p>
              <button
                className="qs-btn-primary qs-btn-sm"
                onClick={() => {
                  const product = featuredProducts[0] || {
                    id: 1,
                    nome: "Fone Bluetooth Pro Wireless",
                    preco: 89.90,
                    descricao: "Fone Bluetooth sem fio de alta qualidade.",
                    imagem: "/fone.jpg",
                  };
                  onSelectProduct(product);
                }}
              >
                Conferir Detalhes
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="qs-section">
        <div className="qs-section-header">
          <h2>Navegue por Categorias</h2>
          <p>Selecione o segmento que procura e veja as opções disponíveis</p>
        </div>
        <div className="qs-categories-grid">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="qs-category-card"
              onClick={() => onNavigateCatalog(cat.name)}
              role="button"
              tabIndex={0}
            >
              <div className="qs-cat-icon">{cat.icon}</div>
              <div className="qs-cat-text">
                <h3>{cat.name}</h3>
                <span>{cat.count}</span>
              </div>
              <div className="qs-cat-arrow">→</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="qs-section qs-featured-section">
        <div className="qs-section-header-flex">
          <div>
            <h2>Produtos em Alta</h2>
            <p>Os mais vendidos e recomendados pelos nossos clientes</p>
          </div>
          <button className="qs-btn-outline" onClick={() => onNavigateCatalog()}>
            Ver Todos →
          </button>
        </div>

        {isLoading ? (
          <div className="qs-loading-grid">
            <div className="qs-spinner"></div>
            <p>Carregando produtos...</p>
          </div>
        ) : (
          <div className="qs-products-grid">
            {featuredProducts.map((prod) => (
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
                    <span className="qs-reviews-count">({prod.reviewsCount || 40})</span>
                  </div>
                  <h3
                    className="qs-product-title"
                    onClick={() => onSelectProduct(prod)}
                  >
                    {prod.nome}
                  </h3>
                  <p className="qs-product-desc-snippet">
                    {prod.descricao}
                  </p>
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
      </section>

      {/* Trust & Features Banner */}
      <section className="qs-features-banner">
        <div className="qs-feature-box">
          <div className="qs-feat-icon">🚚</div>
          <h4>Frete Grátis</h4>
          <p>Para todas as regiões em compras selecionadas</p>
        </div>
        <div className="qs-feature-box">
          <div className="qs-feat-icon">🔒</div>
          <h4>Compra 100% Segura</h4>
          <p>Criptografia de ponta a ponta com JWT e SSL</p>
        </div>
        <div className="qs-feature-box">
          <div className="qs-feat-icon">💳</div>
          <h4>Parcelamento em 12x</h4>
          <p>Pix, Boleto e Cartão com aprovação imediata</p>
        </div>
        <div className="qs-feature-box">
          <div className="qs-feat-icon">💬</div>
          <h4>Suporte Dedicado</h4>
          <p>Atendimento online para tirar dúvidas 24/7</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
