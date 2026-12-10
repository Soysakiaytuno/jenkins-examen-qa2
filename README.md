# Template Móvil QA2 (WDIO v9 + Appium UiAutomator2 + Cucumber + POM + Allure)

Plantilla lista para arrancar cualquier prueba móvil Android del examen en minutos.

## 1. Configuración Rápida (antes de correr)

1. Inicia tu emulador Android y verifica conexión:
   ```powershell
   npm run adb:devices
   ```
2. Abre `wdio.conf.js` y ajusta `APP_CONFIG`:
   - **Si te dan un `.apk`:** cópialo en `./apk/`, cambia `USE_APK = true` y actualiza `apkPath`.
   - **Si la app ya está instalada en el emulador:** deja `USE_APK = false`, abre la app en el emulador y ejecuta para obtener `appPackage` y `appActivity`:
     ```powershell
     adb shell dumpsys window | Select-String "mCurrentFocus"
     ```
3. Reemplaza/duplica los archivos de ejemplo:
   - `pageObjects/ejemploPage.js` (hereda helpers de `pageObjects/basePage.js`)
   - `features/ejemplo.feature`
   - `features/step_definitions/ejemploStep.js` *(se carga automáticamente por wildcard `./features/step_definitions/*.js`)*

## 2. Comandos de Ejecución y Reportes

| Acción | Comando |
| :--- | :--- |
| Ejecutar SOLO Feature 1 | `npx wdio run ./wdio.conf.js --spec ./features/01_iniciar_sesion.feature` |
| Ejecutar SOLO Feature 2 | `npx wdio run ./wdio.conf.js --spec ./features/02_realizar_pedido.feature` |
| Ejecutar SOLO Feature 3 | `npx wdio run ./wdio.conf.js --spec ./features/03_registro_y_pedido.feature` |
| Alternativa por @tag | `npx wdio run ./wdio.conf.js --cucumberOpts.tagExpression="@pedido" (tags: @login, @pedido, @registroPedido)` |
| Ejecutar solo un `@tag` | `npx wdio run ./wdio.conf.js --cucumberOpts.tagExpression="@smoke"` |
| Ejecutar TODAS en conjunto (limpio) | `npm run clean:allure; npm run wdio` |
| Ver el reporte Allure ya generado | `npm run allure:open` |
| Generar y abrir Allure tras una corrida nueva | `npm run allure:serve` |
