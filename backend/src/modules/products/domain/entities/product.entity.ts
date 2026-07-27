export class Product {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly description: string,
    public readonly price: number,
    private stock: number,
    public readonly imageUrl?: string,
  ) {}

  getStock(): number {
    return this.stock;
  }

  hasEnoughStock(quantity: number): boolean {
    return this.stock >= quantity;
  }

  decreaseStock(quantity: number): void {
    if (!this.hasEnoughStock(quantity)) {
      throw new Error('Not enough stock available');
    }
    this.stock -= quantity;
  }

  static create(props: {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    imageUrl?: string;
  }) {
    return new Product(
      props.id,
      props.name,
      props.description,
      props.price,
      props.stock,
      props.imageUrl,
    );
  }
}
