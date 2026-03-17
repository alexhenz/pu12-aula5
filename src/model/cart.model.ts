import { type Product } from "./product.model";

export interface CartItem {
    product: Product;
    quantity: number;
}

export class Cart {
    constructor(private items: CartItem[] = []) {}

    addItem(product: Product, quantity = 1): void {
        if (quantity <= 0) {
            throw new Error("A quantidade deve ser maior que zero.");
        }

        const itemExists = this.items.some((item) => item.product.id === product.id);

        if (itemExists) {
            const existingItem = this.items.find((item) => item.product.id === product.id);
            if (existingItem) {
                existingItem.quantity += quantity;
            }
        } else {
            this.items.push({ product, quantity });
        }
    }

    removeOne(productId: number | string): void {
        const item = this.items.find((cartItem) => cartItem.product.id === productId);

        if (!item) {
            return;
        }

        item.quantity -= 1;

        if (item.quantity <= 0) {
            this.removeItem(productId);
        }
    }

    removeItem(productId: number | string): void {
        this.items = this.items.filter((cartItem) => cartItem.product.id !== productId);
    }

    setItemQuantity(productId: number | string, quantity: number): void {
        const item = this.items.find((cartItem) => cartItem.product.id === productId);

        if (!item) {
            return;
        }

        if (quantity <= 0) {
            this.removeItem(productId);
            return;
        }

        item.quantity = quantity;
    }

    clear(): void {
        this.items = [];
    }

    getTotalItems(): number {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    getFinalPrice(): number {
        return this.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
    }

    getItems(): CartItem[] {
        return [...this.items];
    }
}