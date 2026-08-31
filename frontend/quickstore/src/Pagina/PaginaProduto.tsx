import React, { useState } from "react";
import type { Produto } from "../types/Produto";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

interface ProductPageProps {
  product: Produto;
  onBack: () => void;
}

interface Review {
  id: number;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export const ProductPage: React.FC<ProductPageProps> = ({ product, onBack }) => {
  const { addToCart } = useCart();
  const { user, isAuthenticated } = useAuth();

  const [quantity, setQuantity] = useState(1);
  const [cep, setCep] = useState("");
  const [freteCalculado, setFreteCalculado] = useState<string | null>(null);
  const [comentarioTexto, setComentarioTexto] = useState("");
  const [notaAvaliacao, setNotaAvaliacao] = useState(5);
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 1,
      author: "Carlos Eduardo",
      rating: 5,
      date: "Há 3 dias",
      comment: "Excelente produto! Som muito limpo, graves presentes e conexão super rápida com o celular.",
    },
    {
      id: 2,
      author: "Mariana Souza",
      rating: 5,
      date: "Há 1 semana",
      comment: "Chegou super rápido aqui em Recife, bem embalado e funcionando perfeitamente. Recomendo muito a QuickStore!",
    },
  ]);
  const [comentarioEnviado, setComentarioEnviado] = useState(false);

  const handleCalcularFrete = (e: React.FormEvent) => {
    e.preventDefault();
    if (cep.length >= 8) {
      setFreteCalculado("Frete GRÁTIS — Entrega estimada em até 3 dias úteis.");
    }
  };

  const handleEnviarComentario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comentarioTexto.trim()) return;

    const novoReview: Review = {
      id: Date.now(),
      author: user?.name || "Cliente Verificado",
      rating: notaAvaliacao,
      date: "Agora mesmo",
      comment: comentarioTexto.trim(),
    };

    setReviews([novoReview, ...reviews]);
    setComentarioTexto("");
    setComentarioEnviado(true);
    setTimeout(() => setComentarioEnviado(false), 4000);
  };

  return (
    <div className="qs-product-detail-wrapper">
      {/* Breadcrumb & Navigation */}
      <div className="qs-breadcrumb">
        <button className="qs-back-btn" onClick={onBack}>
          ← Voltar para Loja
        </button>
        <span className="qs-breadcrumb-sep">/</span>
        <span className="qs-breadcrumb-cat">{product.categoria || "Eletrônicos"}</span>
        <span className="qs-breadcrumb-sep">/</span>
        <span className="qs-breadcrumb-current">{product.nome}</span>
      </div>

      {/* Main Product Layout */}
      <div className="qs-product-detail-grid">
        {/* Left: Product Image */}
        <div className="qs-detail-image-box">
          <img src={product.imagem} alt={product.nome} className="qs-detail-img" />
          <div className="qs-image-badges">
            <span className="qs-badge-original">100% Original</span>
            <span className="qs-badge-garantia">Garantia 1 Ano</span>
          </div>
        </div>

        {/* Center: Info & Details */}
        <div className="qs-detail-info">
          <div className="qs-detail-rating-row">
            <span className="qs-stars">{"★".repeat(Math.round(product.rating || 5))}</span>
            <span className="qs-rating-score">{product.rating || 4.8}</span>
            <span className="qs-reviews-link">({reviews.length} avaliações)</span>
          </div>

          <h1 className="qs-detail-title">{product.nome}</h1>

          <div className="qs-detail-price-box">
            <div className="qs-detail-price">
              R$ {product.preco.toFixed(2)}
            </div>
            <p className="qs-detail-installments">
              em até <strong>12x de R$ {(product.preco / 12).toFixed(2)}</strong> sem juros no cartão ou com <strong>5% de desconto no Pix</strong>
            </p>
          </div>

          <div className="qs-detail-desc">
            <h3>Descrição do Produto</h3>
            <p>{product.descricao}</p>
          </div>

          <div className="qs-specs-box">
            <h3>Especificações Rápidas</h3>
            <ul>
              <li><strong>Categoria:</strong> {product.categoria || "Geral"}</li>
              <li><strong>Disponibilidade:</strong> Em estoque (Envio imediato)</li>
              <li><strong>Garantia:</strong> 12 meses direto do fabricante</li>
            </ul>
          </div>
        </div>

        {/* Right: Buy Box & Freight */}
        <div className="qs-detail-buy-box">
          <div className="qs-stock-status">
            <span className="qs-stock-dot"></span> Em estoque disponível
          </div>

          <div className="qs-qty-selector">
            <label htmlFor="qty-select">Quantidade:</label>
            <div className="qs-qty-controls">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Diminuir"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Aumentar"
              >
                +
              </button>
            </div>
          </div>

          <div className="qs-buy-actions">
            <button
              className="qs-btn-primary qs-btn-block qs-btn-buy-now"
              onClick={() => addToCart(product, quantity)}
            >
              Comprar Agora ⚡
            </button>
            <button
              className="qs-btn-secondary qs-btn-block qs-btn-add-cart"
              onClick={() => addToCart(product, quantity)}
            >
              Adicionar ao Carrinho 🛒
            </button>
          </div>

          {/* Freight calculator */}
          <div className="qs-freight-calculator">
            <label htmlFor="cep-input">Calcular Frete e Prazo:</label>
            <form onSubmit={handleCalcularFrete} className="qs-freight-form">
              <input
                id="cep-input"
                type="text"
                placeholder="00000-000"
                value={cep}
                onChange={(e) => setCep(e.target.value.replace(/\D/g, "").slice(0, 8))}
              />
              <button type="submit" className="qs-btn-outline">
                Calcular
              </button>
            </form>
            {freteCalculado && (
              <div className="qs-freight-result">
                <span>🚚</span> {freteCalculado}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reviews & Comments Section */}
      <section className="qs-reviews-section">
        <div className="qs-reviews-header">
          <h2>Avaliações de Clientes ⭐</h2>
          <p>Veja o que quem já comprou este produto tem a dizer.</p>
        </div>

        {/* Add Review Form */}
        <div className="qs-add-review-card">
          <h3>Deixe sua avaliação sobre este produto</h3>
          <p>Sua opinião é fundamental para nossa equipe e ajuda outros compradores.</p>

          {comentarioEnviado && (
            <div className="qs-alert-success">
              ✅ Avaliação enviada com sucesso! Obrigado pelo feedback.
            </div>
          )}

          <form onSubmit={handleEnviarComentario} className="qs-review-form">
            <div className="qs-rating-picker">
              <label>Sua nota:</label>
              <div className="qs-stars-picker">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    className={`qs-star-pick ${star <= notaAvaliacao ? "active" : ""}`}
                    onClick={() => setNotaAvaliacao(star)}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="qs-form-group">
              <textarea
                placeholder={
                  isAuthenticated
                    ? `Olá ${user?.name}, escreva aqui sua experiência com o produto...`
                    : "Escreva sua experiência detalhada com este produto..."
                }
                value={comentarioTexto}
                onChange={(e) => setComentarioTexto(e.target.value)}
                required
                rows={3}
              />
            </div>

            <button type="submit" className="qs-btn-primary">
              Publicar Avaliação 💬
            </button>
          </form>
        </div>

        {/* Review List */}
        <div className="qs-reviews-list">
          {reviews.map((rev) => (
            <div key={rev.id} className="qs-review-item">
              <div className="qs-review-meta">
                <div className="qs-reviewer-avatar">
                  {rev.author.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4>{rev.author}</h4>
                  <span className="qs-review-date">{rev.date}</span>
                </div>
                <div className="qs-review-stars">
                  {"★".repeat(rev.rating)}
                </div>
              </div>
              <p className="qs-review-text">{rev.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductPage;