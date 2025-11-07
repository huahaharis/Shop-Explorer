export type CartState = {
  items: CartItem[]
}

export type CartContextValue = {
  items: CartItem[]
  add: (product: Product) => void
  remove: (productId: number) => void
  inc: (productId: number) => void
  dec: (productId: number) => void
  clear: () => void
  subtotal: number
  total: number
}

export type Category = {
  id: number;
  name: string;
  image: string;
};

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: Category;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
