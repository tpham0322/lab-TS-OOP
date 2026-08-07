import "./styles.css";

import type { Product } from "./models/Product";
import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";

import {
  sortByName,
  sortByPrice
} from "./utils/productSorter";

// Create products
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

// Store all products in one array
const products: Product[] = [
  laptop,
  keyboard,
  software
];

// Get HTML elements
const inventory =
  document.querySelector<HTMLDivElement>("#inventory");

const sort =
  document.querySelector<HTMLSelectElement>("#sort");

// Display products
function displayProducts(productsToDisplay: Product[]): void {
  if (!inventory) {
    return;
  }

  // Clear current products
  inventory.innerHTML = "";

  for (const product of productsToDisplay) {
    const card = document.createElement("div");

    // Tailwind card styling
    card.className =
      "rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg";

    let extraDetails = "";

    // Physical product information
    if (product instanceof PhysicalProduct) {
      extraDetails = `
        <p>
          <span class="font-semibold text-gray-700">
            Weight:
          </span>
          ${product.formattedWeight}
        </p>

        <div class="mt-4 flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-3">
          <span class="font-medium text-green-700">
            Bulk Price
          </span>

          <strong class="text-green-700">
            $${product.getBulkDiscountPrice().toFixed(2)}
          </strong>
        </div>
      `;
    }

    // Digital product information
    else if (product instanceof DigitalProduct) {
      extraDetails = `
        <p>
          <span class="font-semibold text-gray-700">
            File Size:
          </span>
          ${product.formattedFileSize}
        </p>
      `;
    }

    // Product card HTML
    card.innerHTML = `
      <h2 class="mb-5 text-xl font-bold text-gray-900">
        ${product.name}
      </h2>

      <div class="space-y-2 text-sm text-gray-600">

        <p>
          <span class="font-semibold text-gray-700">
            SKU:
          </span>
          ${product.sku}
        </p>

        <p>
          <span class="font-semibold text-gray-700">
            Price:
          </span>
          $${product.price.toFixed(2)}
        </p>

        ${extraDetails}

      </div>

      <p class="mt-5 border-t border-gray-200 pt-4 text-lg font-bold text-blue-600">
        Price with Tax:
        $${product.getPriceWithTax().toFixed(2)}
      </p>
    `;

    inventory.appendChild(card);
  }
}

// Display products when page loads
displayProducts(products);

// Sort products when dropdown changes
sort?.addEventListener("change", () => {
  if (sort.value === "name") {
    displayProducts(sortByName(products));
  } else if (sort.value === "price") {
    displayProducts(sortByPrice(products));
  } else {
    displayProducts(products);
  }
});