# Casos de prueba — TiendaYa

Responsable: Aaron Robles. Los 14 casos están registrados en Jira como tareas (no existe tipo Test en el proyecto). Los resultados observados proceden de la revisión preliminar del sitio; CP-12 a CP-14 aún requieren ejecución.

| ID | Jira | Módulo | Caso | Esperado | Observado | Estado |
|---|---|---|---|---|---|---|
| CP-01 | [TYO-15](https://omniqe.atlassian.net/browse/TYO-15) | Catálogo | Visualizar productos | Se muestran los seis productos. | Se muestran los seis productos. | PASA |
| CP-02 | [TYO-16](https://omniqe.atlassian.net/browse/TYO-16) | Búsqueda | Buscar Teclado | Aparece Teclado mecánico. | Producto encontrado. | PASA |
| CP-03 | [TYO-17](https://omniqe.atlassian.net/browse/TYO-17) | Búsqueda | Buscar teclado en minúsculas | Aparece Teclado mecánico. | No se encontraron productos. | FALLA |
| CP-04 | [TYO-18](https://omniqe.atlassian.net/browse/TYO-18) | Búsqueda | Buscar producto inexistente | Mensaje sin resultados. | Mensaje correcto. | PASA |
| CP-05 | [TYO-19](https://omniqe.atlassian.net/browse/TYO-19) | Carrito | Agregar audífonos | El producto aparece. | Producto agregado. | PASA |
| CP-06 | [TYO-20](https://omniqe.atlassian.net/browse/TYO-20) | Carrito | Comparar precio de audífonos | $25.00. | $52.00. | FALLA |
| CP-07 | [TYO-21](https://omniqe.atlassian.net/browse/TYO-21) | Carrito | Cambiar cantidad a 2 | Subtotal es el doble del precio unitario mostrado. | $104 con precio unitario mostrado de $52. | PASA |
| CP-08 | [TYO-22](https://omniqe.atlassian.net/browse/TYO-22) | Cupones | Aplicar OMNI10 | 10%: $5.20 sobre $52. | $0.52 (1%). | FALLA |
| CP-09 | [TYO-23](https://omniqe.atlassian.net/browse/TYO-23) | Carrito | Eliminar último producto | Carrito vacío y contador 0. | Carrito vacío con contador 1. | FALLA |
| CP-10 | [TYO-24](https://omniqe.atlassian.net/browse/TYO-24) | Navegación | Abrir términos y condiciones | Se muestra contenido. | 404 Página no encontrada. | FALLA |
| CP-11 | [TYO-25](https://omniqe.atlassian.net/browse/TYO-25) | Interfaz | Revisar botón del termo | Agregar al carrito. | Agregar al carito. | FALLA |
| CP-12 | [TYO-26](https://omniqe.atlassian.net/browse/TYO-26) | Pago | Pagar con campos vacíos | Bloquea operación y señala campos obligatorios. | Pendiente de ejecución. | PENDIENTE |
| CP-13 | [TYO-27](https://omniqe.atlassian.net/browse/TYO-27) | Pago | Introducir teléfono con letras | Rechaza teléfono inválido. | Pendiente de ejecución. | PENDIENTE |
| CP-14 | [TYO-28](https://omniqe.atlassian.net/browse/TYO-28) | Contacto | Enviar contacto con correo inválido | Rechaza correo inválido. | Pendiente de ejecución. | PENDIENTE |

## Resumen de ejecución preliminar

- Diseñados y registrados: 14.
- Ejecutados: 11 (5 pasan, 6 fallan); pendientes: 3.

## Procedimiento individual

### CP-01 — Visualizar productos

- Jira: [TYO-15](https://omniqe.atlassian.net/browse/TYO-15).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Abrir TiendaYa y revisar nombres, precios y descripción de las tarjetas.
- Esperado: Se muestran los seis productos.
- Obtenido: Se muestran los seis productos.
- Estado: **PASA**.

### CP-02 — Buscar Teclado

- Jira: [TYO-16](https://omniqe.atlassian.net/browse/TYO-16).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Escribir Teclado y pulsar Buscar.
- Esperado: Aparece Teclado mecánico.
- Obtenido: Producto encontrado.
- Estado: **PASA**.

### CP-03 — Buscar teclado en minúsculas

- Jira: [TYO-17](https://omniqe.atlassian.net/browse/TYO-17).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Escribir teclado y pulsar Buscar.
- Esperado: Aparece Teclado mecánico.
- Obtenido: No se encontraron productos.
- Estado: **FALLA**.

### CP-04 — Buscar producto inexistente

- Jira: [TYO-18](https://omniqe.atlassian.net/browse/TYO-18).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Escribir producto-inexistente-987 y pulsar Buscar.
- Esperado: Mensaje sin resultados.
- Obtenido: Mensaje correcto.
- Estado: **PASA**.

### CP-05 — Agregar audífonos

- Jira: [TYO-19](https://omniqe.atlassian.net/browse/TYO-19).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Con carrito vacío, agregar los audífonos y abrir el carrito.
- Esperado: El producto aparece.
- Obtenido: Producto agregado.
- Estado: **PASA**.

### CP-06 — Comparar precio de audífonos

- Jira: [TYO-20](https://omniqe.atlassian.net/browse/TYO-20).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Ver precio en catálogo, agregar y comparar en el carrito.
- Esperado: $25.00.
- Obtenido: $52.00.
- Estado: **FALLA**.

### CP-07 — Cambiar cantidad a 2

- Jira: [TYO-21](https://omniqe.atlassian.net/browse/TYO-21).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Abrir carrito con audífonos y cambiar cantidad a 2.
- Esperado: Subtotal es el doble del precio unitario mostrado.
- Obtenido: $104 con precio unitario mostrado de $52.
- Estado: **PASA**.

### CP-08 — Aplicar OMNI10

- Jira: [TYO-22](https://omniqe.atlassian.net/browse/TYO-22).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Con audífonos en carrito, aplicar OMNI10 y comprobar descuento.
- Esperado: 10%: $5.20 sobre $52.
- Obtenido: $0.52 (1%).
- Estado: **FALLA**.

### CP-09 — Eliminar último producto

- Jira: [TYO-23](https://omniqe.atlassian.net/browse/TYO-23).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Abrir carrito con un producto; pulsar Quitar y revisar contador.
- Esperado: Carrito vacío y contador 0.
- Obtenido: Carrito vacío con contador 1.
- Estado: **FALLA**.

### CP-10 — Abrir términos y condiciones

- Jira: [TYO-24](https://omniqe.atlassian.net/browse/TYO-24).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Pulsar enlace en footer.
- Esperado: Se muestra contenido.
- Obtenido: 404 Página no encontrada.
- Estado: **FALLA**.

### CP-11 — Revisar botón del termo

- Jira: [TYO-25](https://omniqe.atlassian.net/browse/TYO-25).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Localizar Termo de acero; revisar botón.
- Esperado: Agregar al carrito.
- Obtenido: Agregar al carito.
- Estado: **FALLA**.

### CP-12 — Pagar con campos vacíos

- Jira: [TYO-26](https://omniqe.atlassian.net/browse/TYO-26).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Agregar producto, continuar al pago, dejar campos vacíos y pulsar Pagar.
- Esperado: Bloquea operación y señala campos obligatorios.
- Obtenido: Pendiente de ejecución.
- Estado: **PENDIENTE**.

### CP-13 — Introducir teléfono con letras

- Jira: [TYO-27](https://omniqe.atlassian.net/browse/TYO-27).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Continuar al pago; completar demás campos con datos ficticios; introducir ABC123 y pulsar Pagar.
- Esperado: Rechaza teléfono inválido.
- Obtenido: Pendiente de ejecución.
- Estado: **PENDIENTE**.

### CP-14 — Enviar contacto con correo inválido

- Jira: [TYO-28](https://omniqe.atlassian.net/browse/TYO-28).
- Precondición: sitio disponible; carrito vacío al iniciar pruebas de alta cuando corresponda.
- Pasos: Entrar en Contacto; completar nombre y mensaje ficticios; introducir correo-invalido y pulsar Enviar.
- Esperado: Rechaza correo inválido.
- Obtenido: Pendiente de ejecución.
- Estado: **PENDIENTE**.

## Trazabilidad de defectos

CP-06 → [TYO-29](https://omniqe.atlassian.net/browse/TYO-29); CP-08 → [TYO-30](https://omniqe.atlassian.net/browse/TYO-30); CP-10 → [TYO-31](https://omniqe.atlassian.net/browse/TYO-31); CP-09 → [TYO-32](https://omniqe.atlassian.net/browse/TYO-32); CP-11 → [TYO-33](https://omniqe.atlassian.net/browse/TYO-33). CP-03 se asocia a la incidencia previa de búsqueda [TYO-11](https://omniqe.atlassian.net/browse/TYO-11) como referencia relacionada, sin crear otro bug potencialmente duplicado.
