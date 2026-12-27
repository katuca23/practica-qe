
# Casos de prueba - TiendaYa

**Responsable:** Aaron Robles  
**Fecha de revisión:** 27/12/2026  
**Ambiente:** Brave, Windows  
**URL:** https://tiendaya-omniqe.netlify.app/

## Resumen

| Diseñados | Ejecutados | PASA | FALLA | Pendientes |
|---:|---:|---:|---:|---:|
| 14 | 12 | 5 | 7 | 2 |

Antes de cada prueba se debe limpiar el carrito y los filtros
cuando corresponda. Utilizar datos ficticios.

## CP-01 - Visualizar catálogo

- **Jira:** [TYO-15](https://omniqe.atlassian.net/browse/TYO-15)
- **Módulo:** Catálogo.
- **Tipo:** Funcional positiva.
- **Prioridad:** Alta.
- **Precondición:** Aplicación disponible y sin filtros.
- **Datos:** Audífonos, mochila, termo, teclado, lámpara y cuaderno.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Abrir TiendaYa | Página disponible |
| 2 | Seleccionar Productos | Catálogo visible |
| 3 | Contar los productos | Se muestran seis productos |
| 4 | Revisar datos de cada producto | Nombre, precio y botón visibles |

**Resultado obtenido:** Se muestran los seis productos.

**Estado:** PASA.

**Evidencia:** Catálogo disponible en TYO-29.

---

## CP-02 - Búsqueda con mayúscula inicial

- **Jira:** [TYO-16](https://omniqe.atlassian.net/browse/TYO-16)
- **Módulo:** Búsqueda.
- **Tipo:** Funcional positiva.
- **Prioridad:** Media.
- **Precondición:** Catálogo abierto.
- **Datos:** Teclado.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Abrir Productos | Buscador disponible |
| 2 | Ingresar Teclado | Texto registrado |
| 3 | Pulsar Buscar | Aparece Teclado mecánico |

**Resultado obtenido:** Se encuentra el producto.

**Estado:** PASA.

**Evidencia:** Resultado registrado en la ejecución preliminar.

---

## CP-03 - Búsqueda en minúsculas

- **Jira:** [TYO-17](https://omniqe.atlassian.net/browse/TYO-17)
- **Módulo:** Búsqueda.
- **Tipo:** Funcional / normalización.
- **Prioridad:** Media.
- **Precondición:** Teclado mecánico disponible.
- **Datos:** teclado y Teclado.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Buscar Teclado | Producto encontrado |
| 2 | Buscar teclado | Mismo producto encontrado |
| 3 | Comparar resultados | No depende de mayúsculas |

**Resultado obtenido:** La búsqueda teclado no devuelve resultados.

**Estado:** FALLA.

**Defecto relacionado:** [TYO-11](https://omniqe.atlassian.net/browse/TYO-11).

No se crea un duplicado ni se afirma que ambos problemas tengan
la misma causa técnica.

---

## CP-04 - Buscar producto inexistente

- **Jira:** [TYO-18](https://omniqe.atlassian.net/browse/TYO-18)
- **Módulo:** Búsqueda.
- **Tipo:** Funcional negativa.
- **Prioridad:** Media.
- **Precondición:** Catálogo disponible.
- **Datos:** producto-inexistente-987.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Ingresar producto inexistente | Entrada registrada |
| 2 | Pulsar Buscar | No aparecen productos |
| 3 | Revisar interfaz | Mensaje de ausencia de resultados |

**Resultado obtenido:** Mensaje correcto.

**Estado:** PASA.

---

## CP-05 - Agregar producto al carrito

- **Jira:** [TYO-19](https://omniqe.atlassian.net/browse/TYO-19)
- **Módulo:** Carrito.
- **Tipo:** Funcional positiva.
- **Prioridad:** Alta.
- **Precondición:** Carrito vacío.
- **Datos:** Audífonos inalámbricos, cantidad 1.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Localizar audífonos | Producto disponible |
| 2 | Pulsar Agregar al carrito | Contador aumenta a 1 |
| 3 | Abrir Carrito | Producto visible con cantidad 1 |

**Resultado obtenido:** Producto agregado correctamente.

**Estado:** PASA.

**Evidencia:** TYO-29.

El precio se evalúa de forma independiente en CP-06.

---

## CP-06 - Verificar precio del producto

- **Jira:** [TYO-20](https://omniqe.atlassian.net/browse/TYO-20)
- **Módulo:** Carrito.
- **Tipo:** Regla de negocio.
- **Prioridad:** Alta.
- **Precondición:** Carrito vacío y sin cupón.
- **Datos:** Audífonos inalámbricos, $25.00, cantidad 1.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Revisar precio en catálogo | $25.00 |
| 2 | Agregar producto | Una unidad registrada |
| 3 | Abrir Carrito | Precio unitario $25.00 |
| 4 | Revisar subtotal | Subtotal $25.00 |

**Resultado obtenido:** Precio y subtotal de $52.00.

**Estado:** FALLA.

**Defecto:** BUG-01 / [TYO-29](https://omniqe.atlassian.net/browse/TYO-29).

**Evidencia:** Capturas del catálogo y carrito adjuntas en Jira.

---

## CP-07 - Modificar cantidad

- **Jira:** [TYO-21](https://omniqe.atlassian.net/browse/TYO-21)
- **Módulo:** Carrito.
- **Tipo:** Cálculo funcional.
- **Prioridad:** Alta.
- **Precondición:** Una unidad de audífonos en el carrito.
- **Datos:** Precio mostrado $52.00; cantidad nueva 2.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Registrar precio unitario mostrado | $52.00 |
| 2 | Cambiar cantidad a 2 | Cantidad actualizada |
| 3 | Revisar subtotal | $104.00 |

**Resultado obtenido:** Subtotal de $104.00.

**Estado:** PASA.

La multiplicación es correcta utilizando el precio mostrado.
El precio base incorrecto se reporta en CP-06.

---

## CP-08 - Validar cupón OMNI10

- **Jira:** [TYO-22](https://omniqe.atlassian.net/browse/TYO-22)
- **Módulo:** Promociones.
- **Tipo:** Regla de negocio.
- **Prioridad:** Alta.
- **Precondición:** Subtotal mostrado $52.00 y envío gratis.
- **Datos:** Cupón OMNI10, descuento anunciado 10%.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Registrar subtotal | $52.00 |
| 2 | Ingresar OMNI10 | Cupón registrado |
| 3 | Pulsar Aplicar | Descuento del 10% |
| 4 | Revisar descuento | $5.20 |
| 5 | Revisar total con envío gratis | $46.80 |

**Resultado obtenido:** Descuento de $0.52 y total de $51.48.

**Estado:** FALLA.

**Defecto:** BUG-02 / [TYO-30](https://omniqe.atlassian.net/browse/TYO-30).

**Evidencia:** Capturas antes y después de aplicar el cupón en Jira.

---

## CP-09 - Eliminar último producto

- **Jira:** [TYO-23](https://omniqe.atlassian.net/browse/TYO-23)
- **Módulo:** Carrito.
- **Tipo:** Consistencia de estado.
- **Prioridad:** Media.
- **Precondición:** Carrito con un solo producto.
- **Datos:** Audífonos, cantidad 1.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Abrir Carrito | Producto visible y contador 1 |
| 2 | Pulsar Quitar | Producto eliminado |
| 3 | Revisar el carrito | Carrito vacío |
| 4 | Revisar contador | Contador 0 |

**Resultado obtenido:** Carrito vacío, pero contador permanece en 1.

**Estado:** FALLA.

**Defecto:** BUG-05 / [TYO-32](https://omniqe.atlassian.net/browse/TYO-32).

**Evidencia:** Capturas del carrito antes y después.

---

## CP-10 - Acceder a términos y condiciones

- **Jira:** [TYO-24](https://omniqe.atlassian.net/browse/TYO-24)
- **Módulo:** Navegación.
- **Tipo:** Funcional.
- **Prioridad:** Media.
- **Precondición:** Página principal disponible.
- **Datos:** Enlace Términos y condiciones.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Ir al pie de página | Enlace visible |
| 2 | Pulsar Términos y condiciones | Se abre la sección |
| 3 | Revisar contenido | Información disponible sin error |

**Resultado obtenido:** Pantalla 404 Página no encontrada.

**Estado:** FALLA.

**Defecto:** BUG-04 / [TYO-31](https://omniqe.atlassian.net/browse/TYO-31).

**Evidencia:** Capturas del enlace y pantalla 404.

---

## CP-11 - Verificar texto del botón

- **Jira:** [TYO-25](https://omniqe.atlassian.net/browse/TYO-25)
- **Módulo:** Catálogo.
- **Tipo:** Inspección visual.
- **Prioridad:** Baja.
- **Precondición:** Catálogo visible.
- **Datos:** Termo de acero.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Abrir Productos | Catálogo disponible |
| 2 | Localizar termo | Producto visible |
| 3 | Revisar botón | Texto Agregar al carrito |
| 4 | Comparar con otros botones | Consistencia ortográfica |

**Resultado obtenido:** Texto Agregar al carito.

**Estado:** FALLA.

**Defecto:** BUG-06 / [TYO-33](https://omniqe.atlassian.net/browse/TYO-33).

**Evidencia:** Captura de la tarjeta del producto.

---

## CP-12 - Checkout con campos vacíos

- **Jira:** [TYO-26](https://omniqe.atlassian.net/browse/TYO-26)
- **Módulo:** Checkout.
- **Tipo:** Funcional negativa.
- **Prioridad:** Alta.
- **Precondición:** Carrito con un producto.
- **Datos:** Campos obligatorios vacíos.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Abrir Carrito | Producto disponible |
| 2 | Continuar al pago simulado | Formulario visible |
| 3 | Dejar campos vacíos | Campos sin completar |
| 4 | Pulsar Pagar | Operación bloqueada y mensajes de error |

**Resultado obtenido:** Pendiente de ejecución.

**Estado:** PENDIENTE.

---

## CP-13 - Teléfono con caracteres inválidos

- **Jira:** [TYO-27](https://omniqe.atlassian.net/browse/TYO-27)
- **Módulo:** Checkout.
- **Tipo:** Funcional negativa.
- **Prioridad:** Alta.
- **Precondición:** Formulario de checkout disponible.
- **Datos:** Teléfono ABC123 y demás campos ficticios válidos.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Abrir checkout | Formulario disponible |
| 2 | Completar los demás campos | Datos registrados |
| 3 | Ingresar ABC123 en teléfono | Dato inválido |
| 4 | Pulsar Pagar | Error de formato y operación bloqueada |

**Resultado obtenido:** Pendiente de ejecución.

**Estado:** PENDIENTE.

---

## CP-14 - Validar correo electrónico inválido

- **Jira:** [TYO-28](https://omniqe.atlassian.net/browse/TYO-28)
- **Módulo:** Contacto.
- **Tipo:** Funcional negativa.
- **Prioridad:** Alta.
- **Precondición:** Formulario de contacto disponible.
- **Datos:**
  - Nombre: Ana Prueba.
  - Correo: .
  - Mensaje: Prueba QA de formato de correo.
  - Correo alternativo: correo-invalido.

| Paso | Acción | Resultado esperado |
|---|---|---|
| 1 | Abrir Contacto | Formulario disponible |
| 2 | Completar nombre y mensaje | Datos registrados |
| 3 | Ingresar únicamente un punto | Correo identificado como inválido |
| 4 | Pulsar Enviar | Se bloquea el envío |
| 5 | Revisar respuesta | Mensaje de error de correo |
| 6 | Repetir con correo-invalido | Mismo rechazo esperado |

**Resultado obtenido:** La aplicación acepta ambos valores y muestra
"¡Gracias! Te responderemos en menos de 24 horas."

**Estado:** FALLA.

**Defecto:** BUG-07 / [TYO-34](https://omniqe.atlassian.net/browse/TYO-34).

**Evidencia:** Capturas antes y después de pulsar Enviar en Jira.

**Automatización relacionada:** C-05 y C-14 en validaciones.ts.

## Conclusión

Se diseñaron 14 casos de prueba, de los cuales 12 fueron
ejecutados, 5 aprobados y 7 fallidos.

CP-12 y CP-13 permanecen pendientes.

Las pruebas unitarias de TypeScript son independientes de la
aplicación web y no implican que los defectos hayan sido corregidos.
