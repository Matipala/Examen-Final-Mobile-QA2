const BasePage = require('./basePage');

class PedidosPage extends BasePage {

    // 🔹 Selectores
    get activosDeLimite() { return this.byResId('activos-de-limite'); }
    // Cada pedido: resource-id "historial-PD0013" y content-desc
    // "PD0013, Pendiente, 15/12/2026 · Mañana, Pedido el 10/12/2026 · ..."
    pedidoConFecha(fechaTexto) {
        return $(`android=new UiSelector().resourceIdMatches("historial-.*").descriptionContains("${fechaTexto}")`);
    }

    // 🔹 Métodos
    async estaVisible() {
        await this.esperarTitulo('Mis pedidos', 20000);
        return true;
    }

    async getPedidoConFecha(fechaTexto) {
        const pedido = await this.pedidoConFecha(fechaTexto);
        await pedido.waitForDisplayed({ timeout: 15000 });
        return pedido.getAttribute('content-desc');
    }
}

module.exports = new PedidosPage();
