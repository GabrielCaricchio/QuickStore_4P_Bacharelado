# ⚡ QuickStore — E-Commerce Fullstack

Plataforma moderna de comércio eletrônico desenvolvida com arquitetura desacoplada, alta performance, containerização completa e persistência em banco de dados relacional.

---

## 🚀 Arquitetura e Tecnologias

### 1. **Back-end**
- **Java 21** & **Spring Boot 4.1.1**
- **Spring Data JPA & Hibernate** para ORM e persistência de dados
- **PostgreSQL 16** como banco de dados relacional
- **Spring Security & JWT (com.auth0)** para autenticação stateless segura
- **CORS Configurado** para comunicação entre domínios/contêineres
- **Database Seeder automático** para inicialização de catálogo e usuário de demonstração
- **Spring Boot Actuator** com healthchecks

### 2. **Front-end**
- **React 19** & **TypeScript**
- **Vite** para build otimizado e fast-refresh
- **Vanilla CSS com Design System moderno** (tokens, glassmorphism, responsividade, micro-animações, Google Fonts *Plus Jakarta Sans*)
- **Context API** para gerenciamento de Autenticação (`AuthContext`) e Carrinho (`CartContext`)
- **Nginx** como web server de produção com proxy reverso e suporte a rotas SPA

### 3. **Infraestrutura & DevOps**
- **Docker Compose** orquestrando 3 contêineres independentes:
  - `quickstore-database` (PostgreSQL 16 com volume persistente e healthcheck)
  - `quickstore-backend` (Spring Boot Java 21)
  - `quickstore-frontend` (React + Nginx)
- Rede dedicada bridge `quickstore-network`

---

## 🛠️ Como Executar o Projeto

### Pré-requisitos
- [Docker](https://www.docker.com/) e [Docker Compose](https://docs.docker.com/compose/) instalados na máquina.

### Passo a Passo

1. **Clonar e acessar o repositório:**
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd quickstore
   ```

2. **Subir toda a infraestrutura com Docker Compose:**
   ```bash
   docker compose up --build -d
   ```

3. **Acessar as aplicações:**
   - **Frontend (Web):** [http://localhost:5173](http://localhost:5173)
   - **Backend API:** [http://localhost:8080](http://localhost:8080)
   - **Healthcheck:** [http://localhost:8080/actuator/health](http://localhost:8080/actuator/health)
   - **Banco de Dados PostgreSQL:** `localhost:5432` (Usuário: `signalis`, Banco: `quickstore`)

4. **Para parar os serviços:**
   ```bash
   docker compose down
   ```

---

## 🔑 Credenciais e Testes

O banco de dados é povoado automaticamente na inicialização com dados de amostra.

### Conta de Demonstração (Seed):
- **E-mail:** `demo@quickstore.com`
- **Senha:** `senha123@`

---

## 📡 Endpoints da API

| Método | Endpoint | Descrição | Autenticação |
|---|---|---|---|
| `GET` | `/products` | Lista todos os produtos (com filtros `search` e `category`) | Pública |
| `GET` | `/products/{id}` | Busca produto específico por ID | Pública |
| `POST` | `/auth/login` | Realiza login e gera token JWT | Pública |
| `POST` | `/auth/register` | Cria uma nova conta de usuário | Pública |
| `GET` | `/user` | Retorna dados do usuário autenticado | Bearer Token |
| `GET` | `/actuator/health` | Status de saúde da aplicação | Pública |

---

## 📂 Estrutura de Diretórios

```
quickstore/
├── backend/quickstore/        # Projeto Spring Boot (Java 21)
│   ├── src/                   # Controllers, Repositories, Entities, Security
│   ├── Dockerfile             # Multi-stage build Maven + Temurin JRE
│   └── pom.xml
├── frontend/quickstore/       # Projeto React + TypeScript (Vite)
│   ├── src/                   # Componentes, Contextos, Páginas, Serviços API
│   ├── nginx.conf             # Configuração do Nginx para SPA e Proxy
│   ├── Dockerfile             # Multi-stage build Node.js + Nginx
│   └── index.html
├── docker-compose.yml         # Orquestrador dos contêineres (db, back, front)
├── .env.example               # Exemplo de variáveis de ambiente
└── README.md
```
