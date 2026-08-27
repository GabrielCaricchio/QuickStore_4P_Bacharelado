import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import type { Product, ProductCategory } from '../types';
import { productService } from '../services/productService';
import { favoriteService } from '../services/favoriteService';
import { cartService } from '../services/cartService';
import { useAuth } from '../context/AuthContext';
import { ProductCard } from '../components/ProductCard';
import { Filter, AlertCircle, ShoppingBag } from 'lucide-react';

const CATEGORIES: { label: string; value: ProductCategory | '' }[] = [
  { label: 'Todos os Departamentos', value: '' },
  { label: 'Smartphones', value: 'SMARTPHONES' },
  { label: 'Informática', value: 'INFORMATICA' },
  { label: 'Eletrônicos', value: 'ELETRONICOS' },
  { label: 'Games', value: 'GAMES' },
  { label: 'Casa e Móveis', value: 'CASA_MOVEIS' },
  { label: 'Moda', value: 'MODA' },
];

export const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<Set<number>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | ''>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const { isAuthenticated, refreshCartCount, refreshFavoritesCount } = useAuth();
  const navigate = useNavigate();

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productService.getProducts(searchQuery, selectedCategory);
      setProducts(data);
    } catch (err: any) {
      setError('Não foi possível carregar os produtos. Verifique se o backend está ativo.');
    } finally {
      setLoading(false);
    }
  };

  const loadFavorites = async () => {
    if (!isAuthenticated) {
      setFavoriteIds(new Set());
      return;
    }
    try {
      const favs = await favoriteService.getFavorites();
      setFavoriteIds(new Set(favs.map(f => f.product.id)));
    } catch {
      // Ignora erro de favoritos
    }
  };

  useEffect(() => {
    loadProducts();
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    loadFavorites();
  }, [isAuthenticated]);

  const handleToggleFavorite = async (productId: number) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      if (favoriteIds.has(productId)) {
        await favoriteService.removeFavorite(productId);
        setFavoriteIds(prev => {
          const next = new Set(prev);
          next.delete(productId);
          return next;
        });
      } else {
        await favoriteService.addFavorite(productId);
        setFavoriteIds(prev => new Set(prev).add(productId));
      }
      refreshFavoritesCount();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Erro ao atualizar favoritos.');
    }
  };

  const handleAddToCart = async (productId: number) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await cartService.addItem(productId, 1);
      await refreshCartCount();
      setMessage('Produto adicionado ao seu carrinho!');
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Erro ao adicionar item ao carrinho.');
    }
  };

  return (
    <div className="page-container">
      {/* Banner Promocional */}
      <section className="hero-banner">
        <div className="hero-content">
          <h1>Ofertas Relâmpago no QuickStore</h1>
          <p>Os melhores produtos com entrega rápida, garantia e as melhores condições de pagamento.</p>
        </div>
      </section>

      {/* Toast Feedback */}
      {message && (
        <div className="toast-success">
          {message}
        </div>
      )}

      {/* Filtro de Categorias */}
      <section className="categories-bar">
        <div className="categories-header">
          <Filter size={18} />
          <span>Filtrar por Departamento:</span>
        </div>
        <div className="category-pills">
          {CATEGORIES.map(cat => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`category-pill ${selectedCategory === cat.value ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grade de Produtos */}
      <section className="catalog-section">
        <div className="catalog-header">
          <h2>
            {searchQuery ? `Resultados para "${searchQuery}"` : 'Todos os Produtos'}
            <span className="results-count">({products.length} encontrados)</span>
          </h2>
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Carregando ofertas...</p>
          </div>
        ) : error ? (
          <div className="error-card">
            <AlertCircle size={32} />
            <p>{error}</p>
            <button onClick={loadProducts} className="btn-primary">Tentar Novamente</button>
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <ShoppingBag size={48} />
            <h3>Nenhum produto encontrado</h3>
            <p>Tente buscar por outro termo ou selecione uma categoria diferente.</p>
          </div>
        ) : (
          <div className="product-grid">
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favoriteIds.has(product.id)}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
