# Lab 6 - Chat Web

## Descripción

Este proyecto consiste en la implementación de un chat web utilizando JavaScript puro, HTML y CSS, el cual se conecta a un servidor externo mediante un proxy en Go.

El chat permite a múltiples usuarios enviar y visualizar mensajes en tiempo real.

---

## Tecnologías utilizadas

* HTML
* CSS
* JavaScript (Vanilla)
* Go (backend proxy)
* Fetch API

---

## Funcionalidades implementadas

### 1. Interfaz de usuario

* Diseño tipo chat moderno con tema oscuro
* Header superior con el nombre del chat
* Input de mensajes fijo en la parte inferior
* Mensajes alineados tipo aplicación de mensajería:

  * Propios a la derecha
  * De otros usuarios a la izquierda

---

### 2. Envío de mensajes

* Envío de mensajes mediante la tecla Enter
* Límite de 140 caracteres por mensaje
* Contador visual de caracteres en tiempo real
* Validación para evitar mensajes vacíos

---

### 3. Manejo de usuarios

* Solicitud de nombre de usuario al ingresar
* Persistencia del usuario mediante localStorage
* Visualización del nombre del remitente en cada mensaje

---

### 4. Actualización automática

* Auto-refresh de mensajes cada 2 segundos
* Carga dinámica sin recargar la página
* Evita duplicación de mensajes
* Mantiene el historial visible

---

### 5. Manejo de scroll

* Preserva la posición del scroll al recibir nuevos mensajes
* Auto-scroll si el usuario se encuentra al final del chat

---

### 6. Visualización de contenido

* Detección de links de imágenes:

  * Previsualización automática dentro del chat
* Detección de enlaces web:

  * Conversión automática a links clickeables

---

### 7. Información adicional

* Muestra la hora de envío de cada mensaje
* Interfaz responsiva y ordenada

---

## Estructura del proyecto

```
Lab 6/
│
├── main.go
└── static/
    ├── index.html
    ├── app.js
    └── style.css
```

---

## Ejecución del proyecto

1. Ejecutar el servidor en Go:

```
go run main.go
```

2. Abrir en el navegador:

```
http://localhost:8000
```

---

## Notas

Este proyecto fue desarrollado sin el uso de librerías externas, utilizando únicamente herramientas nativas del navegador y del lenguaje Go.
