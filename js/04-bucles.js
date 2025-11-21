// estructura de repetición
// tipo de bucles: while - do while - for

// WHILE:  mientras se cumple una condición lógica, hace tal tarea

/* 
while(condicion lógica){
todas las lineas de código que se van a repetir
agregar una linea que haga que la condición logica deje de cumplirse
}
*/

let renglon = 1;
while (renglon <= 50) {
  document.writeln(`<p>renglón número  ${renglon}</p>`);
  renglon++;
}
