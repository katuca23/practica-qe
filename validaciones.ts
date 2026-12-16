
function esCorreoValido(correo: string): boolean {

    // No permitir correos vacíos ni espacios
    if (correo.trim() === "" || /\s/.test(correo)) {
        return false;
    }

    // Debe existir exactamente una arroba
    const partes = correo.split("@");

    if (partes.length !== 2) {
        return false;
    }

    const usuario = partes[0];
    const dominio = partes[1];

    // El usuario y el dominio no pueden estar vacíos
    if (usuario === "" || dominio === "") {
        return false;
    }

    // El usuario no puede comenzar ni terminar con punto
    if (usuario.startsWith(".") || usuario.endsWith(".")) {
        return false;
    }

    // No permitir puntos consecutivos
    if (correo.includes("..")) {
        return false;
    }

    // El dominio debe contener al menos un punto
    if (!dominio.includes(".")) {
        return false;
    }

    // Validar las partes del dominio
    const partesDominio = dominio.split(".");

    for (const parte of partesDominio) {
        if (parte === "" || parte.startsWith("-") || parte.endsWith("-")) {
            return false;
        }
    }

    // Validar que el dominio tenga una extensión
    const extension = partesDominio[partesDominio.length - 1];

    if (!/^[a-zA-Z]{2,}$/.test(extension)) {
        return false;
    }

    return true;
}


// CASOS DE PRUEBA
const casos = [
    "ana@correo.com",
    "anacorreo.com",
    "ana@correo",
    "",
    "ana@@correo.com",
    "ana @correo.com",
    "ana@.com",
    "ana@correo.",
];


// EJECUTAR LAS VALIDACIONES
for (const correo of casos) {

    const valido = esCorreoValido(correo);

    if (valido) {
        console.log(correo, "PASA");
    } else {
        console.log(correo || "(correo vacío)", "FALLA");
    }

}
function tieneLongitud(clave: string): boolean {
  return clave.length >= 8;
}

function tieneEspecial(clave: string): boolean {
  return clave.includes("@") || clave.includes("#") ||
         clave.includes("$") || clave.includes("&");
}

function tieneMayuscula(clave: string): boolean {
  return clave !== clave.toLowerCase();
}

function validarClave(clave: string): void {
  if (!tieneLongitud(clave)) {
    console.log(clave, "→ Rechazada: debe tener al menos 8 caracteres.");
  } else if (!tieneEspecial(clave)) {
    console.log(clave, "→ Rechazada: debe tener un carácter especial (@ # $ &).");
  } else if (!tieneMayuscula(clave)) {
    console.log(clave, "→ Rechazada: debe tener al menos una mayúscula.");
  } else {
    console.log(clave, "→ Aceptada: cumple todas las reglas.");
  }
}

validarClave("Ab@1");       // falla la longitud
validarClave("Abcd1234");   // falla el carácter especial
validarClave("abcd@123");   // falla la mayúscula
validarClave("Abcd@123");   // aceptada
validarClave("ABCD@123");   // aceptada
