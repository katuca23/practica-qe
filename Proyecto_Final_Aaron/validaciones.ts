
function validarNombre(valor: string): boolean {
    return /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u.test(valor.trim());
}

function validarCorreo(valor: string): boolean {

    // Rechazar correos vacíos, puntos y espacios.
    if (
        valor === "" ||
        valor === "." ||
        /\s/.test(valor) ||
        valor.includes("..")
    ) {
        return false;
    }

    // Debe existir exactamente una arroba.
    const partes = valor.split("@");

    if (partes.length !== 2) {
        return false;
    }

    const [usuario, dominio] = partes;

    // Usuario y dominio obligatorios.
    if (!usuario || !dominio) {
        return false;
    }

    // El usuario no puede iniciar ni terminar con punto.
    const formatoUsuario =
        /^[a-zA-Z0-9_+%-]+(?:\.[a-zA-Z0-9_+%-]+)*$/;

    if (!formatoUsuario.test(usuario)) {
        return false;
    }

    // El dominio debe contener al menos un punto.
    const etiquetas = dominio.split(".");

    if (etiquetas.length < 2) {
        return false;
    }

    // Validar extensión del dominio.
    const extension = etiquetas[etiquetas.length - 1];

    if (!/^[a-zA-Z]{2,}$/.test(extension)) {
        return false;
    }

    // Validar cada parte del dominio.
    return etiquetas.every(etiqueta =>
        /^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/
            .test(etiqueta)
    );
}

function validarTelefono(valor: string): boolean {
    return /^\d{10}$/.test(valor);
}

type Caso = {
    id: string;
    campo: string;
    valor: string;
    esperado: boolean;
    validar: (valor: string) => boolean;
};

const casos: Caso[] = [

    // PRUEBAS DE NOMBRE
    { id: "N-01", campo: "Nombre", valor: "Aaron", esperado: true, validar: validarNombre },
    { id: "N-02", campo: "Nombre", valor: "María José", esperado: true, validar: validarNombre },
    { id: "N-03", campo: "Nombre", valor: "Aaron123", esperado: false, validar: validarNombre },
    { id: "N-04", campo: "Nombre", valor: "", esperado: false, validar: validarNombre },

    // PRUEBAS DE CORREO
    { id: "C-01", campo: "Correo", valor: "ana@correo.com", esperado: true, validar: validarCorreo },
    { id: "C-02", campo: "Correo", valor: "anacorreo.com", esperado: false, validar: validarCorreo },
    { id: "C-03", campo: "Correo", valor: "ana@@correo.com", esperado: false, validar: validarCorreo },
    { id: "C-04", campo: "Correo", valor: "", esperado: false, validar: validarCorreo },

    // REGRESIÓN DEL BUG TYO-34
    { id: "C-05", campo: "Correo", valor: ".", esperado: false, validar: validarCorreo },
    { id: "C-06", campo: "Correo", valor: "...", esperado: false, validar: validarCorreo },
    { id: "C-07", campo: "Correo", valor: ".ana@correo.com", esperado: false, validar: validarCorreo },
    { id: "C-08", campo: "Correo", valor: "ana.@correo.com", esperado: false, validar: validarCorreo },
    { id: "C-09", campo: "Correo", valor: "ana..lopez@correo.com", esperado: false, validar: validarCorreo },
    { id: "C-10", campo: "Correo", valor: "ana@.com", esperado: false, validar: validarCorreo },
    { id: "C-11", campo: "Correo", valor: "ana@correo.", esperado: false, validar: validarCorreo },
    { id: "C-12", campo: "Correo", valor: "ana@correo..com", esperado: false, validar: validarCorreo },
    { id: "C-13", campo: "Correo", valor: "ana correo@correo.com", esperado: false, validar: validarCorreo },
    { id: "C-14", campo: "Correo", valor: "correo-invalido", esperado: false, validar: validarCorreo },
    { id: "C-15", campo: "Correo", valor: "ana.lopez@correo.com", esperado: true, validar: validarCorreo },
    { id: "C-16", campo: "Correo", valor: "ana+compras@correo.com", esperado: true, validar: validarCorreo },

    // PRUEBAS DE TELÉFONO
    { id: "T-01", campo: "Teléfono", valor: "0991234567", esperado: true, validar: validarTelefono },
    { id: "T-02", campo: "Teléfono", valor: "12345", esperado: false, validar: validarTelefono },
    { id: "T-03", campo: "Teléfono", valor: "099ABC4567", esperado: false, validar: validarTelefono },
    { id: "T-04", campo: "Teléfono", valor: "", esperado: false, validar: validarTelefono }
];

let aprobados = 0;

// EJECUCIÓN AUTOMATIZADA
console.log("=== PRUEBAS AUTOMATIZADAS TIENDAYA ===");

for (const caso of casos) {

    const obtenido = caso.validar(caso.valor);
    const pasa = obtenido === caso.esperado;

    if (pasa) {
        aprobados++;
    }

    console.log(
        caso.id,
        caso.campo,
        caso.valor || "(vacío)",
        "| Esperado:", caso.esperado,
        "| Obtenido:", obtenido,
        "|", pasa ? "PASA" : "FALLA"
    );
}

console.log("-----------------------------------");
console.log("Total de pruebas:", casos.length);
console.log("Pruebas aprobadas:", aprobados);
console.log("Pruebas fallidas:", casos.length - aprobados);

if (aprobados !== casos.length) {
    throw new Error("Se encontraron pruebas fallidas.");
}
