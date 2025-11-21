// crea un programa donde el usuario ingrese un número y se le muestra que día de la semana corresponde, lunes = 1

/* const opcion = parseInt(prompt('ingresa un número de la semana: 1 = lunes, 2 = martes, 3 = miércoles, 4 = jueves, 5 = viernes, 6 = sábado, 7 = domingo'))

if(opcion === 1){
    document.writeln('el numero ingresado corresponde al día lunes')
}else if(opcion === 2){
    document.writeln('el numero ingresado corresponde al día martes')
}else if(opcion === 3){
    document.writeln('el numero ingresado corresponde al día miercoles')
}else if(opcion === 4){
    document.writeln('el numero ingresado corresponde al día jueves')
}else if(opcion === 5){
    document.writeln('el numero ingresado corresponde al día viernes')
}else if(opcion === 6){
    document.writeln('el numero ingresado corresponde al día sabado')
}else if(opcion === 7){
    document.writeln('el numero ingresado corresponde al día domingo')
} else{
    document.writeln('el número ingresado no corresponde a ningún día de la semana')
}
 */
/* 
switch(opcion){
    case 1:
        (todas las líneas que quiero hacer si la opcion es 1) esto va sin parentesis
        break;
    case 2:
        (todas las líneas que quiero hacer si la opcion es 2) esto va sin parentesis
        break;
    case n:
        (todas las líneas que quiero hacer si la opcion es n) esto va sin parentesis
        break;
    default:
        (todas las líneas que quiero hacer si la opcion no es ninguna de las anteriores) esto va sin parentesis
        break;
}
*/

 
 const opcion = parseInt(prompt('ingresa un número de la semana: 1 = lunes, 2 = martes, 3 = miércoles, 4 = jueves, 5 = viernes, 6 = sábado, 7 = domingo'))

switch(opcion){
    case 1:
        document.writeln('el numero ingresado corresponde al día lunes')
        break;
    case 2:
        document.writeln('el numero ingresado corresponde al día martes')
        break;
    case 3:
        document.writeln('el numero ingresado corresponde al día miercoles')
        break;
    case 4:
        document.writeln('el numero ingresado corresponde al día jueves')
        break;
    case 5:
        document.writeln('el numero ingresado corresponde al día viernes')
        break;
    case 6:
        document.writeln('el numero ingresado corresponde al día sabado')
        break;
    case 7:
        document.writeln('el numero ingresado corresponde al día domingo')
        break;
        default:
            document.writeln('el valor ingresado no corresponde a ningún día de la semana')
            break

}