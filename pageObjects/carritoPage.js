import PaginaBase from './paginaBase.js';

class CarritoPage extends PaginaBase {
    get tituloCarrito() { return this.porId('titulo-pantalla'); }
    get totalPagar() { return this.porId('carrito-total-pagar'); }
    get btnContinuarPedido() { return this.porId('carrito-siguiente'); }

    async verificarCarritoVisible() {
        await this.tituloCarrito.waitForDisplayed({ timeout: 10000 });
        await expect(this.tituloCarrito).toHaveText('Mi carrito');
    }

    async continuarConElPedido() {
        await this.verificarCarritoVisible();
        if (!(await this.esVisible(this.btnContinuarPedido, 3000))) {
            await this.desplazarseHastaTexto('Continuar con el pedido');
        }
        await this.esperarYClickear(this.btnContinuarPedido);
    }
}

export default new CarritoPage();
