export default class PaginaBase {
    porId(resourceId) {
        return $(`android=new UiSelector().resourceId("${resourceId}")`);
    }

    async esperarYClickear(elemento, timeout = 10000) {
        await elemento.waitForDisplayed({ timeout });
        await elemento.click();
    }

    async esperarYEscribir(elemento, valor, timeout = 10000) {
        await elemento.waitForDisplayed({ timeout });
        await elemento.click();
        await elemento.clearValue();
        await elemento.setValue(valor);
    }

    async obtenerTexto(elemento, timeout = 10000) {
        await elemento.waitForDisplayed({ timeout });
        return await elemento.getText();
    }

    async esVisible(elemento, timeout = 5000) {
        try {
            await elemento.waitForDisplayed({ timeout });
            return await elemento.isDisplayed();
        } catch {
            return false;
        }
    }

    async desplazarseHastaTexto(texto) {
        return await $(
            `android=new UiScrollable(new UiSelector().scrollable(true)).scrollTextIntoView("${texto}")`
        );
    }

    async ocultarTecladoSiEstaVisible() {
        try {
            if (await driver.isKeyboardShown()) {
                await driver.hideKeyboard();
            }
        } catch {
            // Ignorar si no hay teclado visible
        }
    }

    generarDatosUsuarioUnico() {
        const sufijo = Date.now().toString().slice(-6);
        return {
            nombreCompleto: 'Usuario Prueba QA',
            correo: `usuario${sufijo}@correo.test`,
            alias: `userqa${sufijo}`,
            contrasena: 'Tienda123!',
            tipoCliente: 'Cliente',
        };
    }
}
