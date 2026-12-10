const { Given, When, Then } = require('@wdio/cucumber-framework');
const assert = require('assert');
const LoginPage = require('../../pageObjects/loginPage');
const CatalogoPage = require('../../pageObjects/catalogoPage');
const contexto = require('../support/contexto');

Given('que estoy en la pantalla de inicio de sesión', async () => {
    const visible = await LoginPage.estaVisible();
    assert.strictEqual(visible, true, 'No se mostró la pantalla de inicio de sesión');
});

Given('inicio sesión con el usuario {string} y la contraseña {string}', async (usuario, clave) => {
    await LoginPage.login(usuario, clave);
});

When('inicio sesión con el nuevo usuario', async () => {
    await LoginPage.login(contexto.usuario.alias, contexto.usuario.clave);
});

Then('debería ver el catálogo de productos', async () => {
    const visible = await CatalogoPage.estaVisible();
    assert.strictEqual(visible, true, 'No se mostró el catálogo de productos');
});

Then('debería ver un mensaje de error de inicio de sesión', async () => {
    const mensaje = await LoginPage.getMensajeError();
    assert.ok(mensaje.length > 0, 'No se mostró el mensaje de error');
});

Then('no debería ingresar al catálogo', async () => {
    const titulo = await LoginPage.getTitulo();
    assert.notStrictEqual(titulo, 'Catálogo', 'Ingresó al catálogo con credenciales inválidas');
});
