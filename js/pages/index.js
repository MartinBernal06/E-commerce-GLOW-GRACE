import { obtenerProductos } from '../services/api.js';
import { addToCart, getCartUnitCount } from '../core/cart-state.js';
import { productCardTemplate, noResultsTemplate } from '../templates.js';

/**
 * ============================================================
 *  index.js — Controlador de index.html (el catálogo)
 * ============================================================
 */

// Todos los productos que regresó la API. El buscador filtra sobre esta lista.
let allProducts = [];

// Referencias a elementos del DOM
const productsGrid = document.getElementById('products-grid');
const searchInput = document.getElementById('product-search');
const cartCounter = document.getElementById('cart-counter');

/**
 * Punto de entrada de la página.
 */
document.addEventListener('DOMContentLoaded', async () => {
    // TODO: 1. Llamar a updateCartCounter()
    // TODO: 2. Llamar a setupEventListeners()
    // TODO: 3. Guardar en allProducts el resultado de await obtenerProductos()
    // TODO: 4. Llamar a renderProducts(allProducts)
});

/**
 * Pinta una tarjeta por producto.
 *
 * @param {Array} products - Los productos a mostrar (todos o los filtrados)
 */
function renderProducts(products) {
    // TODO: 1. Si products está vacío, poner noResultsTemplate() en productsGrid.innerHTML y hacer return
    // TODO: 2. Poner en productsGrid.innerHTML:
    //          products.map(productCardTemplate).join('')
}

/**
 * Actualiza la burbuja del carrito en el header.
 */
function updateCartCounter() {
    // TODO: Poner getCartUnitCount() en cartCounter.textContent
}

/**
 * Registra los eventos de la página.
 */
function setupEventListeners() {
    // TODO: 1. Escuchar 'input' en searchInput y llamar a filterProducts(e.target.value)
    //
    // TODO: 2. Escuchar 'click' en productsGrid (delegación: los botones se crean con innerHTML):
    //          - const btn = e.target.closest('.add-to-cart-btn'); si no hay btn, return
    //          - Leer el id con Number(btn.dataset.id)
    //          - Buscar el producto en allProducts con find
    //          - addToCart(product) y updateCartCounter()
}

/**
 * Filtra por título, sin importar mayúsculas.
 *
 * @param {string} filtro - Lo que se escribió en el buscador
 */
function filterProducts(filtro) {
    // TODO: 1. Pasar filtro a minúsculas (.trim().toLowerCase())
    // TODO: 2. Filtrar allProducts: los que su title.toLowerCase() incluya (includes) el texto
    // TODO: 3. Llamar a renderProducts con el resultado
}
