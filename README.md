# Slider de imágenes

Ejercicio de JavaScript vanilla para crear un slider de imágenes usando un array de URLs directas procedentes de Unsplash. 

[Demo aproximado]([Demo](https://js-beginners.github.io/background-image-slider-project/)
)

## Funcionamiento

- La primera imagen se muestra al cargar la página.
- El botón derecho avanza por el array.
- El botón izquierdo retrocede.
- La navegación es circular: después de la última imagen vuelve la primera y viceversa.
- Las imágenes se aplican como fondo del contenedor mediante `background-image`.

## Estructura

```text
index.html
css/main.css
js/app.js
```

El proyecto no necesita dependencias externas de JavaScript o CSS. Para probarlo, abre `index.html` directamente en el navegador o sirve la carpeta con cualquier servidor estático.

## Personalización

Edita el array `pictures` de `js/app.js` para añadir o sustituir imágenes. Cada elemento debe ser una URL pública y directa a una imagen.
