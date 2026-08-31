import type { Produto } from "../types/Produto";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

export interface AuthResponse {
  name: string;
  token: string;
}

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  message?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export const fallbackProducts: Produto[] = [
  {
    id: 1,
    nome: "Fone Bluetooth Pro Wireless",
    preco: 89.90,
    descricao: "Fone de ouvido Bluetooth sem fio com cancelamento de ruído passivo, graves profundos, microfone integrado e bateria de até 20 horas. Perfeito para o dia a dia e esportes.",
    imagem: "/fone.jpg",
    categoria: "Eletrônicos",
    rating: 4.8,
    reviewsCount: 128,
  },
  {
    id: 2,
    nome: "Smartwatch Ultra Fitness",
    preco: 199.90,
    descricao: "Relógio inteligente com monitor cardíaco, contador de passos, oxigenação no sangue, GPS e resistência à água IP68. Conectividade iOS e Android.",
    imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    categoria: "Wearables",
    rating: 4.9,
    reviewsCount: 94,
  },
  {
    id: 3,
    nome: "Teclado Mecânico RGB Gamer",
    preco: 249.00,
    descricao: "Teclado mecânico switch azul com iluminação RGB personalizável, anti-ghosting em todas as teclas e cabo trançado reforçado.",
    imagem: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80",
    categoria: "Periféricos",
    rating: 4.7,
    reviewsCount: 76,
  },
  {
    id: 4,
    nome: "Mouse Gamer Precision 12000 DPI",
    preco: 119.50,
    descricao: "Mouse ergonômico para jogos com sensor óptico de alta precisão de 12.000 DPI, 7 botões programáveis e iluminação Chroma RGB.",
    imagem: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&auto=format&fit=crop&q=80",
    categoria: "Periféricos",
    rating: 4.6,
    reviewsCount: 52,
  },
  {
    id: 5,
    nome: "Caixa de Som Portátil Bluetooth 30W",
    preco: 159.90,
    descricao: "Caixa de som potente à prova de respingos d'água com bateria de 12 horas, reforço de graves Bass Boost e pareamento estéreo.",
    imagem: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80",
    categoria: "Áudio",
    rating: 4.8,
    reviewsCount: 110,
  }
];

export const api = {
  baseUrl: API_BASE_URL,

  async login(payload: LoginPayload): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      throw new Error(errorText || "Falha no login. Verifique seu e-mail e senha.");
    }

    return res.json();
  },

  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      throw new Error(errorText || "Falha ao registrar. E-mail já cadastrado ou dados inválidos.");
    }

    return res.json();
  },

  async getUserProfile(token: string): Promise<UserProfile> {
    const res = await fetch(`${API_BASE_URL}/user`, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Sessão expirada ou não autorizada.");
    }

    return res.json();
  },

  async getProducts(search?: string, category?: string): Promise<Produto[]> {
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (category && category !== "Todos") params.append("category", category);

      const url = `${API_BASE_URL}/products${params.toString() ? `?${params.toString()}` : ""}`;
      const res = await fetch(url, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          return data.map(item => ({
            id: item.id,
            nome: item.name || item.nome,
            preco: Number(item.price || item.preco),
            descricao: item.description || item.descricao,
            imagem: item.imageUrl || item.imagem || "/fone.jpg",
            categoria: item.category || item.categoria || "Geral",
            rating: item.rating || 5.0,
            reviewsCount: item.reviewsCount || 0,
          }));
        }
      }
    } catch {
      console.warn("Backend indisponível no momento. Usando dados locais.");
    }

    // Client-side filtering fallback if backend is offline or empty
    let filtered = [...fallbackProducts];
    if (search) {
      filtered = filtered.filter(p => p.nome.toLowerCase().includes(search.toLowerCase()));
    }
    if (category && category !== "Todos") {
      filtered = filtered.filter(p => p.categoria?.toLowerCase() === category.toLowerCase());
    }
    return filtered;
  },

  async getProductById(id: number | string): Promise<Produto | null> {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        const item = await res.json();
        return {
          id: item.id,
          nome: item.name || item.nome,
          preco: Number(item.price || item.preco),
          descricao: item.description || item.descricao,
          imagem: item.imageUrl || item.imagem || "/fone.jpg",
          categoria: item.category || item.categoria || "Geral",
          rating: item.rating || 5.0,
          reviewsCount: item.reviewsCount || 0,
        };
      }
    } catch {
      console.warn("Backend indisponível para busca de produto.");
    }

    const localFound = fallbackProducts.find(p => p.id === Number(id));
    return localFound || null;
  }
};
