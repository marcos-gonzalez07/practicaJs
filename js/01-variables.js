// esto es un comentario de una sola línea

/* 
esto es un comentario
de múltiples
líneas
*/

// como mandar mensajes en js

console.log("hola mundo");
console.info("hola mundo");
console.warn("hola mundo");
console.error("hola mundo");

document.writeln("hola mundo");
document.writeln("<h1>hola mundo</h1>");

// ventajas emergentes

//alert('practica de alert')

// variables - var - let - const

const taiga = "https://tree.taiga.io/project/earias08-comision-web16/kanban";

console.log(taiga);
document.writeln("<p>" + taiga + "</p>");
document.writeln(taiga);

let curso = "fullstack MERN";

document.writeln("<br>" + curso);


curso = 'nextJS'  //string (tipo de dato: dato texto)

document.writeln("<br>" + curso);

const year = 2024 // number (tipo de dato: dato numérico)
const encendido = true //boolean

//  solicitar al usuario su nombre y saludarlo por pantalla

const nombreUsuario = prompt('ingresa tu nombre')
console.log(nombreUsuario)

document.writeln('<br>bienvenido ' + nombreUsuario )
document.writeln(`<br> hola ${nombreUsuario} `)