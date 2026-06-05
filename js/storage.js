// GUARDAR TURNOS
function guardarTurnos(turnos){

    localStorage.setItem(
        "turnos",
        JSON.stringify(turnos)
    );

}


// OBTENER TURNOS
function obtenerTurnos(){

    return JSON.parse(
        localStorage.getItem("turnos")
    ) || [];

}