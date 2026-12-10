const BasePage = require('./basePage');

class ProductoPage extends BasePage {

    // 🔹 Selectores
    get codigo() { return this.byResId('producto-referencia'); }
    get nombre() { return this.byResId('nombre-articulo'); }
    get precio() { return this.byResId('precio-articulo'); }
    get stock() { return this.byResId('ficha-stock'); }
    get unidadesEnCarrito() { return this.byResId('unidades-agregadas'); }
    get btnAgregarAlCarrito() { return this.byResId('producto-al-carrito'); }
    get btnIrAlCarrito() { return this.byAccessibility('Ir al carrito'); }

    // 🔹 Métodos
    async estaVisible() {
        await this.esperarTitulo('Ficha de producto');
        return true;
    }

    async getCodigo() { return this.getText(this.codigo); }
    async getNombre() { return this.getText(this.nombre); }

    async agregarAlCarrito() {
        await this.tap(this.btnAgregarAlCarrito);
        await this.avisoFlotante.waitForDisplayed({ timeout: 10000 });
    }

    async getMensajeAgregado() {
        return this.getText(this.avisoFlotante);
    }

    async irAlCarrito() {
        await this.tap(this.btnIrAlCarrito);
    }
}

module.exports = new ProductoPage();
