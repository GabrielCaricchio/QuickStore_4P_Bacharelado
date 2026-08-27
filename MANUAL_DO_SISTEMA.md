# 📘 QuickStore — Manual Completo de Arquitetura, Instalação e Operação

Bem-vindo ao manual oficial do **QuickStore**, um e-commerce marketplace (no modelo do *Mercado Livre*) desenvolvido com **Spring Boot 3 (Java 21)**, **React + TypeScript (Vite)** e **PostgreSQL 16**, 100% orquestrado via **Docker Compose**.

Este documento detalha desde a instalação prática até os fundamentos teóricos e arquiteturais do sistema (componentes, conectores, sincronismo, segurança e roadmap).

---

## 📑 Sumário
1. [Instalação, Configuração e Execução](#1-instalação-configuração-e-execução)
2. [O que Cada Parte Faz e Como Elas Interagem](#2-o-que-cada-parte-faz-e-como-elas-interagem)
3. [Conexões e Comunicação entre as Partes](#3-conexões-e-comunicação-entre-as-partes)
4. [Processos Síncronos vs. Assíncronos](#4-processos-síncronos-vs-assíncronos)
5. [Vantagens das Escolhas Tecnológicas](#5-vantagens-das-escolhas-tecnológicas)
6. [Componentes e Conectores do Sistema (C&C)](#6-componentes-e-conectores-do-sistema-cc)
7. [Camadas da Arquitetura (MVC & Clean Architecture)](#7-camadas-da-arquitetura-mvc--clean-architecture)
8. [Como a Segurança é Garantida Atualmente](#8-como-a-segurança-é-garantida-atualmente)
9. [Como Melhorar a Segurança no Futuro](#9-como-melhorar-a-segurança-no-futuro)
10. [Próximas Implementações Prioritárias (Roadmap)](#10-próximas-implementações-prioritárias-roadmap)

---

## 🚀 1. Instalação, Configuração e Execução

### Pré-requisitos
Para executar o sistema completo, você só precisa de:
- **Docker** (versão 20+ ou Docker Desktop)
- **Docker Compose** (integrado ao Docker moderno)
- *(Opcional)* Java 21 e Node 22 caso queira rodar partes fora do Docker.

---

### Passo a Passo de Execução

#### 1. Configurar as Variáveis de Ambiente
Na raiz do projeto (`QuickStore_4P_Bacharelado`), o arquivo `.env` já vem pré-configurado. Se desejar alterá-lo ou criar uma cópia a partir do modelo:
```bash
cp .env.example .env
```
> O arquivo `.env` centraliza portas, senhas do banco, segredo JWT e URLs de CORS. Não há credenciais *hardcoded* no código.

#### 2. Subir Todo o Sistema com Docker Compose
Na raiz do projeto, execute o comando de compilação e inicialização:
```bash
docker compose up --build -d
```
Esse comando realiza as seguintes ações automaticamente:
1. Sobe o container do banco **PostgreSQL 16** e aguarda o teste de saúde (*healthcheck*).
2. Compila o backend Java no container com Maven, gera o `.jar` otimizado e inicia a API Spring Boot.
3. Compila o frontend React com Vite e inicializa o servidor web **Nginx** servindo a aplicação.

#### 3. Verificar o Status dos Containers
```bash
docker compose ps
```
Você verá os 3 serviços com status `Up` ou `healthy`:
- `quickstore-postgres` (porta `5432`)
- `quickstore-backend` (porta `8080`)
- `quickstore-frontend` (porta `5173`)

#### 4. Acessar o Sistema
- 🛍️ **Aplicação Web (Frontend):** [http://localhost:5173](http://localhost:5173)
- ⚙️ **API REST (Backend):** [http://localhost:8080/api](http://localhost:8080/api)
- 📖 **Documentação Swagger (OpenAPI):** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- 🔑 **Usuários de Teste Pré-carregados (Seeds):**
  - **Cliente:** `cliente@quickstore.com` | Senha: `123456`
  - **Administrador:** `admin@quickstore.com` | Senha: `admin123`

#### 5. Parar o Sistema
```bash
docker compose down
```

---

## 🧩 2. O que Cada Parte Faz e Como Elas Interagem

```mermaid
graph TD
    subgraph "Navegador do Usuário"
        Browser["👤 Cliente / Browser"]
    end

    subgraph "Container Frontend (quickstore-frontend :5173)"
        Nginx["Nginx Alpine Server"]
        SPA["React 19 + TypeScript (SPA)"]
        Nginx --> SPA
    end

    subgraph "Container Backend (quickstore-backend :8080)"
        SecFilter["Spring Security / CORS Filter"]
        Controllers["Controllers REST (/api)"]
        Services["Camada de Serviços (Regras de Negócio)"]
        Repositories["Spring Data JPA (Repositories)"]
        
        SecFilter --> Controllers
        Controllers --> Services
        Services --> Repositories
    end

    subgraph "Container Banco de Dados (quickstore-postgres :5432)"
        Postgres[("PostgreSQL 16 (quickstore_db)")]
        Repositories -->|JDBC / HikariPool| Postgres
    end

    Browser -->|HTTP GET :5173| Nginx
    SPA -->|JSON REST :8080/api| SecFilter
```

### 1. Frontend (`quickstore-frontend`)
- **Papel:** Interface visual do usuário (SPA - Single Page Application).
- **Funções:** Renderiza a vitrine de produtos, filtros por categoria, busca textual, carrinho de compras com cálculo instantâneo de subtotais, lista de favoritos, formulários de login e cadastro.
- **Como interage:** Envia requisições HTTP (GET, POST, PUT, DELETE) com corpos em formato JSON via cliente **Axios** para o backend.

### 2. Backend (`quickstore-backend`)
- **Papel:** Cérebro e núcleo de negócio do sistema (API RESTful).
- **Funções:** Valida dados de entrada (Bean Validation), autentica usuários e emite tokens JWT, calcula estoques e preços de itens no carrinho, gerencia favoritos e expõe a documentação Swagger.
- **Como interage:** Recebe o JSON do frontend, processa as regras de negócio e usa o ORM Hibernate/JPA para persistir ou consultar dados no PostgreSQL.

### 3. Banco de Dados (`quickstore-postgres`)
- **Papel:** Camada de persistência relacional ACID.
- **Funções:** Armazena com integridade referencial as tabelas `users`, `products`, `favorites`, `carts` e `cart_items`.
- **Como interage:** Responde às consultas SQL geradas pelo Hibernate via driver JDBC.

---

## 🔌 3. Conexões e Comunicação entre as Partes

| Conexão | Protocolo / Meio | Host / Endereço | Descrição |
| :--- | :--- | :--- | :--- |
| **Browser $\rightarrow$ Frontend** | HTTP / 1.1 | `http://localhost:5173` | O Nginx entrega os arquivos estáticos compilados do React (HTML, CSS, JS) para o navegador do cliente. |
| **Frontend $\rightarrow$ Backend** | HTTP REST (JSON) | `http://localhost:8080/api` | O Axios dispara chamadas REST assíncronas. Os headers incluem `Authorization: Bearer <JWT>` e `Content-Type: application/json`. |
| **Backend $\rightarrow$ PostgreSQL** | TCP / JDBC (PostgreSQL Wire Protocol) | `jdbc:postgresql://postgres:5432/quickstore_db` | O Spring Boot conecta ao container do banco usando o nome de serviço `postgres` através do DNS interno da rede Docker `quickstore-network`. Utiliza o pool de conexões de alta performance **HikariCP**. |

---

## ⏱️ 4. Processos Síncronos vs. Assíncronos

### 🔵 Processos Síncronos (Bloqueantes / Request-Response)
No modelo síncrono, o emissor aguarda a resposta imediata antes de prosseguir:
1. **Autenticação (Login / Cadastro):** O usuário envia credenciais e a thread aguarda a verificação do hash BCrypt e a geração do token JWT para retornar o status 200 OK.
2. **Consulta e Filtro de Catálogo (`GET /api/products`):** O frontend aguarda a consulta ao PostgreSQL para renderizar os cards de produtos.
3. **Operações de Carrinho e Favoritos (`POST /api/cart/items`, `POST /api/favorites/{id}`):** O backend valida a existência e estoque do produto de forma síncrona na mesma transação `@Transactional` para evitar concorrência de estoque.

### 🟢 Processos Assíncronos (Não-bloqueantes / Reativos)
1. **Ciclo de Requisições no Frontend (JavaScript / Axios):** As chamadas de rede no React usam `async/await` e `Promises`. O navegador **não trava** a interface enquanto espera a resposta da API (exibindo estados visuais de carregamento (*spinners*)).
2. **Renderização Reativa do React:** Quando o estado global (`AuthContext`, `cartCount`) muda, o Virtual DOM atualiza a tela de forma assíncrona e eficiente.
3. **Healthcheck do Docker:** O Docker monitora a saúde do banco (`pg_isready`) em segundo plano a cada 5 segundos de forma assíncrona.
4. *(Preparado para o Futuro)* **Envio de E-mails (`JavaMailSender`):** Notificações de confirmação de pedido e recuperação de senha devem rodar com anotação `@Async` do Spring, liberando a resposta da API imediatamente enquanto o e-mail é despachado em background.

---

## 🏆 5. Vantagens das Escolhas Tecnológicas

| Tecnologia | Por que foi escolhida? (Vantagens) |
| :--- | :--- |
| **Java 21 + Spring Boot 3** | Padrão corporativo global. Traz **Java Records** (DTOs limpos e imutáveis), Virtual Threads, injeção de dependências robusta, ecossistema maduro de segurança (`Spring Security`) e persistência (`Spring Data JPA`). |
| **React 19 + TypeScript + Vite** | **Vite** compila o projeto em milissegundos. **TypeScript** elimina erros de tipagem em tempo de desenvolvimento. **React** oferece reatividade e componentização declarativa. |
| **PostgreSQL 16** | Banco relacional líder de mercado, com total suporte a integridade referencial, transações ACID, campos JSONB e altíssimo desempenho sob concorrência. |
| **Docker & Docker Compose** | Garante o princípio de **"funciona na minha máquina e em qualquer servidor"**. Isola dependências de SO, unifica portas e permite subir todo o ecossistema com um único comando. |
| **Nginx Alpine** | Imagem levíssima (~10MB) de altíssimo rendimento para servir arquivos estáticos e gerenciar roteamento SPA (*fallback* para `index.html`). |
| **Lombok** | Reduz código boilerplate repetitivo (getters, setters, builders, construtores) no Java, aumentando a legibilidade. |

---

## 🏛️ 6. Componentes e Conectores do Sistema (C&C)

Na engenharia de software (modelo *Component & Connector*):

```mermaid
graph LR
    subgraph Componentes de Apresentação
        C_UI["Componentes React (Navbar, ProductCard, Pages)"]
        C_Ctx["Contexto Global (AuthContext)"]
    end

    subgraph Conector 1
        Conn_HTTP["Conector HTTP/REST (Axios + JSON)"]
    end

    subgraph Componentes de Aplicação
        C_Ctrl["REST Controllers"]
        C_Serv["Services (Regras de Negócio)"]
    end

    subgraph Conector 2
        Conn_JPA["Conector ORM (Hibernate / JPA)"]
    end

    subgraph Conector 3
        Conn_JDBC["Conector JDBC (HikariCP Driver)"]
    end

    subgraph Componente de Dados
        C_DB[("PostgreSQL Server")]
    end

    C_UI --> C_Ctx
    C_UI --> Conn_HTTP
    Conn_HTTP --> C_Ctrl
    C_Ctrl --> C_Serv
    C_Serv --> Conn_JPA
    Conn_JPA --> Conn_JDBC
    Conn_JDBC --> C_DB
```

### Componentes:
- **UI Components:** `Navbar`, `ProductCard`, `HomePage`, `CartPage`, `FavoritesPage`, `LoginPage`, `RegisterPage`.
- **State Store:** `AuthContext` (armazena usuário, token e sincroniza contadores com `localStorage`).
- **Controladores de Borda:** `AuthController`, `ProductController`, `FavoriteController`, `CartController`.
- **Lógica de Domínio:** `AuthService`, `ProductService`, `FavoriteService`, `CartService`.
- **Acesso a Dados:** `UserRepository`, `ProductRepository`, `FavoriteRepository`, `CartRepository`, `CartItemRepository`.

### Conectores:
- **Axios HTTP Client:** Conecta o navegador aos endpoints REST via protocolo HTTP/1.1 com interceptors de cabeçalho.
- **Spring DispatcherServlet:** Conector interno do Spring que roteia a URI para o método correto do Controller.
- **HikariCP Connection Pool:** Mantém conexões TCP ativas e reutilizáveis com o banco de dados.

---

## 🏢 7. Camadas da Arquitetura (MVC Adaptada)

```text
┌─────────────────────────────────────────────────────────────┐
│ 1. CAMADA DE APRESENTAÇÃO (Frontend SPA - React / Vite)     │
│    - Páginas (Home, Login, Cadastro, Favoritos, Carrinho)   │
│    - Componentes Reutilizáveis (Navbar, ProductCard)        │
└──────────────────────────────┬──────────────────────────────┘
                               │ REST / JSON
┌──────────────────────────────▼──────────────────────────────┐
│ 2. CAMADA DE CONTROLE (Backend - Controllers REST)          │
│    - Recepção HTTP, Desserialização, Bean Validation        │
│    - GlobalExceptionHandler (@RestControllerAdvice)         │
└──────────────────────────────┬──────────────────────────────┘
                               │ Injeção via Construtor
┌──────────────────────────────▼──────────────────────────────┐
│ 3. CAMADA DE SERVIÇOS & CASOS DE USO (Backend - Services)   │
│    - Regras de negócio, cálculos de estoque e subtotais     │
│    - Criptografia BCrypt e geração de Tokens JWT            │
└──────────────────────────────┬──────────────────────────────┘
                               │ Interfaces Spring Data
┌──────────────────────────────▼──────────────────────────────┐
│ 4. CAMADA DE DOMÍNIO & PERSISTÊNCIA (Entities & Repos)      │
│    - Entidades JPA (@Entity) e Enums                        │
│    - Repositórios JPA (SQL / Hibernate)                     │
└──────────────────────────────┬──────────────────────────────┘
                               │ Driver JDBC
┌──────────────────────────────▼──────────────────────────────┐
│ 5. CAMADA DE DADOS (PostgreSQL Database)                    │
│    - Tabelas: users, products, favorites, carts, cart_items │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔒 8. Como a Segurança é Garantida Atualmente

1. **Hash Criptográfico de Senhas (BCrypt):**
   - Nenhuma senha é salva em texto puro. O `BCryptPasswordEncoder` aplica um salt aleatório e função de derivação de chave com fator de custo 10.
2. **Tokens JWT com Assinatura HMAC-SHA256:**
   - O login gera um token assinado digitalmente com a chave secreta `JWT_SECRET`.
   - O payload do token contém ID, e-mail e perfil do usuário (`Role`), com expiração de 24 horas (`JWT_EXPIRATION_MS`).
3. **CORS Dinâmico e Restrito:**
   - O backend só aceita requisições vindas explicitamente das origens declaradas na variável de ambiente `CORS_ALLOWED_ORIGINS` (ex: `http://localhost:5173`).
4. **Proteção contra Injeção de Dados (Bean Validation & JPA):**
   - O Spring Data JPA utiliza **Prepared Statements** parametrizados por padrão, neutralizando tentativas de SQL Injection.
   - O `Jakarta Bean Validation` (`@NotBlank`, `@Email`, `@Min`, `@Size`) bloqueia payloads maliciosos ou incompletos antes de chegarem à regra de negócio.
5. **Containers Seguros (Non-Root User):**
   - O `Dockerfile` do backend cria um usuário de sistema `spring:spring` e executa o processo sem privilégios de `root`.
6. **Isolamento de Segredos:**
   - Senhas de banco e chaves de assinatura residem no `.env`, fora do repositório Git.

---

## 🛡️ 9. Como Melhorar a Segurança no Futuro

Para transformar o projeto em um ambiente de produção de nível bancário/corporativo:

1. **Implementar HTTPS / TLS com Certificados:**
   - Configurar terminação TLS no Nginx com certificados Let's Encrypt para criptografar todo o tráfego em trânsito.
2. **Armazenamento de Tokens em Cookies `HttpOnly` e `SameSite=Strict`:**
   - Em vez de guardar o JWT no `localStorage` (suscetível a ataques XSS), salvar o token em cookies `HttpOnly`, inacessíveis por scripts JavaScript do navegador.
3. **Refresh Tokens com Rotação:**
   - Utilizar Access Token de curta duração (ex: 15 minutos) e Refresh Token rotativo armazenado no banco para revogação imediata em caso de roubo de sessão.
4. **Rate Limiting & Prevenção contra Brute Force (Resilience4j / Bucket4j):**
   - Limitar tentativas consecutivas de login por IP (ex: máx. 5 tentativas por minuto) para barrar ataques de força bruta.
5. **Controle Granular com `@PreAuthorize` (Spring Method Security):**
   - Adicionar anotações como `@PreAuthorize("hasRole('ADMIN')")` em endpoints de gestão administrativa de produtos e pedidos.

---

## 🗺️ 10. Próximas Implementações Prioritárias (Roadmap)

Sugestão de evolução ordenada por valor de negócio para um e-commerce marketplace:

```mermaid
graph TD
    Step1["1. Busca Avançada com Elasticsearch (Autocomplete & Filtros)"] --> Step2["2. Integração de Pagamentos com OpenFeign (PIX & Cartão)"]
    Step2 --> Step3["3. Painel Administrativo do Vendedor (Cadastro de Produtos)"]
    Step3 --> Step4["4. Notificações por E-mail Assíncronas (Confirmação de Pedido)"]
    Step4 --> Step5["5. Sistema de Perguntas & Avaliações com Estrelas"]
```

1. **Busca Avançada com Elasticsearch (`spring-boot-starter-data-elasticsearch`):**
   - Integrar o container do Elasticsearch para permitir buscas com tolerância a erros de digitação (*fuzzy search*), sugestões instantâneas (*autocomplete*) e filtros facetados (faixa de preço, marca, avaliação).
2. **Integração de Pagamento via OpenFeign + Resilience4j:**
   - Criar cliente Feign para simular ou integrar com gateways de pagamento (Mercado Pago / Stripe), com suporte a fallback e circuit breaker.
3. **Painel do Vendedor / Dashboard Administrativo:**
   - Telas no frontend para que usuários com perfil `ROLE_ADMIN` possam cadastrar novos produtos, editar estoque, preços e fotos.
4. **Envio de E-mails Transacionais Assíncronos (`JavaMailSender`):**
   - Disparar e-mails formatados em HTML com resumo do pedido e código de rastreio logo após o checkout.
5. **Avaliações e Perguntas ao Vendedor:**
   - Seção de "Perguntas ao Vendedor" e notas/comentários com fotos nos detalhes de cada produto.
