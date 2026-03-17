import { Category } from "./category.model";

export interface ProductProps {
  id: number | string;
  name: string;
  price: number;
  category: Category;
  imageUrl?: string;
}

export class Product implements ProductProps {
  constructor(
    public id: number | string,
    public name: string,
    public price: number,
    public category: Category,
    public imageUrl?: string
  ) {}
}