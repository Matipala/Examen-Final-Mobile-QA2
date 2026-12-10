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
        // El aviso desaparece a los 2-3 s: se lee apenas aparece y se guarda
        // (en BrowserStack, al llegar al step siguiente ya no está en pantalla).
        await this.avisoFlotante.waitForDisplayed({ timeout: 10000 });
        this.mensajeAgregado = await this.avisoFlotante.getText();
        await this.captura('Aviso de producto agregado al carrito');
    }

    getMensajeAgregado() {
        return this.mensajeAgregado || '';
    }

    // Contador permanente de la ficha: "1 unidad", "2 unidades"...
    async getUnidadesEnCarrito() {
        return this.getText(this.unidadesEnCarrito);
    }

    async irAlCarrito() {
        await this.tap(this.btnIrAlCarrito);
    }
}

module.exports = new ProductoPage();
