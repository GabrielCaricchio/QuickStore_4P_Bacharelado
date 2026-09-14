# ⚡ QuickStore — E-Commerce Fullstack

<div align="center">
  <h1>Trabalho de Back-End</h1>
  <h4>Professor: Cloves Rocha</h4>

   <table>
    <tr>
      <td align="center">
        <a href="https://github.com/profclovesrocha">
          <img src="https://avatars.githubusercontent.com/u/263961227?v=4" width="100px;" alt="Cloves Rocha"/><br />
          <sub><b>Cloves Rocha</b></sub>
        </a>
      </td>
    </tr>
  </table>

<br><br>

<h4>Turma: SI 4°P manhã | Back-End Frameworks - GSER2049800</h4>
<h4>Sistema: QuickStore (Ecommerce)</h4>
<h4>Equipe:</h4>
<center>
  <table width="100%" align="center">
    <tr>
      <td align="center" valign="top" colspan="3" width="25%">
        <a href="https://github.com/rebecc11">
          <img src="https://avatars.githubusercontent.com/u/229762916?v=4" width="100px;" alt="Alexandre" style="border-radius: 10px;"/><br />
          <sub><b>Alexandre Costa<br>Mafra II</b></sub><br />
          <sub>Matrícula: 01784385</sub>
        </a>
        </td>
     <td align="center" valign="top" colspan="3" width="25%">
        <a href="https://github.com/moraesarthur933-dev">
          <img src="https://avatars.githubusercontent.com/u/242525379?v=4" width="100px;" alt="Arthur" style="border-radius: 10px;"/><br />
          <sub><b>Arthur Moraes<br>de Souza</b></sub><br />
          <sub>Matrícula:01866154</sub>
        </a>
      </td>
      <td align="center" valign="top" colspan="3" width="25%">
        <a href="https://github.com/GabrielCaricchio">
          <img src="https://avatars.githubusercontent.com/u/235008081?v=4" width="100px;" alt="Gabriel Arruda" style="border-radius: 10px;"/><br />
          <sub><b>Gabriel Arruda<br>Caricchio</b></sub><br />
          <sub>Matrícula: 01824947</sub>
        </a>
      </td>
      <td align="center" valign="top" colspan="3" width="25%">
        <a href="https://github.com/jonapro23">
          <img src="https://avatars.githubusercontent.com/u/212283394?v=4" width="100px;" alt="Jonathan" style="border-radius: 10px;"/><br />
          <sub><b>Jonathan Freitas<br>de Campos</b></sub><br />
          <sub>Matrícula: 018011266</sub>
        </a>
      </td>
    </tr>
    <tr>
<td align="center" valign="top" colspan="4" width="33.3%">
        <a href="https://github.com/kauavcorreia">
          <img src="https://avatars.githubusercontent.com/u/228385688?v=4" width="100px;" alt="Kauã" style="border-radius: 10px;"/><br />
          <sub><b>Kauã Vinicius<br>Correia</b></sub><br />
          <sub>Matrícula: 01814902</sub>
        </a>
      </td>
      <td align="center" valign="top" colspan="4" width="33.3%">
        <a href="https://github.com/marcosmatheus1828-dotcom">
          <img src="https://avatars.githubusercontent.com/u/228708069?v=4" width="100px;" alt="Marcos" style="border-radius: 10px;"/><br />
          <sub><b>Marcos Matheus<br>Gomes Nerys</b></sub><br />
          <sub>Matrícula: 01779978</sub>
        </a>
      </td>
      <td align="center" valign="top" colspan="4" width="33.3%">
        <a href="https://github.com/joaomarcosrodriguesdemelo38-coder">
          <img src="https://avatars.githubusercontent.com/u/237766111?v=4" width="100px;" alt="João" style="border-radius: 10px;"/><br />
          <sub><b>João Marcos<br>Rodrigues de Melo</b></sub><br />
          <sub>Matrícula: 01786534 </sub>
        </a>
      </td>
    </tr>
  </table>
</div>

<br>

Plataforma moderna de comércio eletrônico desenvolvida com arquitetura desacoplada, alta performance, containerização completa e persistência em banco de dados relacional.


📌 Funcionalidades

O projeto será desenvolvido com foco em uma experiência completa de compra online, incluindo:

🛍️ Catálogo de produtos diversos
🔎 Visualização e pesquisa de produtos
🛒 Carrinho de compras
👤 Cadastro e autenticação de usuários
📦 Gerenciamento de pedidos
💳 Estrutura para integração com pagamentos
📱 Interface responsiva para diferentes dispositivos

