const BasePage = require('./basePage');

class LoginPage extends BasePage {

    // 🔹 Selectores
    get inputUsuario() { return this.byResId('entrada-usuario-tienda'); }
    get inputClave() { return this.editText(1); }                 // el campo no tiene id
    get btnIngresar() { return this.byAccessibility('Iniciar sesión'); }
    get btnCrearCuenta() { return this.byAccessibility('Crear una cuenta'); }
    get mensajeError() { return this.byResId('error-login-texto'); }

    // 🔹 Métodos
    async estaVisible() {
        await this.btnIngresar.waitForDisplayed({ timeout: 20000 });
        return true;
    }

    async login(usuario, clave) {
        await this.type(this.inputUsuario, usuario);
        await this.type(this.inputClave, clave);
        await this.hideKeyboard();
        // evidencia en Allure: formulario con los datos cargados, antes de ingresar
        await this.captura(`Login con datos ingresados - usuario: ${usuario}`);
        await this.tap(this.btnIngresar);
    }

    async irARegistro() {
        await this.tap(this.btnCrearCuenta);
    }

    async getMensajeError() {
        return this.getText(this.mensajeError);
    }
}

module.exports = new LoginPage();
