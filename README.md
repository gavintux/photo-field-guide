# 光影口袋 · Photo Field Guide

專為 **Nikon（Z6 III / Z50 / Z fc / D7100）**、**Apple（iPhone 17 Pro / 14 Max / 13 Pro）**、**Canon EOS 60D**、**Sony ILCE-6400 (α6400)** 共 9 款機種打造的隨身攝影與操作速查 PWA 工具。手機開啟後可「加入主畫面」，無網路時也能完整離線查閱。

## 核心功能

1. **依品牌分類的「手上機種」切換器**：支援 Nikon / Apple / Canon / Sony 品牌分組快速挑選，自動切換等效焦段或 iPhone 鏡頭倍率（0.5x / 1x / 2x / 3x / 4x / 8x）、ISO 上限與防手震提醒。
2. **情境速查（23 大實戰場景）**：快速查閱快門、光圈、ISO、測光、對焦、色溫 K 值、取景構圖、現場步驟與拍壞急救對策，支援收藏常用情境。
3. **色溫救星（互動視覺模擬器）**：
   - 選擇 8 種現場光源，即時拖動相機 K 值（2500K–10000K）與綠-洋紅偏移（G ↔ M），直覺觀察白襯衫與膚色變化。
   - 內建「畫面太黃 / 太藍 / 發綠 / 夕陽洗白 / 混光」5 大急救卡與各機種調整路徑。
4. **直方圖教室（互動模擬・波形速查・實戰教導）**：
   - 拖動 EV 曝光補償滑桿（`-2.5 EV` 至 `+2.5 EV`），即時觀察 5 大明暗區間波形與左右撞牆剪裁警示。
   - 收錄 6 種實戰波形快速對照（含低調夜景與高調雪景誤區）、ETTR 向右曝光、RGB 三色通道防爆色教學與各機種直方圖開啟路徑。
5. **姿勢與取景教練**：
   - 14 種單人、男生、情侶、親子團體與咖啡廳擺姿，附 **SVG 動作圖解** 與 **「直接照唸」引導台詞**，加上「手不知道放哪裡 8 招」速答。
   - 8 種取景與構圖圖解（含人像裁切安全線與關節禁忌線）。
6. **機種功能速查（21 項常忘記的設定）**：搜尋「直方圖、縮時、反光鏡預鎖、後鍵對焦、ProRAW、斑馬紋、自訂白平衡、格式化…」即刻顯示操作路徑，支援單機大字模式或依品牌並排對照。
6. **出發前 10 秒檢查清單 + 日／夜間主題切換**：夜間外拍不刺眼、大太陽下可切淺色高對比模式。

---

## 本機開發

```bash
npm install
npm run dev       # 本機預覽：http://localhost:5173/photo/
npm run build     # 建置正式版至 dist/
```

---

## GitHub Actions 自動部署至 Hetzner Rocky Linux

本專案附有現成的 GitHub Actions 自動部署設定範本 [`deploy/github-actions-deploy.yml`](deploy/github-actions-deploy.yml)。將其複製（或於 GitHub 網頁版新增）為 `.github/workflows/deploy.yml` 後，每次 `push` 到 `main` 分支即會自動建置並 `rsync` 至 `http://95.217.152.250/photo/`。

### 步驟 1：Rocky Linux 伺服器一次性設定（保留現有網站服務）

登入伺服器後執行 [`deploy/rocky-server-setup.sh`](deploy/rocky-server-setup.sh)（或手動將 [`deploy/nginx-photo.conf`](deploy/nginx-photo.conf) 加入您現有 Nginx 的 `server {}` 區塊）：

```bash
# 確認 /var/www/photo 具備正確 SELinux httpd_sys_content_t 標籤並重載 Nginx
sudo bash deploy/rocky-server-setup.sh
```

> **Rocky Linux SELinux 提示**：若未使用腳本，手動建立目錄後請執行 `sudo restorecon -Rv /var/www/photo` 或 `sudo chcon -R -t httpd_sys_content_t /var/www/photo`，避免 Nginx 回傳 403。

### 步驟 2：在 GitHub Repo 設定 Secrets

前往 `https://github.com/gavintux/photo-field-guide/settings/secrets/actions` 新增：

| Secret 名稱 | 說明 | 範例 |
| --- | --- | --- |
| `HETZNER_HOST` | 伺服器 IP 或網域 | `95.217.152.250` |
| `HETZNER_USER` | SSH 登入帳號 | `root` 或您的部署使用者 |
| `HETZNER_SSH_KEY` | 部署用 SSH 私鑰內容（完整 PEM/OpenSSH key） | `-----BEGIN OPENSSH PRIVATE KEY-----...` |
| `HETZNER_PORT` | （選填）SSH 埠號，預設 `22` | `22` |
| `HETZNER_DEPLOY_PATH` | （選填）伺服器靜態檔路徑，預設 `/var/www/photo` | `/var/www/photo` |

### 步驟 3：本機一鍵部署（備用方案）

也可從本機直接同步至 Hetzner：

```bash
HETZNER_USER=root ./scripts/deploy.sh
# 或建立不進版控的 .env.deploy 檔案設定 HETZNER_USER / HETZNER_SSH_KEY_PATH
```
