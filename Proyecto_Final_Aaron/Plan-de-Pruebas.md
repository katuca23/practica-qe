# Plan de pruebas — TiendaYa

**Responsable:** Aaron Robles · **Fecha:** 20 de diciembre de 2026

## Objetivo

Evaluar la calidad funcional de TiendaYa mediante validación de la interfaz, reglas de negocio, pruebas negativas, exploratorias, pruebas de API y validaciones automatizadas de campos. Documentar resultados reproducibles y mantener trazabilidad Jira–GitHub.

## Alcance

| Módulo | Qué se verificará |
|---|---|
| Catálogo | Productos, precios, textos y visualización. |
| Búsqueda | Coincidencias, mayúsculas/minúsculas y ausencia de resultados. |
| Carrito | Alta, eliminación, cantidad, precio, subtotal y contador. |
| Promociones | Cupón OMNI10 y cálculo de descuento. |
| Navegación | Acceso a términos y condiciones. |
| Pago y contacto | Campos obligatorios y formatos inválidos mediante datos ficticios. |
| API de práctica | JSONPlaceholder: GET, POST, PUT, DELETE; códigos HTTP y datos. |
| Automatización | Nombre, correo y teléfono mediante TypeScript. |

Fuera del alcance: pagos y envíos reales (tienda ficticia); infraestructura, modificación de TiendaYa, carga, estrés y seguridad ofensiva, porque no forman parte de esta evaluación funcional.

## Estrategia

Pruebas funcionales positivas, negativas y exploratorias; validaciones de límites y formatos; revisión de defectos; regresión cuando existan correcciones. Documentar precondición, pasos, esperado, obtenido, estado y evidencia.

## Ambiente y herramientas

- Sitio: https://tiendaya-omniqe.netlify.app/
- Jira: TiendaYaOmni (TYO).
- GitHub: katuca23/practica-qe, rama proyectofinal_aaron.
- Navegador: Brave en Windows durante inspección; registrar versión al repetir pruebas.
- Postman y JSONPlaceholder (API separada de TiendaYa).
- TypeScript/Node.js; datos ficticios. No se usan datos personales ni se realizan transacciones reales.

## Criterios de entrada y salida

Entrada: sitio y API accesibles, repositorio y Jira disponibles, entorno Node y Postman configurados.
Salida: al menos 10 casos en Jira y repo, 5 bugs nuevos con evidencia, colección con tests, validaciones de 3 campos, README y PR para revisión por katuca23.

## Riesgos y mitigación

| Riesgo | Mitigación |
|---|---|
| Indisponibilidad | Registrar bloqueo y repetir. |
| Error no reproducible | Documentar pasos y evidencias. |
| Duplicidad | Revisar incidencias antes de crear. |
| Conflictos Git | Trabajar solo en la rama personal; no modificar main. |
| Datos reales | Utilizar datos ficticios. |

## Entregables

Plan, casos, reporte de defectos con capturas, colección Postman, validaciones TypeScript y README. Los resultados pendientes deben actualizarse tras ejecutar las pruebas.
