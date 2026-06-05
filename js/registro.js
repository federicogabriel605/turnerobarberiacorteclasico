
const formRegistro = document.getElementById("formRegistro");
console.log("formRegistro:", formRegistro);

const form = document.getElementById("formRegistro");
const nombreCompleto = document.getElementById("nombreCompleto");
const fechaNacimiento = document.getElementById("fechaNacimiento");
const dni = document.getElementById("dni");
const email = document.getElementById("email");

function esNumeroSolo(str) {
  return /^\d+$/.test(str);
}



form.addEventListener("submit", (e) => {
  e.preventDefault(); 
  console.log("👉 llegó al submit del registro");


  const user = {
    nombreCompleto: nombreCompleto.value.trim(),
    fechaNacimiento: fechaNacimiento.value, // formato YYYY-MM-DD
    dni: dni.value.trim(),
    email: email.value.trim().toLowerCase(),
  };

  // Validaciones
  if (user.nombreCompleto.length < 3) {
    alert("Ingresá tu nombre completo.");
    return;
  }

  if (!user.fechaNacimiento) {
    alert("Elegí tu fecha de nacimiento.");
    return;
  }

  if (!esNumeroSolo(user.dni) || user.dni.length < 7) {
    alert("Ingresá un DNI válido (solo números).");
    return;
  }

  // (email lo valida HTML con type="email", pero igual lo mantenemos)
  if (!user.email.includes("@") || !user.email.includes(".")) {
    alert("Ingresá un email válido.");
    return;
  }

  // Guardar “usuario actual”
 
 localStorage.setItem("usuarioActual", JSON.stringify(user));
console.log("registro guardó usuarioActual:", localStorage.getItem("usuarioActual"));

  alert("Datos guardados. Ahora podés reservar tu turno.");

window.location.href = "./resumen.html";

  
});
