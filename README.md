# TypeSpeed — Typing Speed Test

Aplicación web para medir la velocidad y precisión de escritura mediante pruebas de mecanografía.

## Descripción

TypeSpeed permite realizar pruebas de escritura directamente desde el teclado, mostrando estadísticas en tiempo real sobre el rendimiento del usuario.

Los textos se obtienen mediante una API externa y, si no está disponible, la aplicación utiliza una colección local de oraciones como alternativa.

## Funcionalidades

- Carga aleatoria de textos en español.
- Inicio automático de la prueba con la primera pulsación.
- Temporizador de 90 segundos.
- Detección de aciertos y errores.
- Resaltado visual de los caracteres escritos y del siguiente carácter.
- Cálculo de velocidad de escritura (PPM).
- Cálculo de precisión.
- Reinicio de la prueba con el mismo texto.
- Generación de nuevas pruebas con textos diferentes.
- Sistema de respaldo mediante oraciones locales si falla la API.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- API REST de [Tatoeba](https://tatoeba.org/)

## Estructura del proyecto

```text
TypeSpeed/
├── css/
│   └── styles.css
├── js/
│   ├── data.js
│   └── script.js
├── index.html
├── README.md
└── .gitignore
```

## Ejecución

No requiere instalación de dependencias ni configuración de un servidor.

1. Descarga o clona el repositorio.
2. Abre el archivo `index.html` en el navegador.
3. Espera a que se cargue el texto y comienza a escribir.

Es necesaria una conexión a Internet para obtener los textos de la API. Si la consulta falla, se utilizarán las oraciones locales de respaldo.

## Mejoras futuras

- Pantalla de resultados al finalizar cada prueba.
- Compatibilidad con la tecla Backspace.
- Historial de partidas y mejores resultados.
- Diferentes duraciones y niveles de dificultad.

---

Proyecto personal desarrollado como práctica de programación web.