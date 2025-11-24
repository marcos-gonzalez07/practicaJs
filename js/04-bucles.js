// estructura de repetición
// tipo de bucles: while - do while - for

// WHILE:  mientras se cumple una condición lógica, hace tal tarea

/* 
while(condicion lógica){
todas las lineas de código que se van a repetir
agregar una linea que haga que la condición logica deje de cumplirse
}
*/

/* let renglon = 1;
while (renglon <= 50) {
  document.writeln(`<p>renglón número  ${renglon}</p>`);
  renglon++;
}
 */

// do-while : hacer mientras

/* 
do{
    todas las líneas de código que planeo repetir
}while (condición lógica)
*/

/* let  pasos = 0

do{
    document.writeln(`<p> paso número ${pasos}</p>`)
    pasos++
}while( pasos < 5) */


// for

/* 
for (inicializar una variable;  condición lógica; actualizar la variable para hacer que en algun momento se deje de cumplir la condicion logica){
    TOdas las lineas que quiero ejecutar siempre y cuando se cumpla la condición logica
}
*/

for(let contador = 10; contador >= 0; contador--){
    document.writeln(`<p> cuenta regresiva ${contador}</p>`)
}
