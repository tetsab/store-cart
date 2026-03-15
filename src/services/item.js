// -> create intem with subtotal calculated
async function createItem(id, price, qt) {
    return {
        id,
        price,
        qt,
        subtotal: () => price * qt
    }
}

export default createItem;