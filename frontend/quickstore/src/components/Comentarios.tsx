import React, { useState } from "react";

function Comentarios() {
  const [comentario, setComentario] = useState("");
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comentario.trim()) {
      setEnviado(true);
      setComentario("");
      setTimeout(() => setEnviado(false), 3000);
    }
  };

  return (
    <section className="comment-card">
      <h2>Deixe sua avaliação, ela é muito importante para a nossa equipe e pro vendedor.</h2>

      {enviado && (
        <div style={{ color: "#16a34a", fontWeight: "bold", marginBottom: "10px" }}>
          Avaliação enviada com sucesso!
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <label htmlFor="comment">
          Escreva o seu comentário:
        </label>

        <textarea
          id="comment"
          placeholder="Escreva aqui o que você achou do produto."
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          required
        />

        <button type="submit" className="comment-button">
          Enviar comentário
        </button>
      </form>
    </section>
  );
}

export default Comentarios;