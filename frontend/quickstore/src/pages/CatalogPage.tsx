import React, { useEffect, useState } from "react";
import type { Produto } from "../types/Produto";
import { api } from "../services/api";

interface CatalogPageProps {
  initialSearch?: string;
  onSelectProduct: (product: Produto) => void;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  initialSearch = "",
  onSelectProduct,
}) => {
  const [products, setProducts] = useState<Produto[]>([]);
  const [search, setSearch] = useState(initialSearch);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setSearch(initialSearch);
  }, [initialSearch]);

  useEffect(() => {
    let isMounted = true;
    const fetchCatalog = async () => {
      setIsLoading(true);
      try {
        const data = await api.getProducts(search);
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
  }, [search]);

  return (
    <main className="corpo-loja">
      <section className="secao-produtos">
        <h2>Produtos Disponíveis</h2>

        {/* Campo de busca da loja */}
        <div className="search-form-loja">
          <input
            type="search"
            placeholder="Filtrar produtos disponíveis..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {isLoading ? (
          <p style={{ color: "#64748b", margin: "20px 0" }}>Carregando produtos...</p>
        ) : products.length === 0 ? (
          <p style={{ color: "#64748b", margin: "20px 0" }}>Nenhum produto encontrado para sua busca.</p>
        ) : (
          <div className="grade-cards-loja">
            {products.map((prod) => (
              <article key={prod.id} className="card-fone">
                <div
                  className="link-produto"
                  onClick={() => onSelectProduct(prod)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="container-imagem">
                    <img src={prod.imagem} alt={prod.nome} className="img-fone" />
                  </div>
                  <div className="info-fone">
                    <h3>{prod.nome}</h3>
                    <p className="preco-fone">R$ {prod.preco.toFixed(2)}</p>
                    <span className="btn-ver-detalhes">Ver Detalhes</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default CatalogPage;
