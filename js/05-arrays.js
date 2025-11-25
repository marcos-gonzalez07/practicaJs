// declarar arrays

//array vacio

const colores = [];

// array con datos

const juegos = ['aoe II', 'minecraft', 'pokemon']

// mostrar array

console.log(colores)
console.log(juegos)

document.writeln(`<p> array de juegos: ${juegos}</p>`)
document.writeln(`<p> array de colores: ${colores}</p>`)
document.writeln(`<p>elemento del array: ${juegos[1]}</p>`)
document.writeln(`<p>elemento del array: ${juegos[2]}</p>`)
document.writeln(`<p>elemento del array: ${juegos[juegos.length - 1]}</p>`)
document.writeln(`<p>elemento del array: ${juegos[20]}</p>`)
document.writeln(`<p>cuantos elementos tiene el array de juegos: ${juegos.length}</p>`)

document.writeln('<h3>Lista de juegos</h3>')


document.writeln(`<ul class="list-group"> `)
for(let i = 0; i <juegos.length; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `)