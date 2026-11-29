/**
 * URL base de DummyJSON (API pública de prueba, no necesita token)
 */
const API_URL = 'https://dummyjson.com';

/**
 * ============================================================
 *  api.js — Comunicación con DummyJSON
 * ============================================================
 *
 *   GET  /products/category/beauty → { products: [...], total, skip, limit }
 *   POST /carts/add                → { userId, products: [{ id, quantity }] }
 */

/**
 * Obtiene los productos de belleza del catálogo.
 *
 * @returns {Promise<Array>} Los productos; si algo falla, un arreglo vacío
 */
export async function obtenerProductos() {
    // TODO: 1. Dentro de un try, hacer un fetch GET a `${API_URL}/products/category/beauty`
    // TODO: 2. Si !response.ok, retornar []
    // TODO: 3. Convertir la respuesta con await response.json()
    // TODO: 4. Retornar data.products (el arreglo viene DENTRO de products)
    // TODO: 5. En el catch, hacer console.error y retornar []
}

/**
 * Manda el pedido a la API (DummyJSON lo simula: no guarda nada de verdad).
 *
 * @param {Array} cartData - El carrito: productos con su quantity
 * @returns {Promise<Object>} El carrito creado por la API (trae su id)
 */
export async function sendCheckout(cartData) {
    // TODO: 1. Hacer un fetch POST a `${API_URL}/carts/add` con:
    //          - method: 'POST'
    //          - headers: { 'Content-Type': 'application/json' }
    //          - body: JSON.stringify({ userId: 1, products: ... })
    //            products sale de cartData.map(...) y cada uno lleva SÓLO { id, quantity }
    // TODO: 2. Si !response.ok, lanzar un Error:
    //          throw new Error('Ocurrió un error al procesar la compra en el servidor.')
    // TODO: 3. Retornar response.json()
}
