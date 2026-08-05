import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import { calculateTax } from "./utils/taxCalculator";

const laptop = new PhysicalProduct(
  "P001",
  "Laptop",
  1000,
  2.5
);

const software = new DigitalProduct(
  "D001",
  "Photo Editing Software",
  50,
  500
);

console.log("Physical Product:");
console.log(calculateTax(laptop));

console.log("Digital Product:");
console.log(calculateTax(software));