🎯 Objetivo do projeto

O objetivo é desenvolver uma plataforma e-commerce moderna, organizada e escalável, aplicando boas práticas de desenvolvimento Front-end e Back-end, além de proporcionar uma experiência de compra prática e agradável aos usuários.

---

## 🚀 Arquitetura e Tecnologias

### 1. **Back-end**
- **Java 21** & **Spring Boot 4.1.1**
- **Spring Data JPA & Hibernate** para ORM e persistência de dados
- **PostgreSQL 16** como banco de dados relacional
- **Spring Security & JWT (com.auth0)** para autenticação stateless segura
- **Swagger / OpenAPI 3 (Springdoc OpenAPI)** para documentação interativa e testes de API
- **CORS Configurado** para comunicação entre domínios/contêineres
- **Database Seeder automático** para inicialização de catálogo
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
   git clone https://github.com/GabrielCaricchio/QuickStore_4P_Bacharelado.git
   cd quickstore
   ```

2. **Subir toda a infraestrutura com Docker Compose:**
   ```bash
   docker compose up --build -d
   ```

3. **Acessar as aplicações:**
   - **Frontend (Web):** [http://localhost:5173](http://localhost:5173)
   - **Backend API:** [http://localhost:8080](http://localhost:8080)
   - **Swagger UI (Documentação Interativa):** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
   - **OpenAPI JSON Spec:** [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs)
   - **Healthcheck Actuator:** [http://localhost:8080/actuator/health](http://localhost:8080/actuator/health)
   - **Banco de Dados PostgreSQL:** `localhost:5432` (Usuário: `signalis`, Banco: `quickstore`)

4. **Para parar os serviços:**
   ```bash
   docker compose down
   ```

---

## 📖 Documentação Interativa com Swagger (OpenAPI 3)

A API do QuickStore conta com documentação interativa completa gerada via **Springdoc OpenAPI 3 (Swagger)**. Através dela, é possível visualizar os esquemas de dados de requisição e resposta (DTOs e entidades), parâmetros suportados e testar as rotas diretamente pelo navegador.

### Como acessar a documentação:

- **Swagger UI (Interface Web Interativa):**
  👉 [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html) (ou [http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html))
- **Especificação OpenAPI (JSON):**
  👉 [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs)

### Como testar endpoints protegidos no Swagger UI:

Alguns endpoints exigem autenticação via **Bearer Token JWT** (como `GET /user` e `POST /products`). Siga os passos abaixo para autenticar na própria interface do Swagger:

1. Acesse o [Swagger UI](http://localhost:8080/swagger-ui.html).
2. Na seção **Autenticação**, execute o endpoint `POST /auth/login` (ou `POST /auth/register`) informando suas credenciais.
3. Copie o valor do campo `token` retornado no corpo da resposta JSON.
4. No topo da página do Swagger UI, clique no botão **Authorize 🔓**.
5. No modal exibido, cole o token no campo **Value** do esquema `bearerAuth` e clique em **Authorize**, depois em **Close**.
6. Pronto! Agora todas as chamadas para rotas autenticadas (`GET /user`, `POST /products`) enviarão automaticamente o cabeçalho `Authorization: Bearer <seu-token>`.

---

## 📡 Endpoints da API

| Método | Endpoint | Descrição | Autenticação |
|---|---|---|---|
| `GET` | `/products` | Lista todos os produtos (com filtros opcionais `search` e `category`) | Pública |
| `GET` | `/products/{id}` | Busca produto específico por ID | Pública |
| `POST` | `/products` | Cadastra um novo produto no catálogo | Bearer Token (JWT) |
| `POST` | `/auth/login` | Realiza login e gera token JWT | Pública |
| `POST` | `/auth/register` | Cria uma nova conta de usuário e gera token JWT | Pública |
| `GET` | `/user` | Retorna dados do perfil do usuário autenticado | Bearer Token (JWT) |
| `GET` | `/actuator/health` | Status de saúde da aplicação (Healthcheck) | Pública |
| `GET` | `/swagger-ui.html` | Interface gráfica interativa do Swagger | Pública |
| `GET` | `/v3/api-docs` | Especificação OpenAPI 3 em formato JSON | Pública |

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

## Licensa

O projeto está sob o uso da [licensa Apache 2.0](./License)
