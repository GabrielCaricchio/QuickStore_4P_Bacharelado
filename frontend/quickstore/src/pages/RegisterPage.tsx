import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

interface RegisterPageProps {
  onSuccess: () => void;
  onNavigateLogin: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({
  onSuccess,
  onNavigateLogin,
}) => {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cpf, setCpf] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatPhone = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  };

  const formatCpf = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !password) {
      setErrorMsg("Preencha todos os campos obrigatórios.");
      return;
    }

    if (password.length < 6) {
      setErrorMsg("A senha deve conter no mínimo 6 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("As senhas informadas não coincidem.");
      return;
    }

    if (!termsAccepted) {
      setErrorMsg("Você precisa aceitar os Termos e Políticas.");
      return;
    }

    setIsSubmitting(true);
    try {
      await register({ name, email, password });
      onSuccess();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message || "Erro ao criar conta. E-mail já utilizado.");
      } else {
        setErrorMsg("Erro de conexão com o servidor.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="qs-auth-container">
      <div className="qs-auth-card qs-auth-card-wide">
        <div className="qs-auth-header">
          <div className="qs-auth-icon">🚀</div>
          <h2>Crie sua conta na QuickStore</h2>
          <p>Cadastre-se para acompanhar seus pedidos e aproveitar promoções exclusivas.</p>
        </div>

        {errorMsg && (
          <div className="qs-alert-error" role="alert">
            <span>⚠️</span> {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="qs-auth-form">
          <div className="qs-form-group">
            <label htmlFor="reg-name">Nome Completo *</label>
            <input
              id="reg-name"
              type="text"
              placeholder="Ex: João da Silva"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="qs-form-group">
            <label htmlFor="reg-email">E-mail *</label>
            <input
              id="reg-email"
              type="email"
              placeholder="Ex: joao@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="qs-form-row">
            <div className="qs-form-group">
              <label htmlFor="reg-phone">Telefone</label>
              <input
                id="reg-phone"
                type="text"
                placeholder="(81) 98888-7777"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
              />
            </div>

            <div className="qs-form-group">
              <label htmlFor="reg-cpf">CPF</label>
              <input
                id="reg-cpf"
                type="text"
                placeholder="000.000.000-00"
                value={cpf}
                onChange={(e) => setCpf(formatCpf(e.target.value))}
              />
            </div>
          </div>

          <div className="qs-form-row">
            <div className="qs-form-group">
              <label htmlFor="reg-pass">Senha *</label>
              <input
                id="reg-pass"
                type="password"
                placeholder="Mínimo 6 dígitos"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="qs-form-group">
              <label htmlFor="reg-confirm">Confirmar Senha *</label>
              <input
                id="reg-confirm"
                type="password"
                placeholder="Repita a senha"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="qs-checkbox-group">
            <label className="qs-checkbox">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
              />
              <span>Concordo com os Termos de Uso e Política de Privacidade da QuickStore</span>
            </label>
          </div>

          <button
            type="submit"
            className="qs-btn-primary qs-btn-block"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Criando Conta..." : "Concluir Cadastro"}
          </button>
        </form>

        <div className="qs-auth-footer">
          <span>Já possui cadastro?</span>
          <button className="qs-link-btn" onClick={onNavigateLogin}>
            Fazer login
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
