const BasePage = require('./basePage');

class CarritoPage extends BasePage {

    // 🔹 Selectores
    get totalUnidades() { return this.byResId('total-unidades'); }
    get total() { return this.byResId('total-compra'); }
    get btnContinuar() { return this.byResId('ir-a-pagar'); }
    lineaProducto(codigo) { return this.byResId(`articulo-carrito-${codigo}`); }

    // 🔹 Métodos
    async estaVisible() {
        await this.esperarTitulo('Mi carrito');
        return true;
    }

    async tieneProducto(codigo) {
        await this.lineaProducto(codigo).waitForDisplayed({ timeout: 10000 });
        return true;
    }

    async continuar() {
        // El botón queda tapado por la barra de pestañas: primero se scrollea al final
        await this.scrollAlFinal();
        await this.tap(this.btnContinuar);
    }
}

module.exports = new CarritoPage();
