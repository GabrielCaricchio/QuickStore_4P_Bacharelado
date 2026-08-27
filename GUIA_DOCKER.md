# 🐳 Guia de Execução e Orquestração Docker - QuickStore

O **QuickStore** foi configurado para rodar **100% conteinerizado** através do **Docker Compose**. Com um único comando, 3 containers isolados sobem conectados em rede interna.

---

## 📦 Os 3 Containers do Ecossistema

| Container | Tecnologia | Porta Host | Função |
| :--- | :--- | :--- | :--- |
| **`quickstore-postgres`** | PostgreSQL 16 Alpine | `5432` | Banco de dados relacional com volume persistente (`postgres_data`). |
| **`quickstore-backend`** | Spring Boot 3 + Java 21 (Temurin) | `8080` | API REST MVC (Regras de negócio, catálogo, auth, carrinho). |
| **`quickstore-frontend`** | React + TypeScript + Nginx | `5173` | Aplicação web SPA servida de forma leve e performática. |

---

## 🔒 Variáveis de Ambiente (`.env`)

Todas as credenciais e portas estão centralizadas no arquivo `.env` na raiz do projeto:

```env
POSTGRES_DB=quickstore_db
POSTGRES_USER=quickstore_user
POSTGRES_PASSWORD=quickstore_pass
POSTGRES_PORT=5432
DB_HOST=postgres

BACKEND_PORT=8080
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

FRONTEND_PORT=5173
VITE_API_URL=http://localhost:8080/api
```

> 💡 **Nota de Boas Práticas**: Para alterar portas, senhas ou URLs, basta editar o `.env`. Não há valores *hardcoded* espalhados no código-fonte!

---

## 🚀 Comandos Rápidos de Execução

### 1. Iniciar Todo o Sistema (Build e Execução em Background)
Na raiz do projeto (`QuickStore_4P_Bacharelado`):
```bash
docker compose up --build -d
```

### 2. Verificar Status dos Containers
```bash
docker compose ps
```
Todos os 3 containers devem exibir o status `Up` ou `healthy`.

### 3. Visualizar Logs em Tempo Real
- **Ver logs de todos os containers:**
  ```bash
  docker compose logs -f
  ```
- **Ver logs apenas do backend Spring Boot:**
  ```bash
  docker compose logs -f backend
  ```
- **Ver logs do banco PostgreSQL:**
  ```bash
  docker compose logs -f postgres
  ```

### 4. Parar Todos os Serviços
```bash
docker compose down
```

### 5. Resetar Banco de Dados (Apagar Volumes Antigos e Recriar)
Se desejar reiniciar o banco do zero:
```bash
docker compose down -v
docker compose up --build -d
```

---

## 🌐 URLs de Acesso

- 🛍️ **Aplicação Web (Frontend):** [http://localhost:5173](http://localhost:5173)
- ⚙️ **API REST (Backend):** [http://localhost:8080/api](http://localhost:8080/api)
- 📖 **Documentação Interativa (Swagger UI):** [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)
- 🔑 **Usuários de Teste (Seeds):**
  - **Cliente:** `cliente@quickstore.com` | Senha: `123456`
  - **Administrador:** `admin@quickstore.com` | Senha: `admin123`
