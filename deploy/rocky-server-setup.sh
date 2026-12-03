#!/usr/bin/env bash
# ==============================================================================
# Rocky Linux 伺服器一次性初始化腳本（請在 95.217.152.250 以 root 執行）
# 功能：建立 /var/www/photo、設定 SELinux 標籤、掛載 Nginx /photo/ 子路徑
# ==============================================================================
set -euo pipefail

DEPLOY_DIR="/var/www/photo"
NGINX_INCLUDE="/etc/nginx/default.d/photo-field-guide.conf"

echo "==> 1. 建立部署目錄 ${DEPLOY_DIR}"
mkdir -p "${DEPLOY_DIR}"
chmod 755 "${DEPLOY_DIR}"

echo "==> 2. 設定 Rocky Linux SELinux Context (httpd_sys_content_t)"
if command -v semanage >/dev/null 2>&1; then
  semanage fcontext -a -t httpd_sys_content_t "${DEPLOY_DIR}(/.*)?" 2>/dev/null || \
    semanage fcontext -m -t httpd_sys_content_t "${DEPLOY_DIR}(/.*)?"
fi
if command -v restorecon >/dev/null 2>&1; then
  restorecon -Rv "${DEPLOY_DIR}"
elif command -v chcon >/dev/null 2>&1; then
  chcon -R -t httpd_sys_content_t "${DEPLOY_DIR}"
fi

echo "==> 3. 寫入 Nginx 子路徑設定至 ${NGINX_INCLUDE}"
mkdir -p /etc/nginx/default.d
cat <<'EOF' > "${NGINX_INCLUDE}"
location = /photo {
    return 301 /photo/;
}

location ^~ /photo/ {
    root /var/www;
    index index.html;
    try_files $uri $uri/ /photo/index.html;

    location ~* ^/photo/(index\.html|sw\.js|manifest\.json)$ {
        root /var/www;
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }

    location ~* ^/photo/assets/ {
        root /var/www;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

echo "==> 4. 驗證並重載 Nginx"
nginx -t && systemctl reload nginx

echo "✅ Rocky Linux 伺服器初始化完成！"
