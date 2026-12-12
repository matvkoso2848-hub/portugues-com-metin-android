# "Português com Metin" — Correr offline ou compilar APK (sem GitHub)

Este pacote contém **todos os ficheiros da aplicação** prontos para correr no teu computador ou compilar o ficheiro `.apk` Android localmente, **sem precisar do GitHub**.

---

## Opção 1 — Instalar já no Android em 1 toque (PWA nativo)
1. Abre a aplicação no **Google Chrome** do telemóvel Android.
2. Toca em **📲 Instalar App** no cabeçalho (ou no menu `⋮` → *Instalar aplicação* / *Adicionar ao ecrã inicial*).
3. A aplicação instala-se com o ícone próprio, abre em ecrã inteiro, funciona offline e suporta microfone + voz.

---

## Opção 2 — Compilar o `.apk` no teu computador (SEM GitHub)
Requisitos gratuitos no computador: **Node.js 20+**, **Java JDK 21** e **Android SDK** (Android Studio ou *Command-line Tools*).

### Windows
1. Extrai este `.zip` para uma pasta.
2. Faz duplo clique em **`build-apk.bat`** (ou executa `node scripts/build-local-apk.js` no terminal).
3. O ficheiro **`portugues-com-metin.apk`** será criado automaticamente nesta mesma pasta.

### macOS / Linux
```bash
chmod +x build-apk.sh
./build-apk.sh
```
*(Ou diretamente: `node scripts/build-local-apk.js`)*

Depois envia **`portugues-com-metin.apk`** para o teu telemóvel Android e instala-o.

---

## Opção 3 — Correr a aplicação localmente no computador (sem Internet)
```bash
node server.js
```
Depois abre **`http://localhost:3000`** no navegador (ou no telemóvel ligado ao mesmo Wi-Fi usando o IP do computador).

---

## Opção 4 — Compilar `.apk` na nuvem (opcional, se usares GitHub)
O ficheiro `.github/workflows/build-android-apk.yml` também está incluído caso algum dia queiras gerar o `.apk` automaticamente em **GitHub Actions → Build Android APK**.
