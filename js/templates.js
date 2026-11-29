/**
 * ============================================================
 *  templates.js — El HTML de cada tarjeta de la tienda
 * ============================================================
 *
 * El HTML ya está listo. Lo que falta es INYECTAR LOS DATOS:
 * cambia cada texto en MAYÚSCULAS por el dato real usando ${ }.
 *
 *   Ejemplo:   <h3>TITULO</h3>   →   <h3>${product.title}</h3>
 *
 * Los datos vienen de DummyJSON:
 *   product → { id, title, price, thumbnail, ... }
 *   item    → el mismo producto + quantity (así se guarda en el carrito)
 */

/** Convierte 12.5 en "$12.50". Úsala para todos los PRECIOS. */
const formatPrice = (amount) => `$${amount.toFixed(2)}`;

/**
 * Tarjeta de un producto del catálogo.
 * Se inyecta en #products-grid.
 *
 * TODO: Cambia los textos en MAYÚSCULAS por los datos del producto:
 *         IMAGEN          → product.thumbnail
 *         TITULO          → product.title   (2 lugares)
 *         PRECIO_ANTERIOR → formatPrice(product.price * 1.25)
 *         PRECIO          → formatPrice(product.price)
 *         ID              → product.id
 */
export const productCardTemplate = (product) => `
    <div class="product-card">
        <div class="sale-badge">Oferta</div>
        <img src="IMAGEN" alt="TITULO" class="product-image">
        <div class="product-info">
            <h3>TITULO</h3>
            <div class="price-container">
                <span class="old-price">PRECIO_ANTERIOR</span>
                <span class="product-price">PRECIO</span>
            </div>
            <button class="btn-primary add-to-cart-btn" data-id="ID">
                Agregar al carrito
            </button>
        </div>
    </div>
`;

/**
 * Renglón de un producto en el carrito.
 * Se inyecta en #cart-items-container.
 *
 * TODO: Cambia los textos en MAYÚSCULAS por los datos del item:
 *         IMAGEN   → item.thumbnail
 *         TITULO   → item.title   (2 lugares)
 *         PRECIO   → formatPrice(item.price)
 *         CANTIDAD → item.quantity
 *         SUBTOTAL → formatPrice(item.price * item.quantity)
 *         ID       → item.id   (3 lugares: +, - y Eliminar)
 */
export const cartItemTemplate = (item) => `
    <div class="cart-item">
        <img src="IMAGEN" alt="TITULO">
        <div class="cart-item-info">
            <h4>TITULO</h4>
            <p>PRECIO c/u</p>
            <div class="quantity-controls">
                <button class="qty-btn minus" data-id="ID">-</button>
                <span class="qty-value">CANTIDAD</span>
                <button class="qty-btn plus" data-id="ID">+</button>
            </div>
        </div>
        <div class="cart-item-subtotal">
            <p>Subtotal: SUBTOTAL</p>
            <button class="delete-btn" data-id="ID">
                <i data-lucide="trash-2"></i> Eliminar
            </button>
        </div>
    </div>
`;

/** Mensaje cuando el carrito está vacío. Úsalo tal cual. */
export const emptyCartTemplate = () => `
    <div style="text-align: center; padding: 3rem;">
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">Tu carrito está vacío.</p>
        <a href="index.html" class="btn-primary" style="text-decoration: none;">Ir a comprar</a>
    </div>
`;

/** Mensaje cuando el buscador no encuentra nada. Úsalo tal cual. */
export const noResultsTemplate = () => `
    <div class="loader">No se encontraron productos con esa búsqueda</div>
`;
