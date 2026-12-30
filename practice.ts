type Product = { name: string; price: number };
const products: Product[] = [
    { name: 'Backpack', price: 29.99 },
    { name: 'Bike Light', price: 9.99 },
    { name: 'fancy purse', price: 69.67 }
];
function findProduct(name: string): Product | undefined {
    return products.find((product) => product.name === name);
}
function cheaperThan(price: number): Product[] {
    return products.filter((product) => product.price < price);
}
async function main() {
    const bikeLight = findProduct('Bike Light');
    console.log(`Price: ${bikeLight?.price}`);
    let price = cheaperThan(6.7)
    console.log(price);
    price = cheaperThan(67)
    console.log(price);

}
main();