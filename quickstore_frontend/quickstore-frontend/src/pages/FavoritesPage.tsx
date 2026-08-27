import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Favorite } from '../types';
import { favoriteService } from '../services/favoriteService';
import { cartService } from '../services/cartService';
import { useAuth } from '../context/AuthContext';
import { Heart, Trash2, ShoppingCart, ArrowLeft, ShoppingBag } from 'lucide-react';

export const FavoritesPage: React.FC = () => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  const { isAuthenticated, refreshFavoritesCount, refreshCartCount } = useAuth();
  const navigate = useNavigate();

  const loadFavorites = async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const data = await favoriteService.getFavorites();
      setFavorites(data);
    } catch {
      // Trata erro
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, [isAuthenticated]);

  const handleRemoveFavorite = async (productId: number) => {
    try {
      await favoriteService.removeFavorite(productId);
      setFavorites(prev => prev.filter(f => f.product.id !== productId));
      refreshFavoritesCount();
    } catch {
      alert('Erro ao remover dos favoritos.');
    }
  };

  const handleAddToCart = async (productId: number) => {
    try {
      await cartService.addItem(productId, 1);
      await refreshCartCount();
      setMessage('Produto adicionado ao carrinho!');
      setTimeout(() => setMessage(null), 3000);
    } catch {
      alert('Erro ao adicionar produto ao carrinho.');
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  if (!isAuthenticated) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <Heart size={48} />
          <h3>Faça login para ver seus favoritos</h3>
          <p>Você precisa estar conectado à sua conta para salvar e gerenciar produtos favoritados.</p>
          <Link to="/login" className="btn-primary" style={{ marginTop: '1rem' }}>Fazer Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <button onClick={() => navigate('/')} className="back-link">
          <ArrowLeft size={18} />
          <span>Voltar para as compras</span>
        </button>
        <h1>Meus Favoritos <span className="results-count">({favorites.length} itens)</span></h1>
      </div>

      {message && <div className="toast-success">{message}</div>}

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Carregando favoritos...</p>
        </div>
      ) : favorites.length === 0 ? (
        <div className="empty-state">
          <ShoppingBag size={48} />
          <h3>Sua lista de favoritos está vazia</h3>
          <p>Explore nosso catálogo e clique no coração dos produtos que você mais gostar!</p>
          <Link to="/" className="btn-primary" style={{ marginTop: '1rem' }}>Explorar Ofertas</Link>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map(fav => (
            <div key={fav.id} className="favorite-card">
              <img
                src={
                  fav.product.imageUrl?.includes('photo-1580481077195')
                    ? 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80'
                    : fav.product.imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'
                }
                alt={fav.product.name}
                className="favorite-image"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';
                }}
              />
              <div className="favorite-details">
                <span className="category-badge">{fav.product.category.replace('_', ' ')}</span>
                <h3>{fav.product.name}</h3>
                <p className="product-description">{fav.product.description}</p>
                <div className="price-value">{formatPrice(fav.product.price)}</div>

                <div className="favorite-actions">
                  <button
                    onClick={() => handleAddToCart(fav.product.id)}
                    className="btn-primary"
                    title="Adicionar ao carrinho"
                  >
                    <ShoppingCart size={16} />
                    <span>Adicionar ao Carrinho</span>
                  </button>

                  <button
                    onClick={() => handleRemoveFavorite(fav.product.id)}
                    className="btn-delete"
                    title="Remover dos favoritos"
                  >
                    <Trash2 size={16} />
                    <span>Remover</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
