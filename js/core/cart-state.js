import { storage } from '../services/storage.js';

/**
 * ============================================================
 *  cart-state.js — El estado del carrito
 * ============================================================
 *
 * Aquí vive el arreglo `cart` y todas las funciones que lo cambian.
 *
 * REGLA: modifica el arreglo EN SU LUGAR (push, splice, length = 0).
 * Nunca hagas `cart = [...]`: las otras páginas dejarían de ver los cambios.
 */

// Al cargar la página el carrito arranca con lo que había en localStorage
export const cart = storage.getCarrito();

/**
 * Agrega un producto. Si ya estaba, sólo le suma 1 a la cantidad.
 *
 * @param {Object} product - El producto tal cual viene de la API
 */
export function addToCart(product) {
    // TODO: 1. Buscar si ya está: cart.find(i => i.id === product.id)
    // TODO: 2. Si ya estaba, sumarle 1 a su quantity
    // TODO: 3. Si no, agregar una copia con cantidad 1: cart.push({ ...product, quantity: 1 })
    // TODO: 4. Llamar a saveCart()
}

/** Guarda el carrito en localStorage. Se llama después de cada cambio. */
export function saveCart() {
    storage.setCarrito(cart);
}

/**
 * Quita un producto del carrito.
 *
 * @param {number} productId
 */
export function removeFromCart(productId) {
    // TODO: 1. Buscar su posición con cart.findIndex(...)
    // TODO: 2. Si se encontró (index !== -1), quitarlo con cart.splice(index, 1)
    // TODO: 3. Llamar a saveCart()
}

/** Vacía el carrito (después de comprar). */
export function clearCart() {
    // TODO: 1. Vaciar el MISMO arreglo con cart.length = 0
    // TODO: 2. Llamar a saveCart()
}

/**
 * Total a pagar: precio × cantidad de cada producto.
 *
 * @returns {string} El total con dos decimales, ej. "45.97"
 */
export function getCartTotal() {
    // TODO: Retornar cart.reduce(...) sumando item.price * item.quantity, y aplicarle .toFixed(2)
}

/**
 * Cuántas piezas hay en total (no cuántos productos distintos).
 *
 * @returns {number}
 */
export function getCartUnitCount() {
    // TODO: Retornar cart.reduce(...) sumando item.quantity
}
