import React, { useState } from 'react';
import type { Product } from '../types';
import { Heart, ShoppingCart, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  isFavorite?: boolean;
  onToggleFavorite?: (productId: number) => void;
  onAddToCart?: (productId: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isFavorite = false,
  onToggleFavorite,
  onAddToCart,
}) => {
  const [addedAnimation, setAddedAnimation] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product.id);
      setAddedAnimation(true);
      setTimeout(() => setAddedAnimation(false), 1500);
    }
  };

  const getProductImage = (url?: string) => {
    if (!url) return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';
    if (url.includes('photo-1580481077195')) {
      return 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80';
    }
    return url;
  };

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img
          src={getProductImage(product.imageUrl)}
          alt={product.name}
          className="product-image"
          loading="lazy"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80';
          }}
        />
        {onToggleFavorite && (
          <button
            onClick={() => onToggleFavorite(product.id)}
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            title={isFavorite ? 'Remover dos favoritos' : 'Favoritar produto'}
          >
            <Heart size={18} fill={isFavorite ? '#ef4444' : 'none'} color={isFavorite ? '#ef4444' : '#64748b'} />
          </button>
        )}
        <span className="category-badge">{product.category.replace('_', ' ')}</span>
      </div>

      <div className="product-info">
        <h3 className="product-name" title={product.name}>{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="product-footer">
          <div className="price-tag">
            <span className="price-label">Preço</span>
            <span className="price-value">{formatPrice(product.price)}</span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stockQuantity <= 0}
            className={`add-cart-btn ${addedAnimation ? 'added' : ''}`}
          >
            {addedAnimation ? (
              <>
                <Check size={16} />
                <span>Adicionado!</span>
              </>
            ) : (
              <>
                <ShoppingCart size={16} />
                <span>{product.stockQuantity > 0 ? 'Adicionar' : 'Esgotado'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
