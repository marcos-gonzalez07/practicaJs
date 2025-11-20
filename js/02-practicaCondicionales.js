// diseñar un programa que solicite una edad y diga si podemos votar o no
// menores de 15 años no pueden votar
// entre  18-69 años estamos obligados a votar
// entre 16-17 y mayores de 70 años es optativo

const edad = parseInt(prompt('ingresa tu edad'))

console.log(edad)

if (edad <=15){
    document.writeln("no podes votar")
}else{
    if( edad >=18 && edad <=69){
        document.writeln("estas obligado a votar")
    }else{
        document.writeln('es optativo votar')
    }
}