import { Product }  from "./model/product.model";
import { Category } from "./model/category.model";
import { Cart } from "./model/cart.model";
import { User } from "./model/user.model";

const category = new Category(1, "Books");
const product = new Product(1, "A Book of Tales", 12.99, category);
const cart = new Cart();
const user = new User(1, "alice", "alice@email.com", "CUSTOMER");

cart.addItem(product, 2);
cart.addItem(product, 1);

console.log("Usuario:", user.username, "| Role:", user.role);
console.log("Nome do Produto:", product.name);
console.log("Preco do Produto R$:", product.price);
console.log("Itens no carrinho:", cart.getItems());
console.log("Quantidade total de unidades:", cart.getTotalItems());
console.log("Valor final do carrinho R$:", cart.getFinalPrice());



