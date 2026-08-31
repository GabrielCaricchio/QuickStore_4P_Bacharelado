import React, { useState } from "react";
import type { Produto } from "../types/Produto";

interface BotaoCompraProps {
  product: Produto;
  onAddToCart: (product: Produto) => void;
}

function BotaoCompra({ product, onAddToCart }: BotaoCompraProps) {
  const [cep, setCep] = useState("");
  const [freteStatus, setFreteStatus] = useState<string | null>(null);

  const handleCalculaFrete = (e: React.FormEvent) => {
    e.preventDefault();
    if (cep.length >= 8) {
      setFreteStatus("Frete Grátis — Prazo: 3 dias úteis");
    }
  };

  return (
    <aside className="purchase-box">
      <div className="delivery">
        <h3>Entrega</h3>
        <p>Entregar em: Recife - PE</p>
        <p>Frete grátis para todo o nordeste!</p>

        <form onSubmit={handleCalculaFrete} className="frete-form-calc">
          <input
            type="text"
            placeholder="Digite seu CEP"
            value={cep}
            onChange={(e) => setCep(e.target.value.replace(/\D/g, "").slice(0, 8))}
          />
          <button type="submit" className="btn-calc">Calcular</button>
        </form>
        {freteStatus && <p className="frete-resultado">{freteStatus}</p>}
      </div>

      <div className="payment">
        <h3>Pagamento</h3>
        <p>Debito, Pix, Boleto e Cartao de Credito</p>
        <p>até 12x sem juros</p>
      </div>

      <div className="purchase-actions">
        <button
          type="button"
          className="buy-button"
          onClick={() => onAddToCart(product)}
        >
          Comprar
        </button>

        <button
          type="button"
          className="cart-button"
          onClick={() => onAddToCart(product)}
        >
          Adicionar ao carrinho
        </button>
      </div>
    </aside>
  );
}

export default BotaoCompra;