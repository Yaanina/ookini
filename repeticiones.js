//lista con los distintos metodos de cafe
const metodos = ["V60", "Kyoto Drip", "Siphon", "Prensa francesa"];

//recorre la lista y opr cada elemento hace algo
for (const metodo of metodos){
    console.log(metodo);
}

console.log("fin del programa");

//ejemplo de bucle de reservas de un dia
const reservasDelDia = [2,1,2,1,2];
let totalTazas = 0;

for (const cantidad of reservasDelDia){
    totalTazas = totalTazas + cantidad
}

//ejemplo de for que corre pero no hace lo q queremos
//aca siempre me muestra el ultimo valor

//for (const cantidad of reservasDelDia){
//    totalTazas = cantidad
//}

console.log(totalTazas)