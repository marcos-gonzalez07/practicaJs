// en este programa vamos a calcular el precio final de un producto despues de aplicar descuento
// ingresar precio del producto
//aplicar descuento del 25%

const precioProducto = parseFloat(prompt('ingresá el valor del producto'))

let precioFinal = precioProducto

if(precioProducto > 2000){
    const descuento = precioProducto * 0.25
    precioFinal = precioProducto - descuento
}

   document.writeln(`el precio original del producto es $ ${precioFinal}`)

