# Examen Final QA2: Automatización Mobile "Tienda QA"

Stack: **JavaScript + WebdriverIO 9 + Appium (UiAutomator2) + POM + Cucumber + Allure**, con ejecución en **Jenkins + BrowserStack**.

## Incisos
| Inciso | Feature | Tag |
|---|---|---|
| 1. Login | `features/login.feature` | `@login` |
| 2. Login → ficha → carrito → checkout → confirmar (entrega a **5 días**) | `features/compra_usuario_existente.feature` | `@compra5dias` |
| 3. Registro → login → ficha → carrito → checkout → confirmar (entrega a **3 días**) | `features/compra_usuario_nuevo.feature` | `@compra3dias` |
| 4. Pipeline Jenkins + BrowserStack | `Jenkinsfile` + `wdio.browserstack.conf.js` | todos |

## Estructura (POM)
```
tienda-qa-2.apk
pageObjects/
  basePage.js        helpers comunes (tap, type, scroll, reset, captura)
  loginPage.js  registroPage.js  catalogoPage.js  productoPage.js
  carritoPage.js  checkoutPage.js  pedidosPage.js
features/
  *.feature
  step_definitions/  loginSteps.js  registroSteps.js  compraSteps.js   (en español)
  support/           hooks.js (Before: reset de datos)  contexto.js (datos compartidos)
wdio.conf.js                 ejecución local (emulador)
wdio.browserstack.conf.js    ejecución BrowserStack (hereda de wdio.conf.js)
Jenkinsfile
```

## Detalles de la app que hay que tener en cuenta
- Los `resource-id` **no tienen el prefijo del paquete** (`entrada-usuario-tienda`), así que `id=` no los encuentra; se usa `UiSelector().resourceId(...)`.
- Algunos campos no tienen id (contraseña, nombre, correo): se ubican por `className EditText instance(n)`.
- **Pedido mínimo Bs 50** después del descuento: PR001 (Bs 49,99) no alcanza; por eso se usan PR003 y PR004.
- **No hay entregas los domingos.** Si hoy + N días cae domingo, se elige el lunes (el 10/12/2026, +3 días = domingo 13, así que queda el lunes 14).
- Límite de **2 pedidos activos** por cliente: el hook `Before` reinicia los datos con el enlace `tiendaqa://reset`.
- El botón "Continuar con el pedido" queda tapado por la barra de pestañas: primero se scrollea al final.

## Capturas en Allure
`afterStep` en `wdio.conf.js` toma una captura después de **cada** step y la adjunta al reporte, marcada `[OK]` o `[FALLÓ]`.

## Ejecutar local
```bash
~/Library/Android/sdk/emulator/emulator -avd Pixel_4     # terminal 1
npm run appium                                           # terminal 2
npm test                                                 # terminal 3 (o test:login / test:compra5dias / test:compra3dias)
npm run allure:generate && npm run allure:open
```

## Ejecutar en BrowserStack (local)
```bash
export BROWSERSTACK_USERNAME='...'
export BROWSERSTACK_ACCESS_KEY='...'
npm run test:browserstack      # sube tienda-qa-2.apk automáticamente (o usá BROWSERSTACK_APP_URL=bs://...)
```
Dispositivo por defecto: Google Pixel 9, Android 15. Se puede cambiar con `BROWSERSTACK_DEVICE` y `BROWSERSTACK_OS_VERSION`.

## Jenkins
1. Subir el proyecto a GitHub (incluye `tienda-qa-2.apk`, `Jenkinsfile`, `package-lock.json`).
2. Manage Jenkins → Tools: NodeJS con nombre **`NodeJS24`** y Allure Commandline con nombre **`Allure`**.
3. Manage Jenkins → Credentials: **Username with password**, ID **`browserstack-qa2`** (usuario = BrowserStack username, contraseña = access key).
4. Nuevo Item → Pipeline → *Pipeline script from SCM* → Git → URL del repo → rama `*/main` → Script Path `Jenkinsfile`.
5. **Build Now**, y revisar el Allure Report en Jenkins y la sesión en el dashboard de BrowserStack App Automate.
