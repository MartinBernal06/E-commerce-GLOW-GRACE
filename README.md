# Práctica 24 — E-commerce GLOW & GRACE (código base)

Mini tienda de productos de belleza que consume la API pública [DummyJSON](https://dummyjson.com): catálogo con buscador, carrito guardado en localStorage (en Base64) y confirmación de compra.

El HTML, el CSS y el HTML de las tarjetas (`js/templates.js`) ya están hechos. Tú completas los `TODO` de JavaScript.

## Antes de empezar

1. Abre esta carpeta en VS Code y corre `index.html` con **Live Server**. Con doble clic (`file://`) los `import` no funcionan.
2. No hay que levantar ninguna API: DummyJSON está en internet y no pide token.

## Qué vas a programar (en este orden)

| Archivo | Qué completar |
|---|---|
| `js/services/api.js` | `obtenerProductos()` (GET) y `sendCheckout()` (POST) |
| `js/services/storage.js` | `setCarrito()` y `getCarrito()` con `btoa` / `atob` |
| `js/core/cart-state.js` | Agregar, quitar, vaciar y calcular totales del carrito |
| `js/templates.js` | Cambiar los textos en MAYÚSCULAS por `${...}` |
| `js/pages/index.js` | Pintar el catálogo, el buscador y el botón «Agregar al carrito» |
| `js/pages/cart.js` | Pintar el carrito, los botones `+` `-` y Eliminar, y confirmar la compra |

Cada función tiene sus pasos numerados en los comentarios `TODO`.

> Modifica el arreglo `cart` en su lugar (`push`, `splice`, `length = 0`). Nunca hagas `cart = [...]`.

## Entregable

Repositorio de Git público con el proyecto, un `.gitignore` y una carpeta `evidencias/` con imágenes de: el catálogo, el buscador sin resultados, el contador del carrito, el carrito con cantidades y total, **DevTools → Application → Local Storage** con el carrito en Base64 y el modal de compra confirmada. En iVirtual entrega el enlace.
