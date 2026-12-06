# API REST · Canchas-Sauces

Servicio backend desarrollado en **NestJS** y **Prisma 7** (SQLite) para la gestión y reserva por horas de canchas deportivas.

## Requisitos previos

* Node.js (v18 o superior)
* npm

## Instalación y ejecución

1. Clonar el repositorio e instalar dependencias:
   ```bash
   npm install
## pasos para iniciar el proyecto

para  para instalar dependencias (npm install), preparar la base de datos (npx prisma migrate dev y npx prisma db seed) y arrancar el servidor (npm run start:dev). 


## Tabla de diseño · API Canchas-Sauces

| # | Operación | Método y ruta | Éxito: código y cuerpo |
| :--- | :--- | :--- | :--- |
| **1** | Listar las canchas de fútbol | `GET /canchas?deporte=futbol` | **200 OK** · Arreglo JSON `[ { "id": 1, "nombre": "Cancha sintética 1", "deporte": "futbol", "precioPorHora": 25 }, ... ]` |
| **2** | Ver la cancha 2 | `GET /canchas/2` | **200 OK** · Objeto JSON `{ "id": 2, "nombre": "Cancha sintética 2", "deporte": "futbol", "precioPorHora": 25 }` |
| **3** | Ver las reservas de la cancha 1 el 28 de noviembre de 2026 | `GET /canchas/1/reservas?fecha=2026-11-28` | **200 OK** · Arreglo JSON con las reservas de la cancha 1 en esa fecha `[ { "id": 1, "canchaId": 1, "cliente": "Liga barrial Sauces", ... } ]` |
| **4** | Reservar la cancha 1 | `POST /canchas/1/reservas` | **201 Created** (con cabecera `Location: /reservas/{id}`) · Objeto JSON con la reserva creada incluyendo su `id` asignado |
| **5** | Ver la reserva 5 | `GET /reservas/5` | **200 OK** · Objeto JSON con los detalles de la reserva con `id: 5` |
| **6** | Cambiar la hora de inicio de la reserva 5 | `PATCH /reservas/5` | **200 OK** · Objeto JSON de la reserva 5 actualizada con la nueva `horaInicio` |
| **7** | Cancelar la reserva 5 | `DELETE /reservas/5` | **204 No Content** · Cuerpo vacío |

---
## uso de IA 
## Declaración de uso de IA

*Referencia de originalidad: máximo 30 % de contenido posiblemente generado por IA y 10 % de similitud.*

| Herramienta | Para qué la usaron | Qué verificaron ustedes |
| :--- | :--- | :--- |
| **ChatGPT** | Como apoyo para validar el diseño REST y la correcta asignación de los códigos de estado HTTP. | Con la información brindada, se verificó la coherencia en la respuesta de cada código de estado ejecutando pruebas reales en Postman. |

### Tabla de consultas

| # | Consulta o prompt | Objetivo | Qué obtuvieron y qué hicieron con eso |
| :--- | :--- | :--- | :--- |
| **1** | Se presentaron errores de compilación y se adjuntó una captura de pantalla con el prompt: *"Explícame paso a paso qué estoy haciendo mal y qué debo corregir"*. | Configurar correctamente la estructura de `tsconfig.json`, `tsconfig.build.json` y `nest-cli.json`. | Se obtuvo de manera adecuada la ruta de compilación y el `entryFile`, verificando con el comando `npm run start:dev` en la terminal que el servidor levantara limpiamente el proyecto. |
| **2** | *"Generación de los casos de prueba y peticiones"* | Comprobar el funcionamiento adecuado de todos los endpoints antes de generar el documento solicitado. | Se obtuvieron los ejemplos de peticiones y se ejecutaron todas las pruebas correspondientes en Postman para validar las respuestas de éxito y error. |
