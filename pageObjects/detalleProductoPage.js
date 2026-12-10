import PaginaBase from './paginaBase.js';

class DetalleProductoPage extends PaginaBase {
    get tituloFicha() { return this.porId('titulo-pantalla'); }
    get nombreProducto() { return this.porId('ficha-nombre'); }
    get enCarrito() { return this.porId('ficha-en-carrito'); }
    get btnIncrementarCantidad() { return this.porId('detalle-incrementar'); }
    get btnAgregarAlCarrito() { return this.porId('anadir-articulo'); }
    get btnIrAlCarrito() { return $('~Ir al carrito'); }

    async verificarFichaProducto(nombreEsperado) {
        await this.nombreProducto.waitForDisplayed({ timeout: 10000 });
        await expect(this.nombreProducto).toHaveText(nombreEsperado);
    }

    async agregarAlCarrito() {
        await this.esperarYClickear(this.btnAgregarAlCarrito);
        await driver.pause(1000);
    }

    async irAlCarritoDesdeFicha() {
        await this.esperarYClickear(this.btnIrAlCarrito);
    }
}

export default new DetalleProductoPage();
