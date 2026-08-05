import { Product } from "./Product";
import type { DiscountableProduct } from "../interfaces/DiscountableProduct";

export class PhysicalProduct
  extends Product
  implements DiscountableProduct
{
  private weight: number;
  private quantity: number;

  constructor(
    sku: string,
    name: string,
    price: number,
    weight: number,
    quantity: number
  ) {
    super(sku, name, price);

    this.weight = weight;
    this.quantity = quantity;
  }

  get formattedWeight(): string {
    return `${this.weight} kg`;
  }

  getPriceWithTax(): number {
    return this.price * 1.10;
  }

  applyDiscount(discountPercent: number): number {
    return this.price * (1 - discountPercent / 100);
  }

  getBulkDiscountPrice(): number {
    if (this.quantity >= 10) {
      return this.applyDiscount(10);
    }

    return this.price;
  }

  override displayDetails(): string {
    return `${super.displayDetails()} | Weight: ${this.formattedWeight} | Quantity: ${this.quantity}`;
  }
}