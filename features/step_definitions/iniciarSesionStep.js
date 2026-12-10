import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginPage from '../../pageObjects/loginPage.js';
import ProductosPage from '../../pageObjects/productosPage.js';

Given('la aplicación Tienda QA está abierta en la pantalla de inicio de sesión', async () => {
    await LoginPage.verificarPantallaLogin();
});

When('inicio sesión con el usuario {string} y la contraseña {string}', async (usuario, contrasena) => {
    await LoginPage.iniciarSesion(usuario, contrasena);
});

Then('debería acceder correctamente a la aplicación', async () => {
    await LoginPage.verificarAccesoExitoso();
    await ProductosPage.verificarCatalogoVisible();
});
