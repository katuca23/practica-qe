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