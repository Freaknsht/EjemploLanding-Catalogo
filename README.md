# Alo Gafas - Catálogo Premium de Lentes

Este proyecto es una Landing Page y Catálogo Virtual diseñado con una estética "Clear Luxury" (Lujo Claro), orientado a la venta consultiva a través de WhatsApp.

## 🚀 Cómo Usar

1.  **Abrir**: Simplemente abre el archivo `index.html` en tu navegador web favorito (Chrome, Edge, Firefox).
2.  **Navegar**: Explora las secciones de Inicio, Servicios y Catálogo.
3.  **Filtrar**: Usa los botones en la sección de Catálogo para filtrar por categoría (Hombre, Mujer, Sol).
4.  **Carrito**: Agrega productos al carrito y haz clic en el botón flotante para ver tu selección.
5.  **WhatsApp**: Haz clic en "Enviar Pedido" para generar un mensaje automático con tu selección.

## 🎨 Personalización

### Colores
El diseño utiliza variables CSS. Para cambiar el color principal (Ambar) o el fondo, edita `styles.css` en la sección `:root`:

```css
:root {
    --primary-500: #F59E0B; /* Cambia este código HEX por tu color de marca */
    /* ... otros tonos ... */
}
```

### Productos
Para agregar o modificar productos, edita el archivo `script.js` en la const `products`:

```javascript
const products = [
    { 
        id: 1, 
        name: "Nuevo Modelo", 
        price: 99999, 
        category: "hombre", 
        image: "images/tu-imagen.jpg" 
    },
    // ...
];
```

### Contacto
Para cambiar el número de WhatsApp, edita `script.js`:

```javascript
const phoneNumber = "5491112345678"; // Tu número internacional sin +
```

## 📁 Estructura del Proyecto

- `index.html`: Estructura y contenido.
- `styles.css`: Diseño, colores y animaciones.
- `script.js`: Lógica del catálogo y carrito.
- `images/`: Carpeta con logo y marcadores de posición (SVGs).

## ✨ Créditos

Diseñado con Inteligencia Artificial para ofrecer una experiencia premium y moderna.
