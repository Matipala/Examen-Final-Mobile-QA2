const { When } = require('@wdio/cucumber-framework');
const LoginPage = require('../../pageObjects/loginPage');
const RegistroPage = require('../../pageObjects/registroPage');
const contexto = require('../support/contexto');

When('registro un nuevo usuario de tipo {string}', async (tipo) => {
    // alias y correo únicos en cada ejecución
    const id = Date.now().toString().slice(-6);
    contexto.usuario = {
        nombre: 'Usuario Prueba',
        correo: `usuario${id}@correo.test`,      // la app exige dominio .test
        alias: `usuario${id}`,
        clave: 'Tienda123!',
        tipo,
    };
    await LoginPage.irARegistro();
    await RegistroPage.completarFormulario(contexto.usuario);
    await RegistroPage.captura('Formulario de registro completo');
    await RegistroPage.enviar();
    // al registrarse la app vuelve al inicio de sesión
    await LoginPage.estaVisible();
});
