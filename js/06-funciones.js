// como declarar o crear una función tradicional sin parámetro

/* function saludar(){
//aquí agrego todas las líneas de código que quiero aislar en esta función
    document.writeln('<p> HOLA MUNDO </p>')
} */

// opción de sintaxis: expresión de función

/*  const saludar = function (){
    document.writeln('<p> HOLA MUNDO </p>')
 } */

    //opción de sintaxis: función en forma de flecha (arrow function)
    const saludar = () => {
        document.writeln('<p> HOLA MUNDO </p>')
    }

// función tradicional con parámetros

function valorAleatorio(max, min){
    const aleatorio = Math.floor(Math.random() * (max - min + 1) + 1)
    document.writeln(`<p> el número aleatorio creado es ${aleatorio} </p>`) 
}

//funciones que retornan un valor

/* function suma(numero1, numero2){
    const total = numero1 + numero2
    console.log(total)
    return total
} */

const suma = (numero1, numero2) =>  numero1 +  numero2


/// invocar o llamar a la función

saludar()

const numeroMax = parseInt(prompt('ingresa un número máximo'))
const numeroMin = parseInt(prompt('ingresa un número mínimo'))

valorAleatorio(numeroMax, numeroMin )

const resultado = suma(10, 24)
document.writeln(`<p> el resultado de la suma es:  ${resultado} </p>`)
document.writeln(`<p> el resultado de la suma es:  ${ suma(10, 24)} </p>`)