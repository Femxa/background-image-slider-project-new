# Slider de imágenes

Ejercicio de JavaScript vanilla para crear un slider de imágenes usando un array de URLs directas procedentes de Unsplash. 

[Demo aproximado](https://js-beginners.github.io/background-image-slider-project/)

Consulta el comportamiento esperado en la [demo de GitHub Pages](https://femxa.github.io/background-image-slider-project-new/) cuando esté publicada desde la rama `solution`.

## Pistas para resolverlo

1. **Piensa en el estado.** ¿Qué dato debe recordar la aplicación para saber qué imagen mostrar? El array `pictures` ya contiene las URLs; valora si necesitas una variable para la posición actual.
2. **Recupera los elementos del DOM.** Localiza los dos botones con los que interactúa el usuario y el contenedor cuyo fondo debe actualizarse. Puedes usar `document.querySelector`.
3. **Asocia los eventos.** Usa `addEventListener("click", ...)` para ejecutar una función cuando se pulse cada botón.
4. **Actualiza el estado y la interfaz.** En cada clic, cambia la posición actual y después muestra la imagen correspondiente mediante `backgroundImage`. Ten en cuenta qué ocurre al superar los extremos del array. Muestra también la primera imagen al cargar la página.

Por ejemplo, así se aplica una imagen de fondo a un elemento. La propiedad CSS `background-image` se escribe `backgroundImage` en JavaScript:

```js
const panel = document.querySelector(".img-container");
const imagen = "https://example.com/paisaje.jpg";
panel.style.backgroundImage = `url("${imagen}")`;
```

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
