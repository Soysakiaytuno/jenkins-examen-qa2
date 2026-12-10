import { When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../../pageObjects/loginPage.js';
import RegistroPage from '../../pageObjects/registroPage.js';
import ProductosPage from '../../pageObjects/productosPage.js';

let datosNuevoUsuario = null;

When('creo un nuevo usuario en la pantalla de registro', async () => {
    datosNuevoUsuario = RegistroPage.generarDatosUsuarioUnico();
    await LoginPage.irARegistro();
    await RegistroPage.completarRegistro(datosNuevoUsuario);
});

When('inicio sesión con el nuevo usuario creado', async () => {
    await LoginPage.verificarPantallaLogin();
    await LoginPage.iniciarSesion(datosNuevoUsuario.alias, datosNuevoUsuario.contrasena);
});

Then('el nuevo usuario debería quedar registrado e ingresar a la aplicación', async () => {
    await LoginPage.verificarAccesoExitoso();
    await ProductosPage.verificarCatalogoVisible();
});
