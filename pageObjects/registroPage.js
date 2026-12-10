const BasePage = require('./basePage');

class RegistroPage extends BasePage {

    // 🔹 Selectores
    get inputNombre() { return this.editText(0); }                // sin id
    get inputCorreo() { return this.editText(1); }                // sin id
    get inputAlias() { return this.byResId('registro-alias'); }
    get inputClave() { return this.byResId('registro-clave'); }
    get inputRepetirClave() { return this.byAccessibility('Repita la contraseña nueva'); }
    get btnTipoCliente() { return this.byResId('alta-categoria-cliente'); }
    get chkCondiciones() { return this.byAccessibility('Marcar aceptación de reglas'); }
    get btnCrearCuenta() { return this.byResId('registro-enviar'); }
    opcionTipoCliente(tipo) { return this.byResId(`item_${tipo.toLowerCase()}`); }   // cliente | premium | mayorista

    // 🔹 Métodos
    async completarFormulario({ nombre, correo, alias, clave, tipo }) {
        await this.esperarTitulo('Registro');
        await this.type(this.inputNombre, nombre);
        await this.type(this.inputCorreo, correo);
        await this.type(this.inputAlias, alias);
        await this.type(this.inputClave, clave);
        await this.type(this.inputRepetirClave, clave);
        await this.hideKeyboard();
        await this.tap(this.btnTipoCliente);
        await this.tap(this.opcionTipoCliente(tipo));
        await this.tap(this.chkCondiciones);
    }

    async enviar() {
        await this.tap(this.btnCrearCuenta);
    }
}

module.exports = new RegistroPage();
