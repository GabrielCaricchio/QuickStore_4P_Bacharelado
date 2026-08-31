export type Produto = {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  imagem: string;
  categoria?: string;
  rating?: number;
  reviewsCount?: number;
};

export type CartItem = {
  produto: Produto;
  quantidade: number;
};