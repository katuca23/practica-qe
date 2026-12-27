
# Plan de pruebas - TiendaYa

**Responsable:** Aaron Robles  
**Fecha de revisión:** 27/12/2026  
**Proyecto:** Quality Engineering  
**Aplicación:** https://tiendaya-omniqe.netlify.app/  
**Rama:** proyectofinal_aaron

## 1. Objetivo

Evaluar la calidad funcional de TiendaYa mediante el diseño y
ejecución de casos de prueba, identificación de defectos,
documentación de evidencias y automatización de validaciones
con TypeScript.

Adicionalmente, comprobar peticiones HTTP mediante Postman
utilizando una API educativa independiente.

## 2. Alcance

| Módulo | Funcionalidades evaluadas |
|---|---|
| Catálogo | Visualización de productos, precios y botones |
| Búsqueda | Coincidencias, mayúsculas, minúsculas y búsquedas inexistentes |
| Carrito | Agregar, eliminar, cantidad, precio, subtotal y contador |
| Promociones | Aplicación y cálculo del cupón OMNI10 |
| Navegación | Acceso a términos y condiciones |
| Checkout | Campos obligatorios y formato del teléfono |
| Contacto | Validación del correo electrónico |
| TypeScript | Automatización de nombre, correo y teléfono |
| Postman | Peticiones HTTP y aserciones en API educativa |

## 3. Fuera del alcance

No se consideran dentro de este plan:

- Transacciones monetarias reales.
- Procesamiento de tarjetas y pasarelas de pago.
- Facturación electrónica.
- Envíos, entregas y seguimiento de pedidos reales.
- Gestión administrativa, usuarios, roles y permisos.
- Acceso a la base de datos interna de TiendaYa.
- Pruebas de carga, estrés y rendimiento.
- Pruebas de penetración y auditorías de seguridad.
- Compatibilidad exhaustiva entre dispositivos y navegadores.
- Auditorías completas de accesibilidad.
- Modificación y despliegue del código fuente de TiendaYa.

La API JSONPlaceholder es una API educativa independiente,
no corresponde al backend de TiendaYa.

## 4. Estrategia de pruebas

- Pruebas funcionales positivas.
- Pruebas funcionales negativas.
- Pruebas de reglas de negocio.
- Pruebas de navegación.
- Pruebas de validación de formularios.
- Inspección visual y de usabilidad.
- Pruebas unitarias automatizadas con TypeScript.
- Pruebas de API mediante Postman.
- Repruebas y regresión después de corregir defectos.

## 5. Ambiente de pruebas

- Aplicación: TiendaYa.
- Navegador: Brave.
- Sistema operativo: Windows.
- Gestión de defectos: Jira.
- Control de versiones: Git y GitHub.
- Editor de código: Visual Studio Code.
- Automatización: TypeScript y Node.js.
- API educativa: https://jsonplaceholder.typicode.com

## 6. Criterios de entrada

- Aplicación disponible.
- Casos de prueba definidos.
- Datos ficticios de prueba disponibles.
- Acceso a Jira y GitHub.
- Herramientas de ejecución instaladas.

## 7. Criterios de salida

- Casos diseñados y documentados.
- Resultados esperados y obtenidos registrados.
- Defectos identificados y asociados a sus casos.
- Evidencias disponibles.
- Validaciones automatizadas ejecutadas.
- Casos pendientes identificados.
- Documentación actualizada en GitHub.

La finalización de la documentación no implica que todos
los defectos de la aplicación estén solucionados.

## 8. Gestión de defectos

Cada defecto debe contener:

- Identificador.
- Título.
- Módulo afectado.
- Caso de prueba relacionado.
- Ambiente.
- Precondiciones.
- Datos de prueba.
- Pasos de reproducción.
- Resultado actual.
- Resultado esperado.
- Severidad y prioridad.
- Evidencia antes y después de reproducir el defecto.
- Estado de la reprueba después de una corrección.

## 9. Resultados

| Indicador | Cantidad |
|---|---:|
| Casos funcionales diseñados | 14 |
| Casos ejecutados | 12 |
| Casos aprobados | 5 |
| Casos fallidos | 7 |
| Casos pendientes | 2 |
| Defectos documentados en esta entrega | 6 |
| Pruebas unitarias TypeScript | 24 |
| Peticiones Postman | 10 |

## 10. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Aplicación no disponible | Registrar bloqueo y repetir prueba |
| Duplicidad de defectos | Consultar incidencias existentes en Jira |
| Evidencia insuficiente | Capturar el estado anterior y el resultado del fallo |
| Datos residuales | Limpiar el carrito y los filtros antes de cada ejecución |
| Conflictos Git | Trabajar exclusivamente en la carpeta y rama personal |
| Confundir pruebas unitarias con pruebas web | Documentar sus resultados por separado |

## 11. Entregables

- Plan-de-Pruebas.md
- Casos-dePrueba.md
- bugs-jira.md
- coleccion-postman.json
- validaciones.ts
- Evidencias/
- README.md
