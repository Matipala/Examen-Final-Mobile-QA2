const BasePage = require('./basePage');

class CatalogoPage extends BasePage {

    // 🔹 Selectores
    get cantidadProductos() { return this.byResId('cantidad-productos'); }
    get tabCarrito() { return this.byResId('pestana-carrito'); }
    get tabCuenta() { return this.byAccessibility('Cuenta'); }
    // La tarjeta de cada producto tiene content-desc "PR003, Lámpara de mesa Brisa, Hogar, ..."
    tarjetaProducto(codigo) { return this.byDescStartsWith(`${codigo},`); }

    // 🔹 Métodos
    async estaVisible() {
        await this.esperarTitulo('Catálogo', 20000);
        return this.cantidadProductos.isDisplayed();
    }

    async abrirProducto(codigo) {
        const tarjeta = await $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().descriptionStartsWith("${codigo},"))`);
        await this.tap(tarjeta);
    }
}

module.exports = new CatalogoPage();
