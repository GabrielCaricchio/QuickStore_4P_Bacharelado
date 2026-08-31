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
      setErrorMsg("Por favor, preencha todos os campos.");
      return;
    }

    setIsSubmitting(true);
    try {
      await login({ email, password });
      onSuccess();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message || "E-mail ou senha inválidos.");
      } else {
        setErrorMsg("Erro ao tentar fazer login. Verifique sua conexão com o servidor.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="qs-auth-container">
      <div className="qs-auth-card">
        <div className="qs-auth-header">
          <div className="qs-auth-icon">🔐</div>
          <h2>Bem-vindo de volta!</h2>
          <p>Entre com sua conta QuickStore para continuar suas compras.</p>
        </div>

        {errorMsg && (
          <div className="qs-alert-error" role="alert">
            <span>⚠️</span> {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="qs-auth-form">
          <div className="qs-form-group">
            <label htmlFor="login-email">E-mail</label>
            <input
              id="login-email"
              type="email"
              placeholder="seu.email@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="qs-form-group">
            <label htmlFor="login-password">Senha</label>
            <input
              id="login-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="qs-btn-primary qs-btn-block"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Autenticando..." : "Entrar na Conta"}
          </button>
        </form>

        <div className="qs-auth-footer">
          <span>Não possui uma conta?</span>
          <button className="qs-link-btn" onClick={onNavigateRegister}>
            Cadastre-se gratuitamente
          </button>
        </div>

        <div className="qs-demo-credentials">
          <p>💡 <strong>Conta de demonstração:</strong></p>
          <code>demo@quickstore.com / senha123@</code>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
