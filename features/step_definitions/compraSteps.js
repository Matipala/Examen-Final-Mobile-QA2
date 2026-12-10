const { When, Then } = require('@wdio/cucumber-framework');
const assert = require('assert');
const CatalogoPage = require('../../pageObjects/catalogoPage');
const ProductoPage = require('../../pageObjects/productoPage');
const CarritoPage = require('../../pageObjects/carritoPage');
const CheckoutPage = require('../../pageObjects/checkoutPage');
const PedidosPage = require('../../pageObjects/pedidosPage');
const { CheckoutPage: Fechas } = require('../../pageObjects/checkoutPage');
const contexto = require('../support/contexto');

When('abro la ficha del producto {string}', async (codigo) => {
    await CatalogoPage.abrirProducto(codigo);
});

Then('debería ver la ficha del producto {string} con el nombre {string}', async (codigo, nombre) => {
    await ProductoPage.estaVisible();
    assert.strictEqual(await ProductoPage.getCodigo(), codigo, 'El código del producto no coincide');
    assert.strictEqual(await ProductoPage.getNombre(), nombre, 'El nombre del producto no coincide');
});

When('agrego el producto al carrito', async () => {
    await ProductoPage.agregarAlCarrito();
});

Then('debería ver la confirmación de producto agregado al carrito', async () => {
    const mensaje = ProductoPage.getMensajeAgregado();
    assert.ok(mensaje.includes('Agregado al carrito'), `Mensaje inesperado: "${mensaje}"`);
    const unidades = await ProductoPage.getUnidadesEnCarrito();
    assert.notStrictEqual(unidades, '0 unidades', 'El carrito sigue sin unidades del producto');
});

When('voy al carrito de compra', async () => {
    await ProductoPage.irAlCarrito();
});

Then('debería ver el producto {string} en el carrito', async (codigo) => {
    await CarritoPage.estaVisible();
    const esta = await CarritoPage.tieneProducto(codigo);
    assert.strictEqual(esta, true, `El producto ${codigo} no está en el carrito`);
});

When('continúo con el pedido', async () => {
    await CarritoPage.continuar();
    await CheckoutPage.estaVisible();
});

When('completo los datos de entrega con la dirección {string} y la zona {string}', async (direccion, zona) => {
    await CheckoutPage.completarDatosEntrega({ direccion, zona });
});

When('elijo como fecha de entrega dentro de {int} días en el turno {string}', async (dias, turno) => {
    const fecha = Fechas.calcularFechaEntrega(dias);
    contexto.fechaEntrega = Fechas.formatear(fecha);
    await CheckoutPage.elegirFechaEntrega(fecha);
    await CheckoutPage.elegirFranja(turno);
});

When('confirmo el pedido', async () => {
    await CheckoutPage.confirmarPedido();
});

Then('debería ver el pedido registrado con la fecha de entrega elegida', async () => {
    await PedidosPage.estaVisible();
    const pedido = await PedidosPage.getPedidoConFecha(contexto.fechaEntrega);
    assert.ok(pedido.includes('Pendiente'), `El pedido no quedó pendiente: "${pedido}"`);
    assert.ok(pedido.includes(contexto.fechaEntrega), `El pedido no tiene la fecha ${contexto.fechaEntrega}`);
});
