import { Product } from "./models/Product";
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

const products: Product[] = [laptop, software];

for (const product of products) {
  console.log(product.displayDetails());

  const finalPrice = calculateTax(product);

  console.log(`Final Price: $${finalPrice.toFixed(2)}`);
  console.log("------------------------------");
}