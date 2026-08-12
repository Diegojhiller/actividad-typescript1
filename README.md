# Actividad TypeScript

Proyecto con 5 ejercicios prácticos realizados en TypeScript.

## Objetivo

Aplicar conceptos básicos de programación orientada a objetos en TypeScript, como:

- clases y objetos
- encapsulamiento
- getters y setters
- herencia
- validaciones
- manejo de stock y saldo
- cálculo de sueldos y nóminas

## Ejercicios incluidos

- `ej1.ts`: modelado de un producto para ventas.
- `ej2.ts`: gestión de una cuenta bancaria.
- `ej3.ts`: clases de empleados y cálculo de sueldo.
- `ej4.ts`: ejercicio de empleados con diferentes tipos de salario.
- `ej5.ts`: clase `Persona` con validación de edad y email.

## Archivos principales

- `ej1.ts`
- `ej2.ts`
- `ej3.ts`
- `ej4.ts`
- `ej5.ts`
- `tsconfig.json`

## Requisitos

- Node.js
- TypeScript

## Verificar que no haya errores

Desde la carpeta del proyecto, ejecutar:

```bash
npx tsc --project tsconfig.json --pretty false --noEmit
```

Este comando compila todo el proyecto con la configuración strict de TypeScript.

## Nota

El proyecto usa `strict: true`, por lo que TypeScript valida con mayor rigor propiedades, tipos y reglas de negocio.
