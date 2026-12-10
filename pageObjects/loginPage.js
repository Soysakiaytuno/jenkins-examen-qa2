import PaginaBase from './paginaBase.js';
import BarraNavegacionPage from './barraNavegacionPage.js';

class LoginPage extends PaginaBase {
    get tituloPantalla() { return this.porId('titulo-pantalla'); }
    get inputUsuario() { return this.porId('usuario-login'); }
    get inputContrasena() { return $('//android.widget.EditText[@password="true"]'); }
    get btnIngresar() { return $('~Entrar con mis datos'); }
    get btnCrearCuenta() { return $('~Crear una cuenta nueva'); }
    get mensajeError() { return this.porId('mensaje-error-ingreso'); }

    async verificarPantallaLogin() {
        await this.inputUsuario.waitForDisplayed({ timeout: 10000 });
        await expect(this.btnIngresar).toBeDisplayed();
    }

    async iniciarSesion(usuario, contrasena) {
        await this.esperarYEscribir(this.inputUsuario, usuario);
        await this.esperarYEscribir(this.inputContrasena, contrasena);
        await this.ocultarTecladoSiEstaVisible();
        await this.esperarYClickear(this.btnIngresar);
    }

    async irARegistro() {
        await this.esperarYClickear(this.btnCrearCuenta);
    }

    async verificarAccesoExitoso() {
        await BarraNavegacionPage.tabProductos.waitForDisplayed({ timeout: 10000 });
        await expect(BarraNavegacionPage.tabProductos).toBeDisplayed();
        await expect(BarraNavegacionPage.tabCarrito).toBeDisplayed();
    }
}

export default new LoginPage();
