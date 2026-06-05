const selectServicio = document.getElementById("servicio");
const selectBarbero = document.getElementById("barbero");
const selectHora = document.getElementById("hora");
const inputFecha = document.getElementById("fecha");
const inputNombre = document.getElementById("nombre");

const btnReservar = document.getElementById("btnReservar");
btnReservar.addEventListener("click", reservarTurno);


inputFecha.addEventListener("change", cargarHorarios);
selectBarbero.addEventListener("change", cargarHorarios);
const resumen = document.getElementById("resumenTurno");





// ARRANCAR APP
document.addEventListener("DOMContentLoaded", () => {

    cargarServicios();
    cargarBarberos();
    cargarHorarios();

});


// CARGAR SERVICIOS
async function cargarServicios(){

    const response = await fetch("/assets/data/servicios.json");
    const servicios = await response.json();

    servicios.forEach(servicio => {

        const option = document.createElement("option");

        option.value = servicio.nombre;

        option.textContent = `${servicio.nombre} - $${servicio.precio}`;

        selectServicio.appendChild(option);

    });

}


// CARGAR BARBEROS
async function cargarBarberos(){

    const response = await fetch("/assets/data/barberos.json");

    const barberos = await response.json();

    barberos.forEach(barbero => {

        const option = document.createElement("option");

        option.value = barbero.nombre;

        option.textContent = barbero.nombre;

        selectBarbero.appendChild(option);

    });

}


// CARGAR HORARIOS

async function cargarHorarios(){
  return actualizarHorarios();


    selectHora.innerHTML = `
        <option value="">
            Selecciona un horario
        </option>
    `;
 
    const response = await fetch("/assets/data/horarios.json");
    

    const horarios = await response.json();

    const turnosGuardados =
        JSON.parse(localStorage.getItem("turnos")) || [];


    horarios.forEach(hora => {

        const ocupado = turnosGuardados.some(turno =>
            turno.fecha === inputFecha.value &&
            turno.hora === hora &&
            turno.barbero === selectBarbero.value
        );

        if(!ocupado){

            const option = document.createElement("option");

            option.value = hora;

            option.textContent = hora;

            selectHora.appendChild(option);

        }

    });

}


// BOTON RESERVAR



function reservarTurno() {
  const turno = {
    cliente: inputNombre.value,
    servicio: selectServicio.value,
    barbero: selectBarbero.value,
    fecha: inputFecha.value,
    hora: selectHora.value,
  };

  // Validación
  if (
    turno.cliente === "" ||
    turno.servicio === "" ||
    turno.barbero === "" ||
    turno.fecha === "" ||
    turno.hora === ""
  ) {
    Toastify({
      text: "Completa todos los campos",
      duration: 3000,
      gravity: "top",
      position: "right"
    }).showToast();
    return;
  }

  // Obligatorio loguearse
  const usuario = JSON.parse(localStorage.getItem("usuarioActual"));
  if (!usuario) {
    Toastify({
      text: "Primero registrate para poder confirmar",
      duration: 3000,
      gravity: "top",
      position: "right"
    }).showToast();

    window.location.href = "./formulario.html"; // ajustá la ruta si tu registro es otro archivo
    return;
  }

  // Guardar turno
 function obtenerTurnos() {
  return JSON.parse(localStorage.getItem("turnos")) || [];
}

function guardarTurnos(turnos) {
  localStorage.setItem("turnos", JSON.stringify(turnos));
}

 
  const turnosGuardados = obtenerTurnos();
  turnosGuardados.push(turno);
  guardarTurnos(turnosGuardados);

  // Para el resumen
 console.log("turnoReciente a guardar:", turno);

  localStorage.setItem("turnoReciente", JSON.stringify(turno));

  Toastify({
    text: "Turno reservado correctamente",
    duration: 3000,
    gravity: "top",
    position: "right"
  }).showToast();

  window.location.href = "./resumen.html";
}

function mostrarResumen(turno){

    resumen.innerHTML = `

        <h2>Turno Reservado</h2>

        <p>
        Cliente: ${turno.cliente}
        </p>

        <p>
        Servicio: ${turno.servicio}
        </p>

        <p>
        Barbero: ${turno.barbero}
        </p>

        <p>
        Fecha: ${turno.fecha}
        </p>

        <p>
        Hora: ${turno.hora}
        </p>

    `;

}

inputFecha.addEventListener("change", actualizarHorarios);

async function actualizarHorarios(){
   
    selectHora.innerHTML = `
    <option value="">
    Selecciona un horario
    </option>`;


    const response = await fetch("../assets/data/horarios.json");
    const horarios = await response.json();

   const turnosGuardados =
    JSON.parse(localStorage.getItem("turnos")) || [];

    horarios.forEach(hora => {

        const ocupado = turnosGuardados.some(turno =>
            turno.fecha === inputFecha.value &&
            turno.hora === hora &&
            turno.barbero === selectBarbero.value
        );


        if(!ocupado){

            const option = document.createElement("option");

            option.value = hora;

            option.textContent = hora;

            selectHora.appendChild(option);

        }

    });

}

function mostrarTurnos() {
  const contenedor = document.getElementById("contenedorTurnos");
  if (!contenedor) return; // evita el error si no existe

  contenedor.innerHTML = "";

  const turnos = obtenerTurnos(); // <- ojo: asegurate que tengas 'turnos' definido
  turnos.forEach((turno, index) => {
    const card = document.createElement("div");
    card.classList.add("card-turno");

    card.innerHTML = `
      <h3>${turno.cliente}</h3>
      <p>${turno.servicio}</p>
      <p>${turno.barbero}</p>
      <p>${turno.fecha}</p>
      <p>${turno.hora}</p>

      <button onclick="cancelarTurno(${index})">Cancelar</button>
      <button onclick="editarTurno(${index})">Editar</button>
    `;

    contenedor.appendChild(card);
  });
}


function cancelarTurno(index){

    const turnos = obtenerTurnos();

    turnos.splice(index, 1);

    guardarTurnos(turnos);

    mostrarTurnos();

    actualizarHorarios();

}
function editarTurno(index){

    const turnos = obtenerTurnos();


    const turno = turnos[index];


    inputNombre.value = turno.cliente;

    selectServicio.value = turno.servicio;

    selectBarbero.value = turno.barbero;

    inputFecha.value = turno.fecha;

    selectHora.value = turno.hora;


    turnos.splice(index, 1);


    localStorage.setItem(
        "turnos",
        JSON.stringify(turnos)
    );

    mostrarTurnos();


}

fetch("../assets/data/servicios.json")