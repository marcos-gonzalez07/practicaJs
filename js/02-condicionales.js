// pedir al ususario una edad y decir si es mayor de edad o no
// 18 años es mayor de edad

// condicionales simples
/* 
if(condición){
    codigo a ejecutar si se cumple la condición
}
*/

// condicionales doble
/* 
if(condición){
    codigo a ejecutar si se cumple la condición
}else{
    codigo a ejecutar si se cumple la condición
    }
*/

let edad = parseInt(prompt("ingresa tu edad"))
console.log(edad)

if( edad >=18){
    document.writeln("sos mayor de edad")
}else{
    document.writeln("sos menor de edad")
}