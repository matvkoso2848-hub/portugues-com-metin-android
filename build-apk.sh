#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
echo "=== Português com Metin — Gerador Local de APK (sem GitHub) ==="
if ! command -v node >/dev/null 2>&1; then
  echo "[ERRO] Node.js 20+ não encontrado. Instala Node.js primeiro."
  exit 1
fi
node scripts/build-local-apk.js
echo "Concluído! Ficheiro pronto: $(pwd)/portugues-com-metin.apk"
