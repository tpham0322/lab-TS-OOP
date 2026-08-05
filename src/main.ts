import { Product } from "./models/Product";

const product = new Product(
  "P001",
  "Laptop",
  1000
);

console.log(product.sku);
console.log(product.name);
console.log(product.price);
console.log(product.displayDetails());
console.log(product.getPriceWithTax());

console.log("main.ts is working");

const app = document.querySelector<HTMLDivElement>("#app");

if (app) {
  app.innerHTML = "<h2>TypeScript is working!</h2>";
}