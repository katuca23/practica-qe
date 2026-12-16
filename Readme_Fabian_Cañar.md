# practica-qe
Practica para la Academia de Aprendiendo Git - Fabian Cañar

## API probada
- **API:** JSONPlaceholder 
- **Colección:** `Práctica APIs · Solución` (`Práctica APIs · Solución.postman_collection.json`)
- **Peticiones incluidas (8):**
  1. `GET` — **1. Listar usuarios** (`/users`)
  2. `GET` — **2. Consultar el usuario 1** (`/users/1`)
  3. `GET` — **3. Usuario que no existe (para el 404)**
  4. `POST` — **4. Crear un post** (`/posts`)
  5. `GET` — **5. Consultar post creado**
  6. `GET` — **5. Peticion obtener todos lo post del usuario userId1** (`/posts?userId=1`)
  7. `PUT` — **6 Se Actualizar el Titulo** (`/posts/1`)
  8. `DELETE` — **7 Eliminar el registro 1** (`/posts/1`)
  9. `GET` — **Latitud** (`/users/1` — validación de `address.geo.lat`)

## Cómo ejecutar la colección
1. **Respuesta y resultados (Test Results):**
- **Estado: 200 OK (tiempo de respuesta: 225 ms, tamaño: 1.21 KB).**
- **Resultado del test: PASSED — El nombre es Leanne Graham (1/1 prueba aprobada).**
2. **Usuario que no existe (para el 404)**
- **Script (After response): Valida que la respuesta devuelva código 404 ("No existe el usuario (404)").**
- **Resultado: Respuesta 404 Not Found (229 ms, 909 B) con el test marcado como PASSED.**
3. **Crear un post**
- **Script (After response): Verifica que el estado sea 201 ("Se creó (201)") y que el campo title devuelto coincida con "Mi primer post" ("Devuelve el mismo título").**
- **Resultado: Respuesta 201 Created (318 ms, 1.08 KB) mostrando en el Body JSON el nuevo recurso creado con "id": 101, "title": "Mi primer post", "body": "Hola desde OmniQE" y "userId": 1.**
4. **Consultar post creado**
- **Script (After response): Comprueba que el estado sea 200 ("El estado es 200").**
- **Resultado: Respuesta 200 OK (76 ms, 1.08 KB) con el test PASSED ("El estado es 200").**
5. **Peticion obtener todos lo post del usuario userId1**
- **Script (After response): Valida que el estado sea 200 y recorre cada elemento con .forEach(...) para verificar que todos tengan "userId": 1 ("Todos son del usuario 1").**
- **Resultado: Respuesta 200 OK (78 ms, 1.86 KB) mostrando en el Body el arreglo JSON con los posts filtrados del usuario 1.**
6. **Se Actualizar el Titulo**
- **Script (After response): Verifica el estado 200 ("El estado es 200") y comprueba que title en la respuesta sea "Título editado" ("El título cambió").**
- **Resultado: Respuesta 200 OK (175 ms, 975 B) con ambos tests en PASSED.**
7. **Eliminar el registro 1**
- **Script (After response): Verifica que el estado sea 200 ("El estado es 200").**
- **Resultado: Respuesta 200 OK (115 ms, 898 B) con el test PASSED ("El estado es 200").**
8. **Latitud**
- **Script (After response): Valida el estado 200, extrae address.geo.lat, lo imprime en consola (console.log) y verifica que sea una cadena no vacía con formato numérico válido ("Estado 200 y latitud válida del usuario").**
- **Resultado: Respuesta 200 OK (74 ms, 1.22 KB) mostrando en el Body los datos del usuario 1 (Leanne Graham).**


## Resultados de pruebas
- **Tests ejecutados:** Todos
- **Tests aprobados:** 9/10
- **Tests fallidos:** 1