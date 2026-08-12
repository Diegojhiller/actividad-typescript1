class Producto {
  nombre: string;
  precio: number;
  categoria: string;
  stock: number;

  constructor(
    nombre: string,
    precio: number,
    categoria: string,
    stock: number,
  ) {
    this.nombre = nombre;
    this.precio = precio;
    this.categoria = categoria;
    this.stock = stock;
  }

  describir(): string {
    return `${this.nombre} (${this.categoria}): $${this.precio} — ${this.stock} unidades`;
  }

  hayStock(cantidad: number): boolean {
    return this.stock >= cantidad;
  }

  venderUnidades(cantidad: number): void {
    if (!this.hayStock(cantidad)) {
      throw new Error(`No hay suficiente stock de ${this.nombre}.`);
    }
    this.stock -= cantidad;
  }

  aplicarDescuento(porcentaje: number): number {
    const descuento = (this.precio * porcentaje) / 100;
    return this.precio - descuento;
  }
}


let producto1 = new Producto("Teclado", 10000, "electrónica", 5);

console.log(producto1.describir());
console.log("¿Hay stock de 2?:", producto1.hayStock(2));
console.log("Precio con 10% off:", producto1.aplicarDescuento(10));

producto1.venderUnidades(2);
console.log("Stock después de vender 2:", producto1.stock);
