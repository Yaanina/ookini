const cupoCata = 8;
const inscriptos = 5;

if (cupoCata > inscriptos){
    console.log("Hay cupos disponibles, abrir reserva");
}else{
    console.log("Cata llena, ofrecer lista de espera");
}    

const tazasReservadasHoy = 47;
const maxTazasDia = 50;

if (tazasReservadasHoy >= maxTazasDia){
    console.log("Cerrar reservas del dia");
}else{
    console.log("Aun hay dsiponibilidad");
} 

//este pedazo de codigo corre, pero esta mal, porque sale reserva confirmada para cero tazas
const CantidadTazas = 0;

if (CantidadTazas > 2){
    console.log("solo puedes reservar maximo 2 tazas");
}else{
    console.log("Reserva confirmada");
} 

//pueso reservar max 2 tazas x dia, si ya tengo una reserva, y quiero una mas.puedo?
const maxReservasPorDia = 2;
const reservasRealizadas = 2;

if (reservasRealizadas >= maxReservasPorDia){
    console.log("solo puedes reservar maximo 2 tazas");
}else{
    console.log("Reserva confirmada");
} 