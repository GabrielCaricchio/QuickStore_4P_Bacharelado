import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Cart } from '../types';
import { cartService } from '../services/cartService';
import { useAuth } from '../context/AuthContext';
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowLeft, 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  CheckCircle 
} from 'lucide-react';

export const CartPage: React.FC = () => {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const { isAuthenticated, refreshCartCount } = useAuth();
  const navigate = useNavigate();

  const loadCart = async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const data = await cartService.getCart();
      setCart(data);
    } catch {
      // Trata erro
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, [isAuthenticated]);

  const handleUpdateQuantity = async (itemId: number, newQuantity: number) => {
    try {
      const updated = await cartService.updateQuantity(itemId, newQuantity);
      setCart(updated);
      refreshCartCount();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Erro ao atualizar quantidade.');
    }
  };

  const handleRemoveItem = async (itemId: number) => {
    try {
      const updated = await cartService.removeItem(itemId);
      setCart(updated);
      refreshCartCount();
    } catch {
      alert('Erro ao remover item.');
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm('Tem certeza que deseja esvaziar o carrinho?')) return;
    try {
      const updated = await cartService.clearCart();
      setCart(updated);
      refreshCartCount();
    } catch {
      alert('Erro ao limpar carrinho.');
    }
  };

  const handleCheckout = async () => {
    try {
      await cartService.clearCart();
      refreshCartCount();
      setCheckoutSuccess(true);
    } catch {
      alert('Erro ao processar pedido.');
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price || 0);
  };

  if (!isAuthenticated) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <ShoppingCart size={48} />
          <h3>Faça login para acessar seu carrinho</h3>
          <p>Seus produtos escolhidos ficam salvos no seu carrinho com total segurança.</p>
          <Link to="/login" className="btn-primary" style={{ marginTop: '1rem' }}>Entrar na Conta</Link>
        </div>
      </div>
    );
  }

  if (checkoutSuccess) {
    return (
      <div className="page-container">
        <div className="checkout-success-card">
          <CheckCircle size={64} color="#10b981" />
          <h2>Pedido Realizado com Sucesso!</h2>
          <p>Obrigado por comprar no <strong>QuickStore</strong>. Enviamos a confirmação detalhada para o seu e-mail.</p>
          <div className="success-actions">
            <button onClick={() => { setCheckoutSuccess(false); navigate('/'); }} className="btn-primary">
              Continuar Comprando
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <button onClick={() => navigate('/')} className="back-link">
          <ArrowLeft size={18} />
          <span>Continuar comprando</span>
        </button>
        <h1>Carrinho de Compras</h1>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Carregando seu carrinho...</p>
        </div>
      ) : !cart || cart.items.length === 0 ? (
        <div className="empty-state">
          <ShoppingCart size={48} />
          <h3>Seu carrinho está vazio</h3>
          <p>Que tal encontrar os melhores produtos com desconto na nossa vitrine?</p>
          <Link to="/" className="btn-primary" style={{ marginTop: '1rem' }}>Ver Produtos</Link>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Lista de Itens */}
          <div className="cart-items-column">
            <div className="cart-items-header">
              <span>Produtos no Carrinho ({cart.totalItems})</span>
              <button onClick={handleClearCart} className="btn-text-danger">
                <Trash2 size={16} />
                <span>Esvaziar carrinho</span>
              </button>
            </div>

            <div className="cart-items-list">
              {cart.items.map(item => (
                <div key={item.id} className="cart-item-row">
                  <img
                    src={item.productImageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'}
                    alt={item.productName}
                    className="cart-item-image"
                  />

                  <div className="cart-item-info">
                    <h4>{item.productName}</h4>
                    <span className="unit-price">Unitário: {formatPrice(item.unitPrice)}</span>
                  </div>

                  <div className="quantity-controls">
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      className="qty-btn"
                      title="Diminuir"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      className="qty-btn"
                      title="Aumentar"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <div className="cart-item-subtotal">
                    <span className="subtotal-label">Subtotal:</span>
                    <span className="subtotal-value">{formatPrice(item.subtotal)}</span>
                  </div>

                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="remove-item-btn"
                    title="Excluir item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Resumo do Pedido */}
          <div className="cart-summary-column">
            <div className="summary-card">
              <h3>Resumo do Pedido</h3>

              <div className="summary-row">
                <span>Quantidade de itens</span>
                <span>{cart.totalItems} un.</span>
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(cart.totalPrice)}</span>
              </div>

              <div className="summary-row shipping-row">
                <span className="shipping-text">
                  <Truck size={16} />
                  <span>Frete</span>
                </span>
                <span className="free-badge">GRÁTIS</span>
              </div>

              <hr className="summary-divider" />

              <div className="summary-total-row">
                <span>Total</span>
                <span className="total-value">{formatPrice(cart.totalPrice)}</span>
              </div>

              <button onClick={handleCheckout} className="btn-primary btn-block btn-lg">
                <CreditCard size={18} />
                <span>Finalizar Compra</span>
              </button>

              <div className="security-badges">
                <div className="badge-item">
                  <ShieldCheck size={16} color="#10b981" />
                  <span>Compra 100% Segura e Garantida</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
