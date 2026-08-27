# ⚛️ Guia Didático do Frontend - QuickStore (React + TypeScript + Vite)

Este documento explica como o frontend do **QuickStore** foi estruturado, como ele se comunica com o backend Spring Boot e quais conceitos do **React & TypeScript** você precisa conhecer.

---

## 📁 1. Estrutura de Pastas

```text
quickstore_frontend/quickstore-frontend/src
│
├── types/                       # Tipagem estrita TypeScript (Interfaces)
│   └── index.ts                 # User, Product, Cart, Favorite, DTOs
│
├── services/                    # Camada de Comunicação HTTP (Axios)
│   ├── api.ts                   # Instância base do Axios com interceptor de Token
│   ├── authService.ts           # Requisições de Login, Cadastro e Perfil
│   ├── productService.ts        # Requisições de Catálogo, Busca e Categorias
│   ├── favoriteService.ts       # Requisições de Favoritos
│   └── cartService.ts           # Requisições de Carrinho de Compras
│
├── context/                     # Gerenciamento de Estado Global
│   └── AuthContext.tsx          # Guarda o usuário logado, token e contadores de badge
│
├── components/                  # Componentes Reutilizáveis de UI
│   ├── Navbar.tsx               # Barra de topo com busca, links e contadores
│   └── ProductCard.tsx          # Card de exibição de produto com favoritar e comprar
│
├── pages/                       # Páginas (Telas da Aplicação)
│   ├── HomePage.tsx             # Vitrine de produtos com filtros
│   ├── LoginPage.tsx            # Tela de Login e autenticação de usuários
│   ├── RegisterPage.tsx         # Tela de Cadastro de novos usuários
│   ├── FavoritesPage.tsx        # Tela de Produtos Favoritados
│   └── CartPage.tsx             # Tela de Carrinho com ajuste de quantidades e Checkout
│
├── App.tsx                      # Roteamento central com React Router
├── main.tsx                     # Ponto de entrada (Boot do React no DOM)
└── index.css                    # Folha de estilos e Design System
```

---

## 💡 2. Conceitos Fundamentais do React Explicados

### 1. Componentes Funcionais
Em React, cada pedaço da tela é uma função que retorna HTML/JSX:
```tsx
export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return <div>{product.name}</div>;
};
```

### 2. Hooks Mais Utilizados
- **`useState`**: Cria uma variável de estado que, ao ser alterada, atualiza a tela automaticamente.
  ```tsx
  const [products, setProducts] = useState<Product[]>([]);
  ```
- **`useEffect`**: Executa uma ação quando a tela carrega ou quando uma dependência muda (similar ao `mounted` ou chamada inicial da página).
  ```tsx
  useEffect(() => {
    loadProducts();
  }, [searchQuery, selectedCategory]);
  ```
- **`useContext` (`useAuth`)**: Permite acessar o usuário logado e métodos globais de qualquer componente sem precisar passar props de pai para filho.
- **`useNavigate`**: Permite redirecionar o usuário programaticamente (ex: ir para a Home após o login).

---

## 🔗 3. Como o Frontend Conversa com o Backend (Axios)

O arquivo `src/services/api.ts` lê a URL base da variável de ambiente:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
```

Além disso, ele possui um **interceptor automático**:
Toda requisição feita pelo Axios verifica se existe um token ou usuário no `localStorage`. Se existir, ele anexa automaticamente os headers:
```http
Authorization: Bearer eyJhbGciOi...
X-User-Id: 1
```
Isso permite que você chame `cartService.getCart()` ou `favoriteService.addFavorite(id)` de forma limpa e transparente!

---

## 🧪 4. Como Rodar o Frontend Localmente (Modo Desenvolvimento)

Se desejar rodar apenas o frontend fora do Docker:

```bash
cd quickstore_frontend/quickstore-frontend
npm install
npm run dev
```

A aplicação ficará disponível em: 👉 **`http://localhost:5173`**
