


/////
document.addEventListener("DOMContentLoaded", () => {
  const turnoReciente = JSON.parse(localStorage.getItem("turnoReciente"));

  const resumenTurno = document.getElementById("resumenTurno");
  const resumenCliente = document.getElementById("resumenCliente");
  const accionesTurno = document.getElementById("accionesTurno");

  if (!turnoReciente) {
    resumenTurno.innerHTML = "<p>No hay un turno para mostrar.</p>";
    return;
  }

  // 1) Resumen
  resumenTurno.innerHTML = `
    <h3>Turno reservado</h3>
    <p><b>Servicio:</b> ${turnoReciente.servicio}</p>
    <p><b>Barbero:</b> ${turnoReciente.barbero}</p>
    <p><b>Fecha:</b> ${turnoReciente.fecha}</p>
    <p><b>Hora:</b> ${turnoReciente.hora}</p>
  `;

  resumenCliente.innerHTML = `
    <p><b>Cliente:</b> ${turnoReciente.cliente}</p>
  `;

  // 2) Botones (muestran “cómo queda”)
  accionesTurno.innerHTML = `
    <button type="button" id="btnEditar">Editar</button>
    <button type="button" id="btnCancelar">Cancelar</button>
  `;

  document.getElementById("btnEditar").addEventListener("click", () => {
    // mandás el usuario a turnos.html para editar
    localStorage.setItem("turnoAEditar", JSON.stringify(turnoReciente));
    window.location.href = "./turnos.html"; // ajustá ruta si difiere
  });

  document.getElementById("btnCancelar").addEventListener("click", () => {
    cancelarTurno(turnoReciente);
  });
});

function obtenerTurnos() {
  return JSON.parse(localStorage.getItem("turnos")) || [];
}

function guardarTurnos(turnos) {
  localStorage.setItem("turnos", JSON.stringify(turnos));
}

function cancelarTurno(turnoReciente) {
  const turnos = obtenerTurnos();
window.location.href = "./turnos.html";
  
// buscá el turno por fecha/hora/barbero/cliente (ajustalo si tu objeto cambia)
  const index = turnos.findIndex(t =>
    t.cliente === turnoReciente.cliente &&
    t.servicio === turnoReciente.servicio &&
    t.barbero === turnoReciente.barbero &&
    t.fecha === turnoReciente.fecha &&
    t.hora === turnoReciente.hora
  );

  if (index !== -1) {
    turnos.splice(index, 1);
    guardarTurnos(turnos);
  }

  localStorage.removeItem("turnoReciente");

  alert("Turno cancelado.");
  window.location.href = "./pages/turnos.html"; // ajustá ruta si difiere
}
