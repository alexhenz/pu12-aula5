import { Category } from "../model/category.model";
import { Product } from "../model/product.model";

const books = new Category(1, "Livros");
const electronics = new Category(2, "Eletronicos");
const home = new Category(3, "Casa");

export const productsCatalog: Product[] = [
  new Product(1, "Livro Clean Code", 89.9, books, "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80"),
  new Product(2, "Headphone Studio", 329.9, electronics, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"),
  new Product(3, "Luminaria Minimal", 129.5, home, "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=800&q=80"),
  new Product(4, "Mouse Ergonomico", 149.9, electronics, "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80")
];
