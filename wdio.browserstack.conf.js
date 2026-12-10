// Ejecución en BROWSERSTACK App Automate (la usa el pipeline de Jenkins).
// Reutiliza toda la configuración local (features, cucumber, allure, capturas)
// y solo cambia: servidor remoto, credenciales, dispositivo y servicio browserstack.
const path = require('path');
const { config: base } = require('./wdio.conf.js');

const required = ['BROWSERSTACK_USERNAME', 'BROWSERSTACK_ACCESS_KEY'];
const missing = required.filter((name) => !process.env[name]);
if (missing.length) {
    throw new Error(`Faltan variables de entorno: ${missing.join(', ')} (no guardes credenciales en el repo)`);
}

// Si ya subiste la app a BrowserStack podés pasar su bs://...; si no, se sube el apk del repo.
const APP = process.env.BROWSERSTACK_APP_URL || path.resolve(__dirname, process.env.APK || 'tienda-qa-2.apk');

exports.config = {
    ...base,

    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,
    protocol: 'https',
    hostname: 'hub.browserstack.com',
    port: 443,
    path: '/wd/hub',

    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 300,
        'bstack:options': {
            deviceName: process.env.BROWSERSTACK_DEVICE || 'Google Pixel 9',
            platformVersion: process.env.BROWSERSTACK_OS_VERSION || '15.0',   // Android 15
            projectName: 'QA2 - Examen Final Mobile',
            buildName: `Tienda QA - Jenkins #${process.env.BUILD_NUMBER || 'local'}`,
            debug: true,
            networkLogs: false,
        },
    }],

    services: [
        ['browserstack', {
            app: APP,
            browserstackLocal: false,
            testObservability: false,
        }],
    ],

    connectionRetryTimeout: 300000,
    connectionRetryCount: 2,
};
