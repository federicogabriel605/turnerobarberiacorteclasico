
const selectServicio = document.getElementById("servicio");
const barberoSelect = document.getElementById("barbero");
const horarioSelect = document.getElementById("hora");


// =========================
// CARGAR SERVICIOS
// =========================

async function cargarServicios() {

    const response = await fetch("/assets/data/servicios.json");

    const servicios = await response.json();

    servicios.forEach(servicio => {

        const option = document.createElement("option");

        option.value = servicio.nombre;

        option.textContent = $$;{servicio.nombre} - $$;{servicio.precio};

        servicioSelect.appendChild(option);

    });

}


// =========================
// CARGAR BARBEROS
// =========================

async function cargarBarberos() {

    const response = await fetch("/assets/data/barberos.json");

    const barberos = await response.json();

    barberos.forEach(barbero => {

        const option = document.createElement("option");

        option.value = barbero.nombre;

        option.textContent = barbero.nombre;

        barberoSelect.appendChild(option);

    });

}


// =========================
// CARGAR HORARIOS
// =========================

async function cargarHorarios() {

    const response = await fetch("/assets/data/horarios.json");

    const horarios = await response.json();

    horarios.forEach(horario => {

        const option = document.createElement("option");

        option.value = horario;

        option.textContent = horario;

        horarioSelect.appendChild(option);

    });

}


// =========================
// INICIAR FUNCIONES
// =========================

cargarServicios();

cargarBarberos();

cargarHorarios();