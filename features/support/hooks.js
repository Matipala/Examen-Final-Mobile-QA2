const { Before } = require('@wdio/cucumber-framework');
const LoginPage = require('../../pageObjects/loginPage');
const contexto = require('./contexto');

// Antes de cada escenario: datos de la app limpios y pantalla de login
Before(async () => {
    contexto.usuario = null;
    contexto.fechaEntrega = null;
    await LoginPage.restablecerDatos();
});
