import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ShoppingBag, 
  Heart, 
  ShoppingCart, 
  User as UserIcon, 
  LogOut, 
  Search, 
  Store 
} from 'lucide-react';

interface NavbarProps {
  onSearch?: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearch }) => {
  const { user, isAuthenticated, logout, cartCount, favoritesCount } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm);
    }
    navigate(`/?search=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <header className="navbar-container">
      <div className="navbar-content">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <Store className="logo-icon" size={28} />
          <span className="logo-text">Quick<span>Store</span></span>
        </Link>

        {/* Barra de Busca */}
        <form onSubmit={handleSearchSubmit} className="navbar-search">
          <input
            type="text"
            placeholder="Buscar produtos, marcas e muito mais..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn" title="Buscar">
            <Search size={18} />
          </button>
        </form>

        {/* Ações e Navegação */}
        <nav className="navbar-actions">
          <Link to="/" className="nav-link">
            <ShoppingBag size={20} />
            <span>Produtos</span>
          </Link>

          <Link to="/favoritos" className="nav-link icon-badge-link" title="Favoritos">
            <Heart size={20} />
            <span>Favoritos</span>
            {favoritesCount > 0 && <span className="badge">{favoritesCount}</span>}
          </Link>

          <Link to="/carrinho" className="nav-link icon-badge-link" title="Carrinho de Compras">
            <ShoppingCart size={20} />
            <span>Carrinho</span>
            {cartCount > 0 && <span className="badge badge-accent">{cartCount}</span>}
          </Link>

          {isAuthenticated && user ? (
            <div className="user-menu">
              <div className="user-info">
                <UserIcon size={18} />
                <span className="user-name">{user.name.split(' ')[0]}</span>
              </div>
              <button onClick={logout} className="logout-btn" title="Sair da conta">
                <LogOut size={16} />
                <span>Sair</span>
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn-secondary">Entrar</Link>
              <Link to="/cadastro" className="btn-primary">Criar conta</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};
