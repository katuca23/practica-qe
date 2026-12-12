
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
