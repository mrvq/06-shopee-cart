import createItem from "./services/item.js";
import * as cartService from "./services/cart.js";
const myCart = [];
const myWishlist = [];

console.log("Carrinho de compras inicializado");

const item1 = await createItem("Tênis", 20.99, 1);
const item2 = await createItem("Camisa", 39.99, 3);

cartService.addItem(myCart, item1);
cartService.addItem(myCart, item2);

//console.log(item2.subtotal()); // 119.97

console.log("Shopee CART TOTAL IS:");
await cartService.calculateTotal(myCart);
