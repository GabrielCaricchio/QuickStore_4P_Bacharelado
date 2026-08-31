import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export const CartDrawer: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCheckoutSuccess(true);
    setTimeout(() => {
      clearCart();
      setCheckoutSuccess(false);
      setIsCartOpen(false);
    }, 2500);
  };

  return (
    <div className="qs-modal-overlay" onClick={() => setIsCartOpen(false)}>
      <div className="qs-cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="qs-cart-header">
          <h2>Seu Carrinho 🛒</h2>
          <button className="qs-close-btn" onClick={() => setIsCartOpen(false)}>
            ✕
          </button>
        </div>

        {checkoutSuccess ? (
          <div className="qs-checkout-success">
            <div className="qs-success-icon">🎉</div>
            <h3>Pedido realizado com sucesso!</h3>
            <p>Obrigado por comprar na QuickStore! Enviamos o comprovante para seu e-mail.</p>
          </div>
        ) : cart.length === 0 ? (
          <div className="qs-cart-empty">
            <div className="qs-empty-icon">🛍️</div>
            <h3>Seu carrinho está vazio</h3>
            <p>Explore nosso catálogo e aproveite as melhores ofertas com frete grátis.</p>
            <button
              className="qs-btn-primary"
              onClick={() => setIsCartOpen(false)}
            >
              Ver Produtos
            </button>
          </div>
        ) : (
          <>
            <div className="qs-cart-items">
              {cart.map((item) => (
                <div key={item.produto.id} className="qs-cart-item">
                  <img
                    src={item.produto.imagem}
                    alt={item.produto.nome}
                    className="qs-cart-item-img"
                  />
                  <div className="qs-cart-item-info">
                    <h4>{item.produto.nome}</h4>
                    <span className="qs-cart-item-price">
                      R$ {item.produto.preco.toFixed(2)}
                    </span>
                    <div className="qs-qty-controls">
                      <button
                        onClick={() => updateQuantity(item.produto.id, item.quantidade - 1)}
                        aria-label="Diminuir quantidade"
                      >
                        -
                      </button>
                      <span>{item.quantidade}</span>
                      <button
                        onClick={() => updateQuantity(item.produto.id, item.quantidade + 1)}
                        aria-label="Aumentar quantidade"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="qs-cart-item-remove"
                    onClick={() => removeFromCart(item.produto.id)}
                    title="Remover item"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            <div className="qs-cart-footer">
              <div className="qs-cart-summary">
                <div className="qs-summary-row">
                  <span>Subtotal</span>
                  <span>R$ {totalPrice.toFixed(2)}</span>
                </div>
                <div className="qs-summary-row qs-frete">
                  <span>Frete</span>
                  <span className="qs-free-tag">GRÁTIS</span>
                </div>
                <div className="qs-summary-row qs-total">
                  <span>Total</span>
                  <span>R$ {totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="qs-cart-actions">
                <button className="qs-btn-primary qs-btn-block" onClick={handleCheckout}>
                  Finalizar Compra 🚀
                </button>
                <button className="qs-btn-text" onClick={clearCart}>
                  Esvaziar Carrinho
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
