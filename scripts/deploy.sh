#!/usr/bin/env bash
# 本機一鍵建置並同步部署至 Hetzner Rocky Linux（可作為 GitHub Actions 備用）
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "${PROJECT_DIR}"

# 可在專案根目錄建立 .env.deploy（已加入 .gitignore）覆寫下列預設值
if [ -f ".env.deploy" ]; then
  # shellcheck disable=SC1091
  source ".env.deploy"
fi

HETZNER_HOST="${HETZNER_HOST:-95.217.152.250}"
HETZNER_USER="${HETZNER_USER:-root}"
HETZNER_PORT="${HETZNER_PORT:-22}"
HETZNER_DEPLOY_PATH="${HETZNER_DEPLOY_PATH:-/var/www/photo}"
SSH_KEY_ARG=()
if [ -n "${HETZNER_SSH_KEY_PATH:-}" ]; then
  SSH_KEY_ARG=(-i "${HETZNER_SSH_KEY_PATH}")
fi

echo "==> [1/3] 建置正式版 PWA (dist/)..."
npm run build

echo "==> [2/3] 透過 rsync 同步至 ${HETZNER_USER}@${HETZNER_HOST}:${HETZNER_DEPLOY_PATH}/ ..."
ssh "${SSH_KEY_ARG[@]}" -p "${HETZNER_PORT}" "${HETZNER_USER}@${HETZNER_HOST}" \
  "mkdir -p '${HETZNER_DEPLOY_PATH}'"

rsync -avz --delete \
  -e "ssh ${SSH_KEY_ARG[*]} -p ${HETZNER_PORT}" \
  dist/ "${HETZNER_USER}@${HETZNER_HOST}:${HETZNER_DEPLOY_PATH}/"

echo "==> [3/3] 修正 Rocky Linux SELinux 檔案標籤..."
ssh "${SSH_KEY_ARG[@]}" -p "${HETZNER_PORT}" "${HETZNER_USER}@${HETZNER_HOST}" \
  "if command -v restorecon >/dev/null 2>&1; then restorecon -RF '${HETZNER_DEPLOY_PATH}' 2>/dev/null || true; fi"

echo "✅ 部署完成！請開啟：http://${HETZNER_HOST}/photo/"
