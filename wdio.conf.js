const path = require('path');

// ============================================================
// CONFIGURACIÓN RÁPIDA DE LA APP BAJO PRUEBA (EDITAR EN EXAMEN)
// ============================================================
const USE_APK = false; // Cambia a true si te entregan un archivo .apk en ./apk/

const APP_CONFIG = {
    deviceName: process.env.DEVICE_NAME || 'emulator-5554',
    platformVersion: process.env.PLATFORM_VERSION || '17',
    apkPath: path.resolve(__dirname, 'apk', 'app-debug.apk'),
    appPackage: process.env.APP_PACKAGE || 'test.tiendaqa.mobile',
    appActivity: process.env.APP_ACTIVITY || 'test.tiendaqa.mobile.MainActivity',
};

const androidCapability = {
    platformName: 'Android',
    'appium:deviceName': APP_CONFIG.deviceName,
    'appium:platformVersion': APP_CONFIG.platformVersion,
    'appium:automationName': 'UiAutomator2',
    'appium:newCommandTimeout': 300,
    'appium:autoGrantPermissions': true,
    'appium:noReset': false,
    'appium:settings[waitForIdleTimeout]': 0,
    ...(USE_APK
        ? { 'appium:app': APP_CONFIG.apkPath }
        : {
              'appium:appPackage': APP_CONFIG.appPackage,
              'appium:appActivity': APP_CONFIG.appActivity,
          }),
};

exports.config = {
    // ====================
    // Runner & Appium Local
    // ====================
    runner: 'local',
    port: 4723,

    // --- DESCOMENTAR SOLO SI PIDEN BROWSERSTACK (y comentar `port: 4723` y `services: ['appium']`) ---
    // user: process.env.BROWSERSTACK_USER,
    // key: process.env.BROWSERSTACK_KEY,
    // hostname: 'hub.browserstack.com',
    // port: 443,
    // path: '/wd/hub',
    // protocol: 'https',

    // ==================
    // Specify Test Files
    // ==================
    specs: ['./features/**/*.feature'],
    exclude: [],

    // ============
    // Capabilities
    // ============
    maxInstances: 1,
    capabilities: [androidCapability],

    // ===================
    // Test Configurations
    // ===================
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    services: ['appium'],
    framework: 'cucumber',

    reporters: [
        'spec',
        [
            'allure',
            {
                outputDir: 'allure-results',
                disableWebdriverStepsReporting: true,
                disableWebdriverScreenshotsReporting: false,
                useCucumberStepReporter: true,
            },
        ],
    ],

    cucumberOpts: {
        require: [
            './features/step_definitions/iniciarSesionStep.js',
            './features/step_definitions/realizarPedidoStep.js',
            './features/step_definitions/registroPedidoStep.js',
        ],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        name: [],
        snippets: true,
        source: true,
        strict: false,
        tagExpression: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false,
        failAmbiguousDefinitions: true,
    },

    // =====
    // Hooks
    // =====
    before: async function () {
        // Evita bloqueos en pantallas con animaciones, relojes o contadores
        await driver.updateSettings({ waitForIdleTimeout: 0 });
    },

    afterStep: async function () {
        await browser.takeScreenshot();
    },

    afterScenario: async function (world, result) {
        if (result.passed === false) {
            await browser.takeScreenshot();
        }
    },
};
