import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

interface LoginPageProps {
  onSuccess: () => void;
  onNavigateRegister: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onSuccess,
  onNavigateRegister,
}) => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !password) {
      setErrorMsg("Preencha todos os campos.");
      return;
    }

    setIsSubmitting(true);
    try {
      await login({ email, password });
      onSuccess();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message || "E-mail ou senha incorretos.");
      } else {
        setErrorMsg("Erro de conexão com o servidor.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="main">
      <section className="auth-card" aria-labelledby="login-titulo">
        <div className="auth-card__header">
          <h1 id="login-titulo">Entrar</h1>
          <p className="auth-card__subtitle">
            Acesse sua conta para acompanhar pedidos e finalizar compras.
          </p>
        </div>

        {errorMsg && (
          <div className="form-error-alert" role="alert">
            {errorMsg}
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">E-mail</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="seu@email.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Sua senha"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
            {isSubmitting ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="auth-card__footer">
          Não tem conta?{" "}
          <a
            href="cadastro.html"
            onClick={(e) => {
              e.preventDefault();
              onNavigateRegister();
            }}
          >
            Cadastre-se
          </a>
        </p>
      </section>
    </main>
  );
};

export default LoginPage;
