import PaginaBase from './paginaBase.js';

class ProductosPage extends PaginaBase {
    get tituloCatalogo() { return this.porId('titulo-pantalla'); }
    get inputBuscar() { return this.porId('buscar-producto'); }
    get totalResultados() { return this.porId('total-resultados'); }

    productoPorNombre(nombreProducto) {
        return $(`android=new UiSelector().text("${nombreProducto}")`);
    }

    async verificarCatalogoVisible() {
        await this.tituloCatalogo.waitForDisplayed({ timeout: 10000 });
        await expect(this.tituloCatalogo).toHaveText('Catálogo');
    }

    async abrirFichaProducto(nombreProducto) {
        await this.verificarCatalogoVisible();
        let producto = this.productoPorNombre(nombreProducto);
        if (!(await this.esVisible(producto, 3000))) {
            producto = await this.desplazarseHastaTexto(nombreProducto);
        }
        await this.esperarYClickear(producto);
    }
}

export default new ProductosPage();
