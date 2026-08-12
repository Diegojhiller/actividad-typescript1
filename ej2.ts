class CuentaBancaria {
  readonly titular: string;
  private saldo: number;
  private historial: string[];

  constructor(titular: string, montoInicial: number) {
    if (montoInicial < 0) {
      throw new Error("El monto inicial no puede ser negativo.");
    }
    this.titular = titular;
    this.saldo = montoInicial;
    this.historial = [`apertura: +${montoInicial}`];
  }

  depositar(monto: number): void {
    if (monto <= 0) {
      throw new Error("El monto a depositar debe ser mayor a 0.");
    }
    this.saldo += monto;
    this.historial.push(`depósito: +${monto}`);
  }

  retirar(monto: number): void {
    if (monto <= 0) {
      throw new Error("El monto a retirar debe ser mayor a 0.");
    }
    if (monto > this.saldo) {
      throw new Error("Fondos insuficientes para realizar el retiro.");
    }
    this.saldo -= monto;
    this.historial.push(`retiro: -${monto}`);
  }

  consultarSaldo(): number {
    return this.saldo;
  }

  obtenerHistorial(): string[] {
    return [...this.historial];
  }
}


let cuenta = new CuentaBancaria("Ana Gómez", 5000);

console.log(`Titular: ${cuenta.titular}`);
console.log(`Saldo inicial: $${cuenta.consultarSaldo()}`);

cuenta.depositar(2000);
cuenta.retirar(1500);

console.log(`Saldo final: $${cuenta.consultarSaldo()}`);
console.log("Historial:", cuenta.obtenerHistorial());
