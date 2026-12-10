import PaginaBase from './paginaBase.js';

class BarraNavegacionPage extends PaginaBase {
    get tabProductos() { return $('~Abrir la tienda'); }
    get tabCarrito() { return this.porId('tab-compras'); }
    get tabPedidos() { return $('~Ir a mis compras'); }
    get tabCuenta() { return $('~Ir a mi perfil'); }

    async irAProductos() {
        await this.esperarYClickear(this.tabProductos);
    }

    async irACarrito() {
        await this.esperarYClickear(this.tabCarrito);
    }

    async irAPedidos() {
        await this.esperarYClickear(this.tabPedidos);
    }

    async irACuenta() {
        await this.esperarYClickear(this.tabCuenta);
    }

    async verificarBarraVisible() {
        await expect(this.tabProductos).toBeDisplayed();
        await expect(this.tabCarrito).toBeDisplayed();
    }
}

export default new BarraNavegacionPage();
