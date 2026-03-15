// -> add item cart
async function addItem(cartId, item) { 
    cartId.push(item);
}

// -> calculate total price
async function calculateTotal(cartId) {
    console.log("Cart total:");
 
    const result = cartId.reduce((tot, item) => tot + item.subtotal(), 0);
    console.log(`\nTotal: $${result.toFixed(2)}`);
} 

// delete item cart
async function deleteItem(cartId) {
    return cartId.reduce((tot, item) => tot + item.subtotal(), 0);
} 

// -> remove an item
async function removeItem(cartId, item) {
    // find items index
    const indexFound = cartId.findIndex((p) => p.name === item.name);

    if (indexFound == -1) {
        console.log(`Item with index ${index} not found in the cart.`);
        return;
    }

    if (cartId[indexFound].qt > 1) {
        cartId[indexFound].qt -= 1;
        return;
    }
    
    if (cartId[indexFound].qt === 1) {
        cartId.splice(indexFound, 1);
        return;
    }

    // if (index >= 0 && index < cartId.length) {
    //     cartId.splice(index, 1);
    // }
}

async function displayCart(cartId) {
    console.log("Cart list:");
    cartId.forEach((item, index) => {
        console.log(`${index + 1}. ${item.id} - $${item.price.toFixed(2)} x ${item.qt} = $${item.subtotal().toFixed(2)}`);
    });
}

export { addItem, calculateTotal, deleteItem, removeItem, displayCart };