// Validaciones de campos de TiendaYa. Reglas propuestas para el ejercicio.
function validarNombre(valor: string): boolean {
  return /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u.test(valor.trim());
}
function validarCorreo(valor: string): boolean {
  return /^[^\s@.]+(?:\.[^\s@.]+)*@[a-zA-Z0-9]+(?:[.-][a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/.test(valor) && !valor.includes("..");
}
function validarTelefono(valor: string): boolean {
  return /^\d{10}$/.test(valor);
}

type Caso = { campo: string; valor: string; esperado: boolean; validar: (s: string) => boolean };
const casos: Caso[] = [
  {campo:"Nombre",valor:"Aaron",esperado:true,validar:validarNombre},
  {campo:"Nombre",valor:"María José",esperado:true,validar:validarNombre},
  {campo:"Nombre",valor:"Aaron123",esperado:false,validar:validarNombre},
  {campo:"Nombre",valor:"",esperado:false,validar:validarNombre},
  {campo:"Correo",valor:"ana@correo.com",esperado:true,validar:validarCorreo},
  {campo:"Correo",valor:"anacorreo.com",esperado:false,validar:validarCorreo},
  {campo:"Correo",valor:"ana@@correo.com",esperado:false,validar:validarCorreo},
  {campo:"Correo",valor:"",esperado:false,validar:validarCorreo},
  {campo:"Teléfono",valor:"0991234567",esperado:true,validar:validarTelefono},
  {campo:"Teléfono",valor:"12345",esperado:false,validar:validarTelefono},
  {campo:"Teléfono",valor:"099ABC4567",esperado:false,validar:validarTelefono},
  {campo:"Teléfono",valor:"",esperado:false,validar:validarTelefono}
];
let aprobados = 0;
for (const caso of casos) {
  const obtenido = caso.validar(caso.valor);
  const pasa = obtenido === caso.esperado;
  if (pasa) aprobados++;
  console.log(caso.campo, caso.valor || "(vacío)", "| Esperado:", caso.esperado, "| Obtenido:", obtenido, "|", pasa ? "PASA" : "FALLA");
}
console.log("Pruebas aprobadas:", aprobados + "/" + casos.length);
console.log("Pruebas fallidas:", casos.length - aprobados);
if (aprobados !== casos.length) throw new Error("Hay pruebas fallidas.");
