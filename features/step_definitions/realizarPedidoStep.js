import { When, Then } from '@wdio/cucumber-framework';
import ProductosPage from '../../pageObjects/productosPage.js';
import DetalleProductoPage from '../../pageObjects/detalleProductoPage.js';
import CarritoPage from '../../pageObjects/carritoPage.js';
import FinalizarCompraPage from '../../pageObjects/finalizarCompraPage.js';

When('abro la ficha del producto {string}', async (nombreProducto) => {
    await ProductosPage.abrirFichaProducto(nombreProducto);
    await DetalleProductoPage.verificarFichaProducto(nombreProducto);
});

When('agrego el producto al carrito', async () => {
    await DetalleProductoPage.agregarAlCarrito();
});

When('voy al carrito de compras', async () => {
    await DetalleProductoPage.irAlCarritoDesdeFicha();
    await CarritoPage.verificarCarritoVisible();
});

When('continúo con el pedido', async () => {
    await CarritoPage.continuarConElPedido();
});

When('confirmo el pedido con {int} días de entrega', async (diasEntrega) => {
    await FinalizarCompraPage.completarDatosYConfirmar({ diasEntrega });
});

Then('el pedido debería quedar confirmado en mis pedidos', async () => {
    await FinalizarCompraPage.verificarPedidoConfirmado();
});
