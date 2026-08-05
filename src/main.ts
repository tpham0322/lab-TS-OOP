import type { Product } from "./models/Product";
import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import { calculateTax } from "./utils/taxCalculator";
import {
  sortByPrice,
  sortByName
} from "./utils/productSorter";

const laptop = new PhysicalProduct(
  "P001",
  "Laptop",
  1000,
  2.5,
  12
);

const keyboard = new PhysicalProduct(
  "P002",
  "Keyboard",
  100,
  0.8,
  5
);

const software = new DigitalProduct(
  "D001",
  "Photo Editing Software",
  50,
  500
);

const products: Product[] = [
  laptop,
  keyboard,
  software
];

console.log("INVENTORY");

for (const product of products) {
  console.log(product.displayDetails());

  const finalPrice = calculateTax(product);

  console.log(`Final Price: $${finalPrice.toFixed(2)}`);
}

console.log("------------------------------");

console.log("BULK DISCOUNT");

console.log(
  `Laptop Bulk Price: $${laptop.getBulkDiscountPrice().toFixed(2)}`
);

console.log(
  `Keyboard Bulk Price: $${keyboard.getBulkDiscountPrice().toFixed(2)}`
);

console.log("------------------------------");

console.log("SORTED BY PRICE");

const priceSorted = sortByPrice(products);

for (const product of priceSorted) {
  console.log(`${product.name}: $${product.price.toFixed(2)}`);
}

console.log("------------------------------");

console.log("SORTED BY NAME");

const nameSorted = sortByName(products);

for (const product of nameSorted) {
  console.log(`${product.name}: $${product.price.toFixed(2)}`);
}