// Configuración separada para BrowserStack App Automate (usada desde Jenkins o local)
// Requiere variables de entorno:
//   BROWSERSTACK_USERNAME   -> Usuario de BrowserStack
//   BROWSERSTACK_ACCESS_KEY -> Access Key de BrowserStack
//   BROWSERSTACK_APP_ID     -> App ID devuelto al subir el .apk (ej. bs://xxxxxxxxxxxx)

exports.config = {
    runner: 'local',
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,
    hostname: 'hub.browserstack.com',
    port: 443,
    path: '/wd/hub',
    protocol: 'https',

    specs: ['./features/**/*.feature'],
    exclude: [],

    maxInstances: 1,
    capabilities: [
        {
            platformName: 'Android',
            'appium:automationName': 'UiAutomator2',
            'appium:deviceName': process.env.BROWSERSTACK_DEVICE || 'Google Pixel 8',
            'appium:platformVersion': process.env.BROWSERSTACK_OS_VERSION || '14.0',
            'appium:app': process.env.BROWSERSTACK_APP_ID,
            'appium:autoGrantPermissions': true,
            'appium:noReset': false,
            'appium:settings[waitForIdleTimeout]': 0,
            'bstack:options': {
                projectName: 'QA2 Tienda QA Movil',
                buildName: process.env.BUILD_TAG || 'Build Local BrowserStack',
                sessionName: 'Suite E2E Tienda QA',
                debug: true,
                networkLogs: true,
            },
        },
    ],

    logLevel: 'info',
    bail: 0,
    waitforTimeout: 15000,
    connectionRetryTimeout: 180000,
    connectionRetryCount: 3,

    services: [],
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
        timeout: 90000,
        ignoreUndefinedDefinitions: false,
        failAmbiguousDefinitions: true,
    },

    before: async function () {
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
