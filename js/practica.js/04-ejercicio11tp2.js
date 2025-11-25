// 11- Realiza un script que pida por teclado 3 edades y 3 nombres e indique el nombre del mayor. *

const nombre1 = prompt(`ingresa el primer nombre`);
const edad1 = parseInt(prompt(`ingresa la edad de la primera persona`));
const nombre2 = prompt(`ingresa el el segundo nombre`);
const edad2 = parseInt(prompt(`ingresa la edad de la segunda persona`));
const nombre3 = prompt(`ingresa el tercer nombre`);
const edad3 = parseInt(prompt(`ingresa la edad de la tercera persona`));

console.log(edad1, edad2, edad3);
const edadMaxima = Math.max(edad1, edad2, edad3);
console.log(Math.max(edad1, edad2, edad3));

if (edadMaxima === edad1) {
  document.writeln(`La persona más grande es ${nombre1} y tiene ${edad1} años`);
} else if (edadMaxima === edad2) {
  document.writeln(`La persona más grande es ${nombre2} y tiene ${edad2} años`);
} else {
  document.writeln(`La persona más grande es ${nombre3} y tiene ${edad3} años`);
}
