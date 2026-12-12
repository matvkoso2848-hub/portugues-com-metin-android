# Empacotar "Português com Metin" como APK Android

Este kit inclui toda a configuração pronta para gerar o ficheiro `.apk` para Android com **Capacitor** e **GitHub Actions** (sem precisar de instalar Android Studio no computador).

## Opção 1 — Instalar já no Android em 1 toque (PWA nativo)
1. Abre a aplicação no **Google Chrome** no telemóvel Android.
2. Toca em **📲 Instalar App** no cabeçalho (ou menu `⋮` → *Instalar aplicação* / *Adicionar ao ecrã inicial*).
3. A aplicação instala-se com o ícone próprio, abre em ecrã inteiro, funciona offline e suporta microfone + síntese de voz.

## Opção 2 — Gerar o ficheiro `.apk` automaticamente no GitHub
1. Coloca estes ficheiros na raiz do teu repositório GitHub (`matvkoso2848-hub/App`):
   - `capacitor.config.json`
   - `scripts/prepare-android-web.js`
   - `.github/workflows/build-android-apk.yml`
   - `assets/icons/*` e `manifest.webmanifest`
2. Faz **push** para o ramo `main` (ou vai a **Actions → Build Android APK → Run workflow**).
3. Quando terminar (~2–3 minutos), descarrega o artefacto **`portugues-com-metin-apk`** e instala o `portugues-com-metin.apk` no teu Android.

## Opção 3 — Compilar `.apk` localmente (computador com Node 20 + Java 21 + Android SDK)
```bash
node scripts/prepare-android-web.js
npm install --no-save @capacitor/core@6 @capacitor/cli@6 @capacitor/android@6
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
# O APK fica em: android/app/build/outputs/apk/debug/app-debug.apk
```
