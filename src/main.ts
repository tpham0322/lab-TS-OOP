import { PhysicalProduct } from "./models/PhysicalProduct";

const laptop = new PhysicalProduct(
  "P002",
  "Laptop",
  1000,
  2.5
);

console.log(laptop.sku);
console.log(laptop.name);
console.log(laptop.price);
console.log(laptop.formattedWeight);
console.log(laptop.displayDetails());
console.log(laptop.getPriceWithTax());