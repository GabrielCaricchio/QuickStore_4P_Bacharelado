# 🚀 Guia Didático do Backend - QuickStore (Spring Boot MVC)

Bem-vindo ao guia do backend do **QuickStore**! Este documento foi elaborado especialmente para quem já possui experiência com **Python/Flask** e está ingressando no universo do **Java e Spring Boot**.

---

## 🏛️ 1. Arquitetura MVC & Estrutura de Pastas

No Spring Boot, o padrão **MVC (Model-View-Controller)** adaptado para APIs REST organiza o código em camadas com **responsabilidade única**:

```text
com.si4.quickstore
│
├── config/                      # Configurações do ecossistema Spring
│   ├── SecurityConfig.java      # Configuração de CORS, senhas e segurança
│   ├── JwtService.java          # Geração e validação de tokens JWT
│   ├── OpenApiConfig.java       # Documentação automática Swagger (OpenAPI)
│   └── DataInitializer.java     # Carga inicial de dados (Seed) para testes
│
├── controller/                  # [C - Controller] Endpoints REST da aplicação
│   ├── AuthController.java      # /api/auth (login, cadastro, perfil)
│   ├── ProductController.java   # /api/products (catálogo, busca, categorias)
│   ├── FavoriteController.java  # /api/favorites (favoritos por usuário)
│   └── CartController.java      # /api/cart (carrinho de compras e quantidades)
│
├── dto/                         # Data Transfer Objects (Contratos da API)
│   ├── request/                 # Dados recebidos do Frontend (com validação)
│   └── response/                # Dados retornados para o Frontend
│
├── service/                     # Regras de Negócio (Use Cases)
│   ├── AuthService.java         # Lógica de registro, hash de senha e login
│   ├── ProductService.java      # Lógica de filtros e consulta de produtos
│   ├── FavoriteService.java     # Lógica de adicionar/remover favoritos
│   └── CartService.java         # Lógica de subtotais, estoque e carrinho
│
├── domain/                      # [M - Model] Domínio e Tabelas do Banco
│   ├── entity/                  # Classes mapeadas pelo JPA/Hibernate
│   └── enums/                   # Enums (Role, ProductCategory)
│
├── repository/                  # Acesso ao Banco de Dados (Spring Data JPA)
│   ├── UserRepository.java
│   ├── ProductRepository.java
│   ├── FavoriteRepository.java
│   ├── CartRepository.java
│   └── CartItemRepository.java
│
└── exception/                   # Tratamento Centralizado de Erros
    ├── ResourceNotFoundException.java
    ├── BusinessException.java
    └── GlobalExceptionHandler.java
```

---

## 🔄 2. Paralelo Direto: Python (Flask) vs Java (Spring Boot)

| Conceito | Como você fazia no Python / Flask | Como é feito no Spring Boot |
| :--- | :--- | :--- |
| **Definir Rota** | `@app.route('/api/products', methods=['GET'])` | `@GetMapping("/api/products")` |
| **Pegar Parâmetro da URL** | `/products/<int:id>` $\rightarrow$ `def get_prod(id):` | `@PathVariable Long id` |
| **Pegar Query String** | `request.args.get('search')` | `@RequestParam(required = false) String search` |
| **Pegar JSON do Body** | `data = request.get_json()` | `@RequestBody @Valid ProductRequest request` |
| **Validação de Dados** | Pydantic / Marshmallow schemas | `Jakarta Bean Validation` (`@NotBlank`, `@Email`, etc.) |
| **Banco / ORM** | SQLAlchemy (`db.Model`, `db.session.query`) | Spring Data JPA (`@Entity`, `JpaRepository<T, ID>`) |
| **Injeção de Dependência** | Funções manuais ou `flask_injector` | Injeção via construtor com Lombok (`@RequiredArgsConstructor`) |
| **Tratamento de Erro** | `@app.errorhandler(404)` | `@RestControllerAdvice` + `@ExceptionHandler` |

---

## 🏷️ 3. Dicionário das Principais Anotações do Spring

### Camada Web / Controller
- `@RestController`: Informa ao Spring que esta classe responde a requisições HTTP e serializa os retornos automaticamente em JSON.
- `@RequestMapping("/api/...")`: Define o prefixo das URLs daquele controller.
- `@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`: Mapeiam os verbos HTTP correspondentes.
- `@Valid`: Aciona a validação automática dos campos do DTO antes de executar o método.

### Camada de Serviço & Injeção de Dependências
- `@Service`: Registra a classe como um componente de serviço no container do Spring (gerencia seu ciclo de vida).
- `@RequiredArgsConstructor` (Lombok): Cria automaticamente um construtor com todos os atributos `final`. É a **boa prática padrão da indústria** para injeção de dependência no Spring (substitui o antigo `@Autowired`).
- `@Transactional`: Garante que todos os comandos de banco dentro do método sejam executados em uma transação atômica (se algo falhar, faz rollback automático).

### Camada de Persistência / Entidades
- `@Entity`: Marca a classe Java como uma tabela gerenciada pelo Hibernate/JPA.
- `@Table(name = "nome_tabela")`: Define o nome da tabela no PostgreSQL.
- `@Id` e `@GeneratedValue`: Define a chave primária e estratégia de auto-incremento.
- `@ManyToOne`, `@OneToMany`, `@OneToOne`: Mapeiam relacionamentos entre tabelas no banco de dados.

---

## ⚡ 4. O Ciclo de Vida de uma Requisição no Spring Boot

Quando o Frontend chama `POST /api/cart/items`:

```mermaid
sequenceDiagram
    participant Front as Frontend (React)
    participant Sec as Security / CORS Filter
    participant Ctrl as CartController
    participant Srv as CartService
    participant Repo as CartRepository
    participant DB as PostgreSQL

    Front->>Sec: POST /api/cart/items (com Bearer Token / X-User-Id)
    Sec->>Ctrl: Valida CORS e encaminha requisição
    Ctrl->>Ctrl: Valida DTO (@Valid CartItemRequest)
    Ctrl->>Srv: cartService.addItemToCart(userId, productId, qty)
    Srv->>Repo: Busca produto e valida estoque
    Repo->>DB: SELECT * FROM products WHERE id = ?
    DB-->>Repo: Retorna dados
    Srv->>Repo: Salva item no carrinho
    Repo->>DB: INSERT INTO cart_items ...
    DB-->>Repo: Sucesso
    Srv-->>Ctrl: Retorna CartResponse (DTO)
    Ctrl-->>Front: HTTP 200 OK com ApiResponse JSON
```

---

## 🛠️ 5. Como Testar os Endpoints

### Opção A: Swagger UI (Documentação Interativa)
Abra no navegador enquanto o backend estiver rodando:
👉 **`http://localhost:8080/swagger-ui.html`**

Lá você pode testar cada endpoint diretamente pela interface gráfica, ver schemas de entrada e saída e códigos de resposta.

### Opção B: Exemplos com `curl`

**1. Login:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"cliente@quickstore.com","password":"123456"}'
```

**2. Listar Produtos:**
```bash
curl http://localhost:8080/api/products
```

**3. Buscar Produtos por Termo:**
```bash
curl "http://localhost:8080/api/products?search=Galaxy"
```
