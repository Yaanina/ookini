function calcularPrecio(precioUnitario,cantidad){
    const total = precioUnitario * cantidad;
    return total;
}

//function puedeReservar(cantidad){
//    if (cantidad <= 2){
//        return true;
//    }else {
//        return false;
//    }
//}

function puedeReservar(tazasDisponibles){
    return tazasDisponibles > 0;
}

//selecciono un elemento
const botonReservar = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contador-tazas");

botonReservar.addEventListener("click", function(){
//number convierte el string a n° antes de operar    
   const tazasActuales = Number(contadorTazas.textContent);

   if (puedeReservar(tazasActuales)){
      contadorTazas.textContent = tazasActuales - 1;
      botonReservar.textContent = "Reserva Registrada";
   } else {
      botonReservar.textContent = "Sin Cupos";
      botonReservar.disabled = true;
   }
})

//agregar escuchador de evento, tipo de evento,funcion q se ejecuta
//botonReservar.addEventListener("click", function(){
//    console.log("El ususario hizo click");
//})

