# Reporte de defectos — TiendaYa

Responsable: Aaron Robles. Proyecto Jira: TiendaYaOmni (TYO). Fecha: 20/12/2026. Cinco defectos nuevos confirmados directamente en la tienda; severidades propuestas en el informe. El campo prioridad de Jira permanece en su valor por defecto (Medium).

## BUG-01 — Precio incorrecto de audífonos en carrito

- Jira: [TYO-29](https://omniqe.atlassian.net/browse/TYO-29).
- Caso asociado: CP-06.
- Severidad propuesta: Alta.
- Precondición: aplicación disponible.
- Pasos: Catálogo $25.00; agregar audífonos y abrir carrito.
- Resultado esperado: El precio debe mantenerse en $25.00.
- Resultado obtenido: El precio cambia a $52.00.
- Impacto: Precio diferente al anunciado.
- Estado: Abierto, sin resolver.

### Evidencia

![BUG-01-catalogo.png](Evidencias/BUG-01-catalogo.png)

![BUG-01-carrito.png](Evidencias/BUG-01-carrito.png)

## BUG-02 — Cupón OMNI10 aplica 1%

- Jira: [TYO-30](https://omniqe.atlassian.net/browse/TYO-30).
- Caso asociado: CP-08.
- Severidad propuesta: Alta.
- Precondición: aplicación disponible.
- Pasos: Agregar audífonos; abrir carrito; introducir OMNI10; aplicar.
- Resultado esperado: 10% de $52: $5.20.
- Resultado obtenido: $0.52 y total $51.48.
- Impacto: No se recibe la promoción publicada.
- Estado: Abierto, sin resolver.

### Evidencia

![BUG-02-cupon.png](Evidencias/BUG-02-cupon.png)

## BUG-04 — Términos y condiciones muestra 404

- Jira: [TYO-31](https://omniqe.atlassian.net/browse/TYO-31).
- Caso asociado: CP-10.
- Severidad propuesta: Media.
- Precondición: aplicación disponible.
- Pasos: Abrir TiendaYa; pulsar Términos y condiciones en el pie.
- Resultado esperado: Contenido accesible.
- Resultado obtenido: 404 Página no encontrada.
- Impacto: El contenido no se puede consultar.
- Estado: Abierto, sin resolver.

### Evidencia

![BUG-04-terminos.png](Evidencias/BUG-04-terminos.png)

## BUG-05 — Contador del carrito desactualizado

- Jira: [TYO-32](https://omniqe.atlassian.net/browse/TYO-32).
- Caso asociado: CP-09.
- Severidad propuesta: Media.
- Precondición: aplicación disponible.
- Pasos: Agregar un producto; abrir carrito; quitar último producto.
- Resultado esperado: Carrito vacío y contador 0.
- Resultado obtenido: Carrito vacío con contador 1.
- Impacto: Información inconsistente.
- Estado: Abierto, sin resolver.

### Evidencia

![BUG-05-contador.png](Evidencias/BUG-05-contador.png)

## BUG-06 — Error ortográfico en botón del termo

- Jira: [TYO-33](https://omniqe.atlassian.net/browse/TYO-33).
- Caso asociado: CP-11.
- Severidad propuesta: Baja.
- Precondición: aplicación disponible.
- Pasos: Abrir catálogo; localizar Termo de acero; revisar botón.
- Resultado esperado: Agregar al carrito.
- Resultado obtenido: Agregar al carito.
- Impacto: Afecta consistencia de la interfaz.
- Estado: Abierto, sin resolver.

### Evidencia

![BUG-01-catalogo.png](Evidencias/BUG-01-catalogo.png)

## Hallazgo relacionado no duplicado

La búsqueda con minúsculas falla mientras que «Teclado» devuelve resultados (CP-03). El proyecto ya contiene una incidencia sobre búsqueda ([TYO-11](https://omniqe.atlassian.net/browse/TYO-11)), por lo que no se creó un bug nuevo para ese hallazgo.

## Resumen

| Severidad propuesta | Cantidad |
|---|---:|
| Alta | 2 |
| Media | 2 |
| Baja | 1 |
| Total | 5 |
