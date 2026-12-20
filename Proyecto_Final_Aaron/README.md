# Proyecto final — Quality Engineering: TiendaYa

**Autor:** Aaron Robles · **Rama:** proyectofinal_aaron · **Fecha:** 20/12/2026

- Aplicación: https://tiendaya-omniqe.netlify.app/
- Jira: https://omniqe.atlassian.net/jira/software/projects/TYO/boards/1/backlog
- Repositorio: https://github.com/katuca23/practica-qe

## Objetivo

Evaluar funcionalmente la tienda educativa, documentar defectos, comprobar la API de práctica mediante Postman y automatizar tres validaciones mediante TypeScript.

## Entregables

- [Plan de pruebas](Plan-de-Pruebas.md).
- [Casos de prueba](Casos-dePrueba.md).
- [Reporte de bugs](bugs-jira.md).
- [Colección Postman](coleccion-postman.json).
- [Validaciones TypeScript](validaciones.ts).
- [Evidencias de los defectos](Evidencias/).

Se conservó la carpeta personal Proyecto_Final_Aaron indicada por el autor; la consigna original usa proyecto-final. Confirmar con la docente la nomenclatura antes de la entrega.

## Resultados y trazabilidad

| Indicador | Resultado |
|---|---:|
| Casos registrados en Jira (TYO-15 a TYO-28) | 14 |
| Ejecutados en revisión preliminar | 11 |
| Aprobados | 5 |
| Fallidos | 6 |
| Pendientes de ejecución | 3 |
| Bugs nuevos en Jira (TYO-29 a TYO-33) | 5 |
| Capturas de evidencia | 5 |
| Peticiones Postman con tests | 10 |
| Casos automatizados en TypeScript | 12 aprobados de 12 (Node.js 24) |

Las 19 incidencias se asignaron a Aaron Robles. Se evitó duplicar una incidencia existente de búsqueda. Los estados y resultados se consignan en los documentos; no se presentan las pruebas pendientes como ejecutadas.

## Postman

1. Abrir Postman → Import.
2. Seleccionar coleccion-postman.json.
3. Revisar la variable baseUrl: https://jsonplaceholder.typicode.com
4. Verificar Scripts → Post-response de cada petición.
5. Ejecutar la colección (Run collection), revisar Test Results y guardar captura real.
6. Exportar como Collection v2.1 si se modifica.

JSONPlaceholder simula POST, PUT y DELETE sin persistencia real; por eso GET /posts/101 espera 404 y GET /posts/1 tras DELETE espera 200. La colección está preparada; la ejecución final en Postman está pendiente.

## TypeScript

Requisitos: Node.js y npm. Desde esta carpeta:

```sh
npx tsx validaciones.ts
```

También se puede ejecutar con Node.js 24:

```sh
node validaciones.ts
```

Las funciones validan nombre, correo y teléfono. El teléfono de diez dígitos es una regla propuesta para la práctica; son pruebas unitarias independientes de la interfaz web. El resultado PASA/FALLA compara esperado con obtenido, incluso para entradas inválidas.

## Conclusiones

La revisión detectó inconsistencias de precios, descuento, navegación, contador e interfaz. La automatización y los casos negativos permiten documentar los resultados de manera reproducible y mantener trazabilidad. Falta ejecutar las pruebas de formulario pendientes y registrar los resultados reales del runner Postman antes de entregar.

## Entrega

Subir solamente esta carpeta a la rama personal; solicitar revisión de katuca23 mediante PR hacia main y no fusionarlo por cuenta propia.
