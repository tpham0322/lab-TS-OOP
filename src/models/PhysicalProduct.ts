import { Product } from "./Product";

export class PhysicalProduct extends Product {
  private weight: number;

  constructor(
    sku: string,
    name: string,
    price: number,
    weight: number
  ) {
    super(sku, name, price);
    this.weight = weight;
  }

  get formattedWeight(): string {
    return `${this.weight} kg`;
  }

  getPriceWithTax(): number {
    return this.price * 1.10;
  }

  override displayDetails(): string {
    return `${super.displayDetails()} | Weight: ${this.formattedWeight}`;
  }
}