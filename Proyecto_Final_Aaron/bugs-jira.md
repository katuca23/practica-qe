
# Reporte de defectos - TiendaYa

**Responsable:** Aaron Robles  
**Proyecto Jira:** TiendaYaOmni (TYO)  
**Fecha de revisión:** 27/12/2026  
**Ambiente:** Brave, Windows  
**URL:** https://tiendaya-omniqe.netlify.app/

## Resumen de defectos

| Bug | Jira | Caso | Severidad propuesta |
|---|---|---|---|
| BUG-01 | TYO-29 | CP-06 | Alta |
| BUG-02 | TYO-30 | CP-08 | Alta |
| BUG-04 | TYO-31 | CP-10 | Media |
| BUG-05 | TYO-32 | CP-09 | Media |
| BUG-06 | TYO-33 | CP-11 | Baja |
| BUG-07 | TYO-34 | CP-14 | Media |

Se conserva la numeración original para mantener trazabilidad.

---

## BUG-01 - Precio incorrecto en carrito

**Jira:** [TYO-29](https://omniqe.atlassian.net/browse/TYO-29)  
**Caso relacionado:** CP-06 / TYO-20.  
**Módulo:** Carrito.  
**Severidad propuesta:** Alta.  
**Prioridad propuesta:** Alta.  
**Estado:** Abierto, sin corrección verificada.

### Precondiciones

Carrito vacío y catálogo disponible, sin cupón aplicado.

### Datos de prueba

Audífonos inalámbricos.
Precio de catálogo: $25.00.
Cantidad: 1.

### Pasos de reproducción

1. Abrir Productos.
2. Localizar Audífonos inalámbricos.
3. Registrar el precio mostrado.
4. Agregar el producto al carrito.
5. Abrir Carrito.
6. Comparar precio unitario y subtotal.

### Antes del defecto

El catálogo muestra un precio de $25.00.

### Después de reproducir el defecto

El carrito muestra $52.00.

### Resultado esperado

El precio unitario y subtotal deben ser $25.00.

### Impacto

Diferencia de $27.00 respecto al precio anunciado.

### Evidencias

Consultar las capturas de catálogo y carrito adjuntas en
[TYO-29](https://omniqe.atlassian.net/browse/TYO-29).

### Reprueba después de corrección

Pendiente de una corrección desplegada.

---

## BUG-02 - Descuento incorrecto del cupón OMNI10

**Jira:** [TYO-30](https://omniqe.atlassian.net/browse/TYO-30)  
**Caso relacionado:** CP-08 / TYO-22.  
**Módulo:** Promociones.  
**Severidad propuesta:** Alta.  
**Prioridad propuesta:** Alta.  
**Estado:** Abierto, sin corrección verificada.

### Precondiciones

Carrito con una unidad de audífonos, subtotal mostrado de $52.00,
envío gratis y sin cupón.

### Datos de prueba

Cupón OMNI10, descuento anunciado del 10%.

### Pasos de reproducción

1. Abrir Carrito.
2. Registrar subtotal y total.
3. Introducir OMNI10.
4. Pulsar Aplicar.
5. Revisar descuento y precio final.

### Antes del defecto

Subtotal y total de $52.00.

### Después de reproducir el defecto

Descuento de $0.52 y total de $51.48.

El descuento aplicado equivale al 1%, aunque el mensaje indica 10%.

### Resultado esperado

Descuento de $5.20 y total de $46.80, con envío gratis.

### Impacto

El descuento aplicado es $4.68 menor al anunciado.

### Evidencias

Capturas antes y después de aplicar el cupón en
[TYO-30](https://omniqe.atlassian.net/browse/TYO-30).

### Reprueba después de corrección

Pendiente.

---

## BUG-04 - Términos y condiciones no disponible

**Jira:** [TYO-31](https://omniqe.atlassian.net/browse/TYO-31)  
**Caso relacionado:** CP-10 / TYO-24.  
**Módulo:** Navegación.  
**Severidad propuesta:** Media.  
**Prioridad propuesta:** Media.  
**Estado:** Abierto, sin corrección verificada.

### Precondiciones

Página principal y pie de página disponibles.

### Datos de prueba

Enlace Términos y condiciones.

### Pasos de reproducción

1. Abrir TiendaYa.
2. Ir al pie de página.
3. Pulsar Términos y condiciones.
4. Revisar pantalla de destino.

### Antes del defecto

Enlace visible en el pie de página.

### Después de reproducir el defecto

La interfaz muestra 404 Página no encontrada.

No se ha verificado un código HTTP 404.

### Resultado esperado

Visualizar los términos y condiciones sin errores.

### Impacto

El usuario no puede consultar las condiciones de la tienda.

### Evidencias

Capturas del enlace y pantalla 404 en
[TYO-31](https://omniqe.atlassian.net/browse/TYO-31).

### Reprueba después de corrección

Pendiente.

---

## BUG-05 - Contador del carrito desactualizado

**Jira:** [TYO-32](https://omniqe.atlassian.net/browse/TYO-32)  
**Caso relacionado:** CP-09 / TYO-23.  
**Módulo:** Carrito.  
**Severidad propuesta:** Media.  
**Prioridad propuesta:** Media.  
**Estado:** Abierto, sin corrección verificada.

### Precondiciones

Carrito con un único producto.

### Datos de prueba

Audífonos inalámbricos, cantidad 1.

### Pasos de reproducción

1. Agregar una unidad de un producto.
2. Abrir Carrito.
3. Verificar el contador inicial.
4. Pulsar Quitar.
5. Revisar el contador del encabezado.

### Antes del defecto

Carrito con un producto y contador 1.

### Después de reproducir el defecto

Carrito vacío, pero el contador permanece en 1.

### Resultado esperado

Carrito vacío y contador actualizado a 0.

### Impacto

Información inconsistente para el usuario.

### Evidencias

Capturas antes y después de eliminar el producto en
[TYO-32](https://omniqe.atlassian.net/browse/TYO-32).

### Reprueba después de corrección

Pendiente.

---

## BUG-06 - Error ortográfico en botón del producto

**Jira:** [TYO-33](https://omniqe.atlassian.net/browse/TYO-33)  
**Caso relacionado:** CP-11 / TYO-25.  
**Módulo:** Catálogo.  
**Severidad propuesta:** Baja.  
**Prioridad propuesta:** Baja.  
**Estado:** Abierto, sin corrección verificada.

### Precondiciones

Catálogo disponible.

### Datos de prueba

Termo de acero.

### Pasos de reproducción

1. Abrir Productos.
2. Localizar Termo de acero.
3. Revisar el texto de su botón.
4. Comparar con los demás productos.

### Resultado actual

El botón contiene el texto "Agregar al carito".

### Resultado esperado

El botón debe decir "Agregar al carrito".

### Impacto

Inconsistencia ortográfica e imagen poco profesional.

### Evidencias

Captura directa del defecto visual en
[TYO-33](https://omniqe.atlassian.net/browse/TYO-33).

Es un defecto estático, por lo que no requiere un cambio de estado
para demostrarlo.

### Reprueba después de corrección

Pendiente.

---

## BUG-07 - El formulario acepta un punto como correo válido

**Jira:** [TYO-34](https://omniqe.atlassian.net/browse/TYO-34)  
**Caso relacionado:** CP-14 / TYO-28.  
**Módulo:** Contacto.  
**Severidad propuesta:** Media.  
**Prioridad propuesta:** Media.  
**Estado:** Abierto, sin corrección verificada.

### Descripción

El formulario permite enviar información ingresando únicamente
un punto en el campo de correo electrónico.

### Precondiciones

Formulario Contacto disponible y datos ficticios definidos.

### Datos de prueba

- Nombre: Ana Prueba.
- Correo: .
- Mensaje: Prueba QA de formato de correo.
- Entrada alternativa: correo-invalido.

### Pasos de reproducción

1. Abrir TiendaYa.
2. Seleccionar Contacto.
3. Completar el nombre.
4. Ingresar únicamente un punto en Correo electrónico.
5. Completar el mensaje.
6. Pulsar Enviar.
7. Observar la respuesta del sistema.
8. Repetir con correo-invalido.

### Antes del defecto

El campo contiene exclusivamente un punto.

### Después de reproducir el defecto

El sistema muestra:

"¡Gracias! Te responderemos en menos de 24 horas."

### Resultado esperado

- Rechazar el correo inválido.
- Mostrar un mensaje de validación.
- Impedir el envío.
- No presentar una confirmación de éxito.

### Impacto

Se acepta información de contacto inválida y se comunica al
usuario una confirmación incorrecta.

### Evidencias

- Captura 1: formulario con un punto antes de pulsar Enviar.
- Captura 2: confirmación de éxito después de pulsar Enviar.

Ambas capturas están adjuntas en
[TYO-34](https://omniqe.atlassian.net/browse/TYO-34).

### Validación automatizada

El archivo validaciones.ts contiene los casos C-05 y C-14.

| Entrada | Resultado esperado de la función |
|---|---|
| . | false |
| correo-invalido | false |
| ana@correo.com | true |

La validación unitaria rechaza correctamente los datos inválidos.
Esto no significa que la aplicación desplegada esté corregida.

### Reprueba después de corrección

Pendiente de que el equipo de desarrollo implemente la validación
en la aplicación web.

---

## Hallazgo adicional de búsqueda

CP-03 presenta un fallo relacionado con búsquedas en minúsculas.

Referencia existente: [TYO-11](https://omniqe.atlassian.net/browse/TYO-11).

No se creó un defecto duplicado debido a que existe una incidencia
relacionada. La causa técnica común no está confirmada.

## Conclusión

Los defectos se documentaron mediante pasos reproducibles,
resultados actuales y esperados, impacto y evidencias en Jira.

Las capturas posteriores corresponden a la reproducción del fallo,
no a una corrección implementada.
