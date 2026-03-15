import * as cartService from "./services/cart.js";
import createItem  from "./services/item.js";

const myCart = [];
const myWishList = [];

console.log("Welcome to the store!");

const item1 = await createItem("hotwheels ferrari", 20.99, 3);
const item2 = await createItem("hotwheels lamborghini", 39.99, 3);

await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

// await cartService.removeItem(myCart, 0);

await cartService.addItem(myWishList, item2);
await cartService.displayCart(myCart);

// delete items cart
// await cartService.deleteItem(myCart, item2.id);
// await cartService.deleteItem(myWishList, item1.id);

await cartService.calculateTotal(myCart);
