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
for(let i = 0 ; i < juegos.length ; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `)

// agregar elementos en el array

juegos.unshift(`lol`, `half life`) // agrega elementos al inicio del array

document.writeln(`<h3 class= 'my-3'>Agregar elementos al inicio del array Juegos - cantidad de elementos: ${juegos.length} </h3>`)


document.writeln(`<ul class="list-group"> `)
for(let i = 0 ; i < juegos.length ; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `)

juegos.push(`valorant`) //agrega elementos al final del array

document.writeln(`<h3 class= 'my-3'>Agregar elementos al final del array Juegos - cantidad de elementos: ${juegos.length} </h3>`)


document.writeln(`<ul class="list-group"> `)
for(let i = 0 ; i < juegos.length ; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `)

juegos.splice(5, 0 , 'ciudades') // agrega elementos en la posición indiciada

document.writeln(`<h3 class= 'my-3'>Agregar elementos al final del array Juegos - cantidad de elementos: ${juegos.length} </h3>`)


document.writeln(`<ul class="list-group"> `)
for(let i = 0 ; i < juegos.length ; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `)

// modificar elementos de un array

juegos[6]  = `terraria` // modifica el elemento del array de la posición indicada

document.writeln(`<h3 class= 'my-3'>modificar elementos  del array Juegos - cantidad de elementos: ${juegos.length} </h3>`)


document.writeln(`<ul class="list-group"> `)
for(let i = 0 ; i < juegos.length ; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `)


juegos.shift() // brorra el primero elemento del array

document.writeln(`<h3 class= 'my-3'>borrar el primer elemento  del array Juegos - cantidad de elementos: ${juegos.length} </h3>`)


document.writeln(`<ul class="list-group"> `)
for(let i = 0 ; i < juegos.length ; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `)


juegos.pop() // borra el último elemento del array

document.writeln(`<h3 class= 'my-3'>borrar el último elemento  del array Juegos - cantidad de elementos: ${juegos.length} </h3>`)


document.writeln(`<ul class="list-group"> `)
for(let i = 0 ; i < juegos.length ; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `)


juegos.splice(3,1) // borra elemento en la posición indicada (en el medio)

document.writeln(`<h3 class= 'my-3'>borrar el  elemento del medio del array Juegos - cantidad de elementos: ${juegos.length} </h3>`)


document.writeln(`<ul class="list-group"> `)
for(let i = 0 ; i < juegos.length ; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `)

juegos.splice(2) // borra desde la posición indicada hasta elfinal del array

document.writeln(`<h3 class= 'my-3'>borrar el último elemento  del array Juegos - cantidad de elementos: ${juegos.length} </h3>`)


document.writeln(`<ul class="list-group"> `)
for(let i = 0 ; i < juegos.length ; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `) 

// pedir al usuario ingresar un juego y agregarlo al final del array. Luego preguntar si quiere adisionar otro juego, si es así repetir el proceso anterior. De lo contrario mostrar el array resultante


do{
const nombreJuego = prompt('ingresa el nombre de un juego')
juegos.push(nombreJuego)
}while(confirm('¿quieres ingresar otro juego?'))

    document.writeln(`<h3 class= 'my-3'>Cargar dinámicamente elementos al array - cantidad de elementos: ${juegos.length} </h3>`)


document.writeln(`<ul class="list-group"> `)
for(let i = 0 ; i < juegos.length ; i++){
    document.writeln(`<li class="list-group-item">${juegos[ i ]}</li> `)
}

document.writeln(`</ul> `) 
