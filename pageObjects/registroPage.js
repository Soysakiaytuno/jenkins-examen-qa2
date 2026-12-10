import PaginaBase from './paginaBase.js';
import BarraNavegacionPage from './barraNavegacionPage.js';

class RegistroPage extends PaginaBase {
    get tituloRegistro() { return this.porId('titulo-pantalla'); }
    get inputNombreCompleto() { return this.porId('registro-nombre'); }
    get inputCorreo() { return this.porId('alta-email'); }
    get inputAlias() { return $('(//android.widget.EditText)[3]'); }
    get inputContrasena() { return $('(//android.widget.EditText)[4]'); }
    get inputConfirmarContrasena() { return $('~Confirme su contraseña'); }
    get selectorTipoCliente() { return this.porId('elegir-tipo-cuenta'); }
    get checkCondiciones() { return $('~Acepto las condiciones de uso'); }
    get btnConfirmarAlta() { return this.porId('boton-registrarme'); }

    opcionTipoCliente(tipo) {
        return $(`~Opción ${tipo}`);
    }

    async completarRegistro({ nombreCompleto, correo, alias, contrasena, tipoCliente = 'Cliente' }) {
        await this.inputNombreCompleto.waitForDisplayed({ timeout: 10000 });
        await this.esperarYEscribir(this.inputNombreCompleto, nombreCompleto);
        await this.esperarYEscribir(this.inputCorreo, correo);
        await this.esperarYEscribir(this.inputAlias, alias);
        await this.esperarYEscribir(this.inputContrasena, contrasena);
        await this.esperarYEscribir(this.inputConfirmarContrasena, contrasena);
        await this.ocultarTecladoSiEstaVisible();

        await this.esperarYClickear(this.selectorTipoCliente);
        await this.esperarYClickear(this.opcionTipoCliente(tipoCliente));

        await this.esperarYClickear(this.checkCondiciones);
        await this.esperarYClickear(this.btnConfirmarAlta);
    }

    async verificarRegistroExitoso() {
        await BarraNavegacionPage.tabProductos.waitForDisplayed({ timeout: 15000 });
        await expect(BarraNavegacionPage.tabProductos).toBeDisplayed();
    }
}

export default new RegistroPage();
