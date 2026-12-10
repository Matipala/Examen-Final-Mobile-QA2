#!/bin/sh
# Sube el APK a BrowserStack App Automate e imprime la URL bs://...
# Usa las variables BROWSERSTACK_USERNAME y BROWSERSTACK_ACCESS_KEY (no se guardan en el repo).
set -e
APK="${APK:-tienda-qa-2.apk}"

if [ -z "$BROWSERSTACK_USERNAME" ] || [ -z "$BROWSERSTACK_ACCESS_KEY" ]; then
  echo "Faltan BROWSERSTACK_USERNAME / BROWSERSTACK_ACCESS_KEY" >&2
  exit 1
fi

echo "Subiendo $APK a BrowserStack..." >&2
RESPUESTA=$(curl -sS --retry 3 --max-time 600 \
  -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
  -F "file=@$APK")

APP_URL=$(printf '%s' "$RESPUESTA" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const j=JSON.parse(s);if(!j.app_url){console.error("Error de BrowserStack: "+s);process.exit(1)}console.log(j.app_url)})')
echo "APK subido: $APP_URL" >&2
echo "$APP_URL"
