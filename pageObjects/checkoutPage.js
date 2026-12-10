const BasePage = require('./basePage');

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
    'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

class CheckoutPage extends BasePage {

    // 🔹 Selectores
    get inputNombre() { return this.editText(0); }                         // sin id
    get inputDireccion() { return this.byResId('despacho-direccion-input'); }
    get inputNotas() { return this.byResId('despacho-notas-input'); }
    get btnZona() { return this.byResId('zona-lista'); }
    get btnFecha() { return this.byAccessibility('Seleccionar día de envío'); }
    get cabeceraCalendario() { return this.byResId('cabecera-calendario'); }
    get btnMesSiguiente() { return this.byResId('mes-siguiente'); }
    get btnListoCalendario() { return this.byResId('terminar-seleccion-fecha'); }
    get montoConfirmacion() { return this.byResId('monto-confirmacion'); }
    get btnConfirmar() { return this.byAccessibility('Confirmar pedido'); }
    opcionZona(zona) { return this.byAccessibility(zona); }
    franja(franja) { return this.byAccessibility(franja === 'Mañana' ? 'Turno mañana' : 'Tarde (14:00 - 19:00)'); }
    // content-desc de cada día: "martes 15 de diciembre de 2026, disponible"
    diaCalendario(fecha) {
        return this.byDescStartsWith(`${DIAS[fecha.getDay()]} ${fecha.getDate()} de ${MESES[fecha.getMonth()]} de ${fecha.getFullYear()},`);
    }
    textoFechaElegida(fechaTexto) { return this.byText(fechaTexto); }

    // 🔹 Utilidades de fecha
    // Hoy + N días. La tienda no entrega domingos: si cae domingo se pasa al lunes.
    static calcularFechaEntrega(dias) {
        const fecha = new Date();
        fecha.setHours(12, 0, 0, 0);
        fecha.setDate(fecha.getDate() + dias);
        if (fecha.getDay() === 0) fecha.setDate(fecha.getDate() + 1);
        return fecha;
    }

    static formatear(fecha) {   // dd/mm/aaaa
        const dd = String(fecha.getDate()).padStart(2, '0');
        const mm = String(fecha.getMonth() + 1).padStart(2, '0');
        return `${dd}/${mm}/${fecha.getFullYear()}`;
    }

    // 🔹 Métodos
    async estaVisible() {
        await this.esperarTitulo('Finalizar compra');
        return true;
    }

    async completarDatosEntrega({ nombre, direccion, notas, zona }) {
        if (nombre) await this.type(this.inputNombre, nombre);
        await this.type(this.inputDireccion, direccion);
        if (notas) await this.type(this.inputNotas, notas);
        await this.hideKeyboard();
        await this.tap(this.btnZona);
        await this.tap(this.opcionZona(zona));
    }

    async elegirFechaEntrega(fecha) {
        await this.tap(this.btnFecha);
        const cabeceraEsperada = `${MESES[fecha.getMonth()]} ${fecha.getFullYear()}`;
        // avanzar de mes si la fecha cae en el mes siguiente
        for (let i = 0; i < 3; i++) {
            const cabecera = (await this.getText(this.cabeceraCalendario)).toLowerCase();
            if (cabecera === cabeceraEsperada) break;
            await this.tap(this.btnMesSiguiente);
        }
        const dia = await this.diaCalendario(fecha);
        await dia.waitForDisplayed({ timeout: 10000 });
        const desc = await dia.getAttribute('content-desc');
        if (desc.includes('no disponible')) {
            throw new Error(`La fecha ${CheckoutPage.formatear(fecha)} no está disponible para entrega`);
        }
        await dia.click();
        // al elegir el día el calendario se cierra solo; si sigue abierto se toca "Listo"
        if (await this.btnListoCalendario.isDisplayed().catch(() => false)) {
            await this.btnListoCalendario.click();
        }
        await this.textoFechaElegida(CheckoutPage.formatear(fecha)).waitForDisplayed({ timeout: 10000 });
    }

    async elegirFranja(franja) {
        await this.tap(this.franja(franja));
    }

    async getTotal() {
        await this.scrollAlFinal();
        return this.getText(this.montoConfirmacion);
    }

    async confirmarPedido() {
        await this.scrollAlFinal();
        await this.tap(this.btnConfirmar);
    }
}

module.exports = new CheckoutPage();
module.exports.CheckoutPage = CheckoutPage;
