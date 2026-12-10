// Ejecución LOCAL: emulador Android + servidor Appium (npm run appium)
const path = require('path');
const allureReporter = require('@wdio/allure-reporter').default;

const APK = process.env.APK || 'tienda-qa-2.apk';

exports.config = {
    runner: 'local',

    protocol: 'http',
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',

    specs: ['./features/**/*.feature'],
    exclude: [],
    maxInstances: 1,

    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': process.env.DEVICE || 'emulator-5554',
        'appium:app': path.resolve(__dirname, APK),            // el apk está en la raíz del proyecto
        'appium:appPackage': 'test.tiendaqa.mobile',
        'appium:appActivity': '.MainActivity',
        'appium:autoGrantPermissions': true,
        'appium:noReset': false,
        'appium:newCommandTimeout': 300,
        'appium:adbExecTimeout': 60000,
        'appium:uiautomator2ServerInstallTimeout': 120000,
        'appium:uiautomator2ServerLaunchTimeout': 120000,
    }],

    logLevel: 'error',
    bail: 0,
    waitforTimeout: 15000,
    connectionRetryTimeout: 300000, // 1ra sesión en emulador recién prendido es lenta
    connectionRetryCount: 3,

    framework: 'cucumber',
    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: true,   // las capturas se adjuntan a mano en afterStep
            useCucumberStepReporter: true,
        }],
    ],

    cucumberOpts: {
        require: [
            './features/support/**/*.js',
            './features/step_definitions/**/*.js',
        ],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        name: [],
        snippets: true,
        source: true,
        strict: false,
        tags: '',
        timeout: 120000,
        ignoreUndefinedDefinitions: false,
    },

    // Captura de pantalla después de CADA step (pase o falle) adjunta al reporte Allure
    afterStep: async function (step, scenario, result) {
        const png = await browser.takeScreenshot();
        const estado = result.passed ? 'OK' : 'FALLÓ';
        allureReporter.addAttachment(`[${estado}] ${step.text}`, Buffer.from(png, 'base64'), 'image/png');
    },
};
