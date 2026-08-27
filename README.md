# 🛍️ QuickStore — E-Commerce Marketplace (Spring Boot + React + Docker)

> Projeto desenvolvido como trabalho de Bacharelado em Sistemas de Informação (SI4). Uma plataforma de e-commerce completa no modelo do Mercado Livre, construída com arquitetura MVC em camadas, boas práticas de código limpo e 100% conteinerizada com Docker Compose.

---

## 🚀 Como Iniciar em 1 Comando

```bash
docker compose up --build -d
```

- 🛍️ **Frontend (React + TS):** [http://localhost:5173](http://localhost:5173)
- ⚙️ **Backend API (Spring Boot):** [http://localhost:8080/api](http://localhost:8080/api)
- 📖 **Swagger OpenAPI UI:** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- 🔑 **Usuários de Teste (Seeds):**
  - **Cliente:** `cliente@quickstore.com` | Senha: `123456`
  - **Administrador:** `admin@quickstore.com` | Senha: `admin123`

---

## 📚 Documentações do Projeto

Para entender tudo sobre o funcionamento, arquitetura e código:

1. 📘 [**MANUAL_DO_SISTEMA.md**](./MANUAL_DO_SISTEMA.md) — Manual completo: Arquitetura, componentes e conectores (C&C), sincronismo/assincronismo, segurança, vantagens das tecnologias e roadmap.
2. 🚀 [**GUIA_BACKEND.md**](./quickstore_backend/GUIA_BACKEND.md) — Guia didático do Spring Boot, anotações, injeção de dependências e comparativo com Python/Flask.
3. ⚛️ [**GUIA_FRONTEND.md**](./quickstore_frontend/GUIA_FRONTEND.md) — Guia do React, TypeScript, Hooks (`useState`, `useEffect`, `useContext`) e consumo de APIs com Axios.
4. 🐳 [**GUIA_DOCKER.md**](./GUIA_DOCKER.md) — Guia de comandos Docker Compose, gerenciamento de containers e variáveis de ambiente no `.env`.

---

## 🧱 Arquitetura dos Containers

```text
┌─────────────────────────┐      ┌─────────────────────────┐      ┌─────────────────────────┐
│   quickstore-frontend   │      │   quickstore-backend    │      │   quickstore-postgres   │
│   (React + TS + Nginx)  │ ───► │  (Spring Boot 3 / Java) │ ───► │   (PostgreSQL 16 DB)    │
│      Porta: 5173        │ REST │       Porta: 8080       │ JDBC │       Porta: 5432       │
└─────────────────────────┘      └─────────────────────────┘      └─────────────────────────┘
```
