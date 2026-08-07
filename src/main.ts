import "./styles.css";

import type { Product } from "./models/Product";
import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";

import {
  sortByName,
  sortByPrice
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

const inventory =
  document.querySelector<HTMLDivElement>("#inventory");

const sort =
  document.querySelector<HTMLSelectElement>("#sort");

function displayProducts(productsToDisplay: Product[]): void {

  if (!inventory) {
    return;
  }

  inventory.innerHTML = "";

  for (const product of productsToDisplay) {

    const card = document.createElement("div");

    card.classList.add("product-card");

    let extraDetails = "";

    if (product instanceof PhysicalProduct) {

      extraDetails = `
        <p>Weight: ${product.formattedWeight}</p>
        <p>
          Bulk Discount Price:
          $${product.getBulkDiscountPrice().toFixed(2)}
        </p>
      `;

    } else if (product instanceof DigitalProduct) {

      extraDetails = `
        <p>File Size: ${product.formattedFileSize}</p>
      `;

    }

    card.innerHTML = `
      <h2>${product.name}</h2>

      <p>SKU: ${product.sku}</p>

      <p>
        Price: $${product.price.toFixed(2)}
      </p>

      ${extraDetails}

      <p class="final-price">
        Price with Tax:
        $${product.getPriceWithTax().toFixed(2)}
      </p>
    `;

    inventory.appendChild(card);
  }
}

displayProducts(products);

sort?.addEventListener("change", () => {

  if (sort.value === "name") {
    displayProducts(sortByName(products));

  } else if (sort.value === "price") {
    displayProducts(sortByPrice(products));

  } else {
    displayProducts(products);
  }

});