
# Proyecto Final - Quality Engineering | TiendaYa

## Información del proyecto

- **Autor:** Aaron Robles.
- **Aplicación:** TiendaYa - OmniQE.
- **Rama:** proyectofinal_aaron.
- **Fecha de revisión:** 27/12/2026.

## Enlaces

- [Aplicación TiendaYa](https://tiendaya-omniqe.netlify.app/)
- [Proyecto Jira](https://omniqe.atlassian.net/jira/software/projects/TYO/boards/1/backlog)
- [Repositorio GitHub](https://github.com/katuca23/practica-qe)

## Objetivo

Evaluar la calidad funcional de TiendaYa mediante pruebas
manuales, documentación de defectos, pruebas de API y
automatización de validaciones con TypeScript.

## Estructura del proyecto

| Archivo | Descripción |
|---|---|
| Plan-de-Pruebas.md | Objetivos, alcance, exclusiones y estrategia |
| Casos-dePrueba.md | Documentación de 14 casos funcionales |
| bugs-jira.md | Defectos, reproducción, impacto y evidencias |
| coleccion-postman.json | Colección de 10 peticiones HTTP |
| validaciones.ts | Pruebas unitarias automatizadas |
| Evidencias/ | Capturas y resultados de pruebas |

## Herramientas utilizadas

- Jira.
- Git y GitHub.
- Visual Studio Code.
- TypeScript.
- Node.js.
- Postman.
- Brave.

## Resultados de pruebas funcionales

| Indicador | Cantidad |
|---|---:|
| Casos diseñados | 14 |
| Casos ejecutados | 12 |
| Casos aprobados | 5 |
| Casos fallidos | 7 |
| Casos pendientes | 2 |
| Defectos documentados en la entrega | 6 |

Los casos CP-12 y CP-13 permanecen pendientes de ejecución.

## Automatización con TypeScript

Se implementaron validaciones independientes para:

- Nombre.
- Correo electrónico.
- Teléfono.

La automatización contiene 24 casos de prueba:

| Campo | Casos |
|---|---:|
| Nombre | 4 |
| Correo electrónico | 16 |
| Teléfono | 4 |
| Total | 24 |

## Ejecutar las pruebas automatizadas

Con Node.js 24:

    node validaciones.ts

Alternativamente:

    npx tsx validaciones.ts

### Resultado esperado

    Total de pruebas: 24
    Pruebas aprobadas: 24
    Pruebas fallidas: 0

Cada caso compara el resultado esperado con el obtenido y
determina automáticamente si la prueba pasa o falla.

## Correcciones de la revisión

- Se especificaron las exclusiones del plan de pruebas.
- Se detallaron los pasos y resultados de los casos.
- Se documentaron las evidencias antes y después de reproducir
  los defectos en Jira.
- Se agregó la validación explícita del correo con un punto.
- Se incorporaron pruebas negativas y positivas adicionales.
- Se relacionó el defecto TYO-34 con el caso TYO-28.

## Defecto de validación de correo

El formulario de contacto de TiendaYa permite enviar un punto
como dirección de correo electrónico.

El defecto está documentado en:

[TYO-34](https://omniqe.atlassian.net/browse/TYO-34)

La prueba unitaria C-05 verifica que el punto sea rechazado.
Si el resultado obtenido es false y el esperado es false,
la prueba obtiene PASA.

Las pruebas TypeScript no modifican el sitio web desplegado.

## Postman

La colección contiene 10 peticiones HTTP con pruebas automatizadas.

Métodos utilizados:

- GET.
- POST.
- PUT.
- DELETE.

### Variable baseUrl

    https://jsonplaceholder.typicode.com

JSONPlaceholder es una API educativa independiente que simula
operaciones HTTP. No corresponde al backend de TiendaYa.

### Ejecución

1. Abrir Postman.
2. Seleccionar Import.
3. Importar coleccion-postman.json.
4. Revisar la variable baseUrl.
5. Ejecutar Run Collection.
6. Revisar los resultados de las aserciones.

La colección se conserva sin cambios en esta revisión.

## Gestión de defectos

Los defectos se registraron en Jira utilizando:

- Identificador y descripción.
- Caso de prueba relacionado.
- Ambiente.
- Precondiciones.
- Datos de prueba.
- Pasos de reproducción.
- Resultado esperado y obtenido.
- Severidad y prioridad propuestas.
- Evidencias.
- Estado de reprueba.

## Conclusiones

Las pruebas permitieron identificar problemas funcionales y
visuales relacionados con precios, descuentos, navegación,
carrito y validación de correo electrónico.

La automatización permite repetir las validaciones y detectar
regresiones en las funciones probadas.

La corrección de los defectos del sitio web requiere cambios
en la aplicación y una posterior reprueba funcional.
