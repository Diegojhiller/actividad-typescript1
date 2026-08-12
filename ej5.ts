class Persona {
  private readonly dni: string;
  nombre: string;
  private _edad: number;
  private _email: string;

  constructor(dni: string, nombre: string, edad: number, email: string) {
    this.dni = dni;
    this.nombre = nombre;
    this._edad = edad;
    this._email = email;
  }

  get edad(): number {
    return this._edad;
  }

  set edad(valor: number) {
    if (valor < 0 || valor > 120) {
      throw new Error("La edad debe estar entre 0 y 120 años.");
    }
    this._edad = valor;
  }

  get email(): string {
    return this._email;
  }

  set email(valor: string) {
    if (!valor.includes("@")) {
      throw new Error("El email debe contener un '@'.");
    }
    this._email = valor;
  }

  get esMayorDeEdad(): boolean {
    return this._edad >= 18;
  }

  get datosPublicos(): string {
    return `Nombre: ${this.nombre}, ¿Es mayor de edad?: ${this.esMayorDeEdad}`;
  }
}

let persona1 = new Persona("36207523", "Diego", 34, "diego@mail.com");

console.log(persona1.datosPublicos);
console.log("Email:", persona1.email);
