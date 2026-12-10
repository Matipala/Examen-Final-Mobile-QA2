const allureReporter = require('@wdio/allure-reporter').default;

class BasePage {

    byResId(resourceId) { return $(`android=new UiSelector().resourceId("${resourceId}")`); }
    byAccessibility(desc) { return $(`~${desc}`); }                                   // content-desc
    byDescStartsWith(desc) { return $(`android=new UiSelector().descriptionStartsWith("${desc}")`); }
    byDescContains(desc) { return $(`android=new UiSelector().descriptionContains("${desc}")`); }
    byText(text) { return $(`android=new UiSelector().text("${text}")`); }
    editText(index) { return $(`android=new UiSelector().className("android.widget.EditText").instance(${index})`); }

    get titulo() { return this.byResId('encabezado-seccion'); }
    get avisoFlotante() { return this.byResId('aviso-flotante'); }

    // ── Acciones ────────────────────────────────────────────
    async tap(element, timeout = 15000) {
        const el = await element;
        await el.waitForDisplayed({ timeout });
        await el.click();
    }

    async type(element, text, timeout = 15000) {
        const el = await element;
        await el.waitForDisplayed({ timeout });
        await el.clearValue();
        await el.setValue(text);
    }

    async getText(element, timeout = 15000) {
        const el = await element;
        await el.waitForDisplayed({ timeout });
        return el.getText();
    }

    async getTitulo() {
        return this.getText(this.titulo);
    }

    async esperarTitulo(texto, timeout = 15000) {
        await driver.waitUntil(
            async () => (await this.titulo.isExisting()) && (await this.titulo.getText()) === texto,
            { timeout, timeoutMsg: `No se mostró la pantalla "${texto}"` }
        );
    }

    async hideKeyboard() {
        if (await driver.isKeyboardShown()) {
            await driver.hideKeyboard();
        }
    }

    // Lleva la pantalla al final (para botones que quedan tapados por la barra inferior)
    async scrollAlFinal() {
        await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollToEnd(5)');
    }

    async scrollHastaResId(resourceId) {
        return $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().resourceId("${resourceId}"))`);
    }

    // Reinicia los datos de la app (pedidos, carrito, usuarios creados)
    async restablecerDatos() {
        await driver.execute('mobile: deepLink', { url: 'tiendaqa://reset', package: 'test.tiendaqa.mobile' });
        await this.byAccessibility('Iniciar sesión').waitForDisplayed({ timeout: 20000 });
    }

    // Adjunta una captura al reporte de Allure
    async captura(nombre) {
        const png = await driver.takeScreenshot();
        allureReporter.addAttachment(nombre, Buffer.from(png, 'base64'), 'image/png');
    }
}

module.exports = BasePage;
