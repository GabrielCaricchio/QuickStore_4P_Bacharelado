import ProductImage from "../components/FotoProduto";
import ProductInfo from "../components/InfoProduto";
import BotaoCompra from "../components/BotaoCompra";
import Comentarios from "../components/Comentarios";
import type { Produto } from "../types/Produto";
import { useCart } from "../context/CartContext";

interface ProductPageProps {
  product: Produto;
  onBack: () => void;
}

function ProductPage({ product, onBack }: ProductPageProps) {
  const { addToCart } = useCart();

  return (
    <div className="product-page-wrapper">
      <div className="topo-detalhe-nav">
        <button className="btn-voltar" onClick={onBack}>
          ← Voltar para Loja
        </button>
      </div>

      <main className="product-page">
        <ProductImage product={product} />
        <ProductInfo product={product} />
        <BotaoCompra product={product} onAddToCart={(p) => addToCart(p, 1)} />
      </main>

      <Comentarios />
    </div>
  );
}

export default ProductPage;