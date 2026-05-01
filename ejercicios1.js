const carrito = [
 { nombre: 'Arroz', precio: 4500, cantidad: 2 },
 { nombre: 'Aceite', precio: 12000, cantidad: 1 },
 { nombre: 'Leche', precio: 3800, cantidad: 3 }
];

const total = carrito
  .map(p => p.precio * p.cantidad)
  .reduce((acc, val) => acc + val, 0);

console.log(total);