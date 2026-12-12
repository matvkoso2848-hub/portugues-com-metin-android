// Build a debug Android .apk locally with Capacitor — no GitHub required.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, execSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const IS_WIN = process.platform === 'win32';
const NPX_CMD = IS_WIN ? 'npx.cmd' : 'npx';
const NPM_CMD = IS_WIN ? 'npm.cmd' : 'npm';

function run(cmd, args, cwd = ROOT) {
  console.log(`\n> ${cmd} ${args.join(' ')}`);
  execFileSync(cmd, args, { cwd, stdio: 'inherit', shell: IS_WIN });
}

function hasCommand(cmd) {
  try {
    execSync(IS_WIN ? `where ${cmd}` : `command -v ${cmd}`, { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}

function detectAndroidSdk() {
  const candidates = [
    process.env.ANDROID_HOME,
    process.env.ANDROID_SDK_ROOT,
    IS_WIN ? path.join(process.env.LOCALAPPDATA || '', 'Android', 'Sdk') : '',
    path.join(os.homedir(), 'Android', 'Sdk'),
    path.join(os.homedir(), 'Library', 'Android', 'sdk')
  ].filter(Boolean);
  return candidates.find(dir => fs.existsSync(dir)) || '';
}

console.log('=== Português com Metin — Construtor Local de APK (sem GitHub) ===');

// 1. Verify prerequisites
if (!hasCommand('java')) {
  console.error('\n[ERRO] Java (JDK 17 ou JDK 21) não foi encontrado no PATH.');
  console.error('Instala o JDK 21 (Eclipse Adoptium Temurin) e volta a executar este script.');
  process.exit(1);
}

const sdkDir = detectAndroidSdk();
if (!sdkDir) {
  console.error('\n[ERRO] Android SDK não foi encontrado.');
  console.error('Instala o Android Studio (ou Android Command-line Tools) e define ANDROID_HOME.');
  console.error('Caminhos verificados: %ANDROID_HOME%, %LOCALAPPDATA%\\Android\\Sdk, ~/Android/Sdk, ~/Library/Android/sdk');
  process.exit(1);
}
process.env.ANDROID_HOME = sdkDir;
process.env.ANDROID_SDK_ROOT = sdkDir;
console.log('Android SDK:', sdkDir);

// 2. Prepare ./www web bundle (all code + 550+ images + static vocab manifest)
run(process.execPath, [path.join(ROOT, 'scripts', 'prepare-android-web.js')]);

// 3. Install Capacitor v6 locally if missing
const capAndroidDir = path.join(ROOT, 'node_modules', '@capacitor', 'android');
const capCliDir = path.join(ROOT, 'node_modules', '@capacitor', 'cli');
if (!fs.existsSync(capAndroidDir) || !fs.existsSync(capCliDir)) {
  run(NPM_CMD, ['install', '--no-save', '@capacitor/core@6', '@capacitor/cli@6', '@capacitor/android@6']);
}

// 4. Initialize & sync Capacitor Android project
const androidDir = path.join(ROOT, 'android');
if (!fs.existsSync(androidDir)) {
  run(NPX_CMD, ['cap', 'add', 'android']);
}
run(NPX_CMD, ['cap', 'sync', 'android']);

// 5. Ensure AndroidManifest.xml has microphone & audio permissions
const manifestPath = path.join(androidDir, 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let xml = fs.readFileSync(manifestPath, 'utf8');
  const perms = [
    'android.permission.INTERNET',
    'android.permission.RECORD_AUDIO',
    'android.permission.MODIFY_AUDIO_SETTINGS'
  ];
  for (const p of perms) {
    if (!xml.includes(p)) {
      xml = xml.replace('<application', `<uses-permission android:name="${p}" />\n    <application`);
    }
  }
  fs.writeFileSync(manifestPath, xml, 'utf8');
}

// 6. Ensure local.properties points Gradle to the detected Android SDK
const localProps = path.join(androidDir, 'local.properties');
const escapedSdk = sdkDir.replace(/\\/g, '\\\\').replace(/:/g, '\\:');
fs.writeFileSync(localProps, `sdk.dir=${escapedSdk}\n`, 'utf8');

// 7. Copy launcher icons
const icon512 = path.join(ROOT, 'assets', 'icons', 'icon-512.png');
const icon192 = path.join(ROOT, 'assets', 'icons', 'icon-192.png');
const mipmaps = [
  ['mipmap-xxxhdpi', icon512],
  ['mipmap-xxhdpi', icon192],
  ['mipmap-xhdpi', icon192],
  ['mipmap-hdpi', icon192],
  ['mipmap-mdpi', icon192]
];
for (const [folder, srcIcon] of mipmaps) {
  if (!fs.existsSync(srcIcon)) continue;
  const destDir = path.join(androidDir, 'app', 'src', 'main', 'res', folder);
  fs.mkdirSync(destDir, { recursive: true });
  fs.copyFileSync(srcIcon, path.join(destDir, 'ic_launcher.png'));
  fs.copyFileSync(srcIcon, path.join(destDir, 'ic_launcher_round.png'));
}

// 8. Build debug APK with Gradle
const gradlew = IS_WIN ? path.join(androidDir, 'gradlew.bat') : path.join(androidDir, 'gradlew');
if (!IS_WIN && fs.existsSync(gradlew)) {
  fs.chmodSync(gradlew, 0o755);
}
run(gradlew, ['assembleDebug'], androidDir);

// 9. Copy APK to workspace root
const builtApk = path.join(androidDir, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
const outApk = path.join(ROOT, 'portugues-com-metin.apk');
if (!fs.existsSync(builtApk)) {
  console.error('\n[ERRO] O Gradle terminou mas app-debug.apk não foi encontrado.');
  process.exit(1);
}
fs.copyFileSync(builtApk, outApk);
console.log(`\n[SUCESSO] APK pronto em: ${outApk}`);
