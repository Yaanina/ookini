function calcularPrecio(precioUnitario,cantidad){
    const total = precioUnitario * cantidad;
    return total;
}

//la invocamos
console.log(calcularPrecio(5, 2));
console.log(calcularPrecio(3, 4));

//una funcion q decide,la regla de negocio que solo se puede 2 tazas x dia
function puedeReservar(cantidad){
    if (cantidad <= 2){
        return true;
    }else {
        return false;
    }
}

if (puedeReservar(2)){
    console.log("reserva confirmada");
} else {
    console.log("Lo siento, maximo dos reservas por persona")
}

//funcion parecida generada x IA,hace lo mismo
function puedeReservar(cantidad){
    return cantidad <= 2;
}

//una funcion q decide,la regla de negocio que solo se puede 2 tazas x dia x persona, ahora se agrega la otra condicion de max 50 tazas al dia entre todos
function puedeReservar(cantidadPorCliente,reservasDiarias,maxTotal){
    if (reservasDiarias > maxTotal){
        console.log("Sin cupos disponibles");
    } else {
        if (cantidadPorCliente <= 2){
            console.log("Reserva Confirmada")
        } else{
            console.log("Lo siento, maximo dos reservas por persona")
        }
    
    }
}

puedeReservar(3,50,50);
