//10- Realiza un script que pida número de filas y columnas y escriba una tabla. Dentro de cada una de las celdas deberá escribirse un número consecutivo en orden descendente. Si, por ejemplo, la tabla es de 7×5 los números irán del 35 al 1.

const filas = parseInt(prompt(`ingresa la cantidad de fias`));
const columnas = parseInt(prompt(`ingresa la cantidad de columnas`));
let total = filas * columnas

document.writeln(`  <table class="table table-striped-columns">
        <tbody>`);

for(let indiceFila = 1; indiceFila <= filas; indiceFila++){
    document.writeln(` <tr>
`);
    for(let indiceColumna = 1 ; indiceColumna <= columnas; indiceColumna++){
        document.writeln(`  <td>${total--}</td>`);
    }
    
    document.writeln(` </tr>`);
}

document.writeln(` 
        </tbody>
    </table>`);
