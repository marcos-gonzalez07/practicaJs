const frase = prompt("ingresa una frase").toLocaleLowerCase();

//hola mundo


for (let caracter = 0; caracter <= frase.length -1; caracter++) {
    console.log(frase.charAt(caracter))
  if (
    frase.charAt(caracter) === "a" ||
    frase.charAt(caracter) === "e" ||
    frase.charAt(caracter) === "i" ||
    frase.charAt(caracter) === "o" ||
    frase.charAt(caracter) === "u"
  ) {
    document.writeln(frase.charAt(caracter));
  }
}

