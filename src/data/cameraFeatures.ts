import { CameraFeature } from '../types';

export const CAMERA_FEATURES: CameraFeature[] = [
  {
    id: 'kelvin-wb',
    title: '手動設定色溫（K 值）與白平衡微調（G-M / A-B）',
    englishTitle: 'Kelvin WB & Tint Shift',
    category: 'wb_exposure',
    whenNeeded: '拍夕陽怕變淡、夜市/黃光室內去蠟黃、商場日光燈去除綠臉時',
    keywords: ['色溫', '白平衡', 'K值', 'kelvin', 'wb', '偏黃', '偏綠', '洋紅', 'shift', 'tint'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: '按「i」鍵 → 白平衡 → 選 K（選擇色溫）',
        path: '按「i」鍵 → 白平衡 → 選「K」→ 轉副指令轉盤調 K 值（2500–10000K）；若要修綠偏/洋紅，在白平衡項目按方向鍵「右」進 A-B / G-M 十字座標微調。',
        note: '可把「白平衡」放在 i 選單第一格，單手轉盤 2 秒完成！',
      },
      z50: {
        supported: true,
        shortcut: '按「i」鍵 → 白平衡 → 選 K（選擇色溫）',
        path: '① 按「i」鍵 → 選「白平衡」→ 轉主轉盤選「K」→ 轉前副轉盤直接改 K 值（2500–10000K）\n② G-M 微調：在 i 選單白平衡選項目時按「下鍵」或至相片拍攝選單進白平衡按右鍵調座標。',
        note: '操作邏輯跟 Z6 III 幾乎完全一樣，螢幕即時預覽色調變化！',
      },
      zfc: {
        supported: true,
        shortcut: '按「i」鍵 → 白平衡 → 選 K（選擇色溫）',
        path: '① 按「i」鍵 → 選「白平衡」→ 轉後主轉盤選「K」→ 轉前副轉盤調整 K 值（2500–10000K）\n② G-M 微調：於 MENU 相片拍攝選單 → 白平衡 → 選項目按方向鍵「右」調整 A-B / G-M 座標。',
        note: '無反 EVF 與側翻螢幕會即時預覽色溫結果，邊轉邊看最直覺！',
      },
      d7100: {
        supported: true,
        shortcut: '按住機背左側「WB」鍵 + 雙轉盤',
        path: '① 按住左側「WB」鍵 + 轉「後主轉盤」切到「K」\n② 繼續按住「WB」鍵 + 轉「前副轉盤」直接改 K 值（2500–10000K）\n③ G-M 微調：MENU → 拍攝選單 → 白平衡 → 選項目按「右」調座標。',
        note: '實體鍵直調超快，機頂螢幕即時顯示 K 值！',
      },
      '60d': {
        supported: true,
        shortcut: '按「Q」鍵 → 白平衡選 K → 設定色溫',
        path: '① 按「Q」鍵 → 移至白平衡選「K（色溫）」\n② 進 MENU 紅色拍攝選單 2 → 「色溫」→ 轉轉盤選 2500–10000K\n③ G-M 微調：MENU 紅2 → 「白平衡偏移/包圍」用十字鍵將白點往 M（洋紅）移 1–2 格。',
        note: '60D 需先選白平衡為 K，色溫數值才會生效。',
      },
      a6400: {
        supported: true,
        shortcut: '按「Fn」鍵 → 白平衡 → 色溫/濾鏡',
        path: '① 按「Fn」→ 選「白平衡」→ 往下捲到最底「色溫/濾鏡（C.Temp./Filter）」\n② 按方向鍵「右」進入：上下調 K 值（2500–9900K），再按右可調 A-B / G-M 十字軸。',
        note: 'Sony 室內常微偏綠，拍人像把座標往 M+1、A+0.5 推非常自然！',
      },
    },
  },
  {
    id: 'custom-wb',
    title: '自訂白平衡（現場灰卡／白紙精準校色）',
    englishTitle: 'Custom / Preset White Balance (PRE)',
    category: 'wb_exposure',
    whenNeeded: '複雜混合光源（婚宴、餐廳、展場）怎麼調 K 值都不準時的大絕招',
    keywords: ['自訂白平衡', '手動白平衡', '灰卡', '白紙', 'PRE', 'custom wb'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: 'i 選單 → 白平衡 → PRE 手動預設 → 長按 OK',
        path: '① 按「i」→ 白平衡 → 選「PRE 手動預設」（選 d-1～d-6）\n② 長按「OK」直到觀景窗/螢幕閃爍 PRE\n③ 把測光框對準現場光下的白紙或 18% 灰卡按快門，顯示「已取得資料」即完成。',
      },
      z50: {
        supported: true,
        shortcut: 'i 選單 → 白平衡 → PRE 手動預設 → 長按 OK',
        path: '① 按「i」→ 白平衡 → 選「PRE 手動預設」（選 d-1～d-6）\n② 長按「OK」鍵直到螢幕閃爍 PRE\n③ 將中央白框對準現場光下的白紙或灰卡按下快門，顯示取得完成即可！',
      },
      zfc: {
        supported: true,
        shortcut: 'i 選單 → 白平衡 → PRE 手動預設 → 長按 OK',
        path: '① 按「i」→ 白平衡 → 選「PRE 手動預設」（選 d-1～d-6）\n② 長按「OK」鍵直到畫面閃爍 PRE\n③ 對準現場光下的白紙或灰卡按快門（或直接點觸控螢幕上的白色區域測色！）。',
      },
      d7100: {
        supported: true,
        shortcut: '按住 WB 轉到 PRE → 放開後再長按 WB',
        path: '① 按住「WB」轉後轉盤到「PRE」\n② 放開 WB，再「長按 WB」約 2 秒直到機頂螢幕「PRE」閃爍\n③ 鏡頭填滿現場光下的白紙/灰卡按下快門，出現「Good」即完成！',
      },
      '60d': {
        supported: true,
        shortcut: '先拍一張白紙 → MENU 紅2 自訂白平衡',
        path: '① 讓現場光照在白紙/灰卡上，填滿畫面拍一張曝光正常的照片\n② MENU 紅2 → 「自訂白平衡」→ 選擇剛拍那張照片按 SET\n③ 按「Q」鍵將白平衡模式切換為「自訂白平衡圖示」。',
      },
      a6400: {
        supported: true,
        shortcut: 'Fn → 白平衡 → 自訂設定',
        path: '① 按「Fn」→ 白平衡 → 捲到最下方「自訂設定（Custom Set）」\n② 將螢幕中央圓圈對準現場光下的白紙或灰卡，按下轉輪中央鍵測量\n③ 存至「自訂 1/2/3」並套用。',
      },
    },
  },
  {
    id: 'auto-iso-limit',
    title: '自動 ISO 上限與最低安全快門設定',
    englishTitle: 'Auto ISO Max & Min Shutter Speed',
    category: 'wb_exposure',
    whenNeeded: '用 A（光圈先決）掃街、拍人像或活動時，防止快門掉太慢手震或 ISO 飆太高爆雜訊',
    keywords: ['自動ISO', 'Auto ISO', 'ISO上限', '最低快門', '安全快門', '手震'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: '按住「ISO」鍵 + 轉前副指令轉盤可快速開關 Auto ISO',
        path: 'MENU 相片拍攝選單 → 「ISO 感光度設定」→ 自動 ISO 控制設「開啟」→ 最高感光度建議「6400 或 12800」→ 最低快門速度選「自動（可設較快 +1 格）」或手動固定如 1/125s。',
        note: '全片幅 + IBIS 讓你可以放心把上限設到 6400–12800。',
      },
      z50: {
        supported: true,
        shortcut: '按住機頂「ISO」鍵 + 轉前副轉盤快速開關 Auto ISO',
        path: 'MENU 相片拍攝選單 → 「ISO 感光度設定」→ 自動 ISO 控制設「開啟」→ 最高感光度建議設「6400」→ 最低快門速度建議設「自動（偏快 +1）」或手動 1/125s。',
        note: 'Z50 無機身防手震，最低快門設稍快一格能大幅減少室內手震糊片！',
      },
      zfc: {
        supported: true,
        shortcut: '機頂 ISO 實體轉盤轉到「C」或設為下限值',
        path: '① 進 MENU 相片拍攝選單 → 「ISO 感光度設定」→ 開啟「自動 ISO 感光度控制」，設上限「6400」與最低快門「1/125s 或自動偏快」\n② 機頂 ISO 實體轉盤停在「100」即作為 Auto ISO 下限（不會鎖死，相機會從 100 往上自動拉！）。',
        note: 'Z fc 的 ISO 實體轉盤在開啟自動 ISO 時代表「最低基準值」，非常特別要記住！',
      },
      d7100: {
        supported: true,
        shortcut: '按住左側「ISO」鍵 + 轉前副指令轉盤開關 Auto ISO',
        path: 'MENU 拍攝選單 → 「ISO 感光度設定」→ 自動 ISO 設「開啟」→ 最高感光度建議設「1600 或 3200」→ 最低快門速度選「自動（往右偏快 1 格）」或 1/125s。',
      },
      '60d': {
        supported: true,
        path: 'MENU 紅1 → 「ISO 自動」→ 可設定最大上限（建議設「1600」，緊急夜拍再改 3200）。',
        note: 'Canon 60D 無法在選單內自訂最低快門速度；拍動態想保快門請改用 Tv 或 M + 自動 ISO。',
      },
      a6400: {
        supported: true,
        path: 'MENU 相機1（第9頁）→ 「ISO」→ 選「ISO AUTO」按右鍵設下限 100 / 上限「3200 或 6400」；同頁「ISO AUTO 最小快門速度」選「較快（Faster）」或直接指定 1/250s。',
        note: 'α6400 無 IBIS，把最小快門設為「較快」或手動 1/160s 以上大幅降低手震率！',
      },
    },
  },
  {
    id: 'aeb-bracketing',
    title: '包圍曝光（AEB / BKT）— 拍 HDR 必備',
    englishTitle: 'Auto Exposure Bracketing',
    category: 'wb_exposure',
    whenNeeded: '逆光日落、室內看窗外、高反差大景，一張拍不下亮部與暗部細節時連拍 3 張合成',
    keywords: ['包圍曝光', 'AEB', 'BKT', 'HDR', '高反差', '搖黑卡'],
    cameras: {
      z6iii: {
        supported: true,
        path: 'MENU 相片拍攝選單 → 「自動包圍」→ 包圍類型選「AE 包圍」→ 設定張數「3F」與增量「1.0 或 2.0 EV」→ 建議切連拍按住快門一次拍完 3 張！',
        note: '拍完務必把張數歸零回「0F」，否則之後拍照每張都會忽亮忽暗！',
      },
      z50: {
        supported: true,
        path: 'MENU 相片拍攝選單 → 「自動包圍」→ 選「AE 包圍」→ 設定張數「3F」與間隔「1.0 或 2.0 EV」（拍完務必調回「0F」關閉！）。',
        note: '可將正面 Fn1 或 Fn2 指定為「包圍連拍」，出遊拍風景超快！',
      },
      zfc: {
        supported: true,
        path: 'MENU 相片拍攝選單 → 「自動包圍」→ 選「AE 包圍」→ 張數選「3F」、增量選「1.0 或 2.0 EV」→ 切連拍一次拍完 3 張，拍完記得歸零「0F」。',
      },
      d7100: {
        supported: true,
        shortcut: '按住機身前側（閃燈下方）「BKT」鍵 + 雙轉盤',
        path: '按住左側前方「BKT」鍵：\n① 轉「後主轉盤」選張數（如 3F）\n② 轉「前副轉盤」選 EV 間隔（如 1.0 或 2.0）\n③ 歸零時轉回「0F」。',
      },
      '60d': {
        supported: true,
        shortcut: '按「Q」鍵 → 移到曝光尺標 → 轉主轉盤拉開三點',
        path: '① MENU 紅2 → 「曝光補償/AEB」（或按 Q 鍵選曝光尺標按 SET）\n② 轉動快門旁「主轉盤」拉開 ±1 或 ±2 EV 三格\n③ 配合「2秒自拍」按一次快門會自動連續拍完三張！',
      },
      a6400: {
        supported: true,
        shortcut: '按方向鍵「左」（過片模式）→ 捲到 BRK C / BRK S',
        path: '按轉輪左鍵（過片模式）→ 選「連續階段曝光（BRK C）」→ 按左右鍵挑「1.0EV 3張」或「2.0EV 3張」→ 按住快門直到 3 張拍完自動停止。',
        note: '拍完記得把過片模式切回「單張」或「連拍」。',
      },
    },
  },
  {
    id: 'ael-metering',
    title: '曝光鎖定（AE-L）與點測光切換',
    englishTitle: 'AE Lock & Spot Metering',
    category: 'wb_exposure',
    whenNeeded: '大逆光人像、舞台聚光燈或窗光，想鎖定臉部正確亮度再重新構圖時',
    keywords: ['曝光鎖定', 'AE-L', 'AEL', '測光', '點測光', '逆光', '舞台'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: '按「i」鍵 → 測光（可選「重點測光」或「高光偏重測光」）',
        path: '① 測光切換：i 選單 → 「測光」（拍舞台強烈建議用 Nikon 獨門的「高光偏重測光」，完全不怕主體過曝！）\n② 曝光鎖定：按下副選擇器搖桿中央（預設 AE-L/AF-L）。',
      },
      z50: {
        supported: true,
        shortcut: '按「i」鍵 → 測光；按住機背「AE-L/AF-L」鍵鎖定',
        path: '① 測光切換：按「i」鍵 → 「測光」（支援矩陣 / 中央偏重 / 點測光 / 高光偏重測光！）\n② 按住機背右上「AE-L/AF-L」鍵鎖定曝光後再構圖按快門。',
      },
      zfc: {
        supported: true,
        shortcut: '按「i」鍵 → 測光；按住機背「AE-L/AF-L」鍵鎖定',
        path: '① 測光切換：按「i」鍵 → 「測光」（同樣支援好用的「高光偏重測光」拍舞台與霓虹！）\n② 按住機背「AE-L/AF-L」鍵鎖定曝光；微調亮度直接轉機頂實體曝光補償轉盤！',
      },
      d7100: {
        supported: true,
        shortcut: '快門旁「測光鍵」+ 主轉盤；機背「AE-L/AF-L」鍵鎖定',
        path: '① 按住機頂快門左後方「測光圖示鍵」+ 轉後轉盤切換：矩陣 / 中央偏重 / 點測光\n② 對準要保留細節處半按，按住機背「AE-L/AF-L」鎖住曝光再構圖。',
      },
      '60d': {
        supported: true,
        shortcut: '機頂「測光鍵」+ 轉盤；右上角「＊（星號鍵）」鎖定曝光',
        path: '① 按機頂小螢幕旁「測光鍵」+ 轉主轉盤（選單點為點測光）\n② 對準臉部或亮部後，按機背右上角「＊」星號鍵鎖定曝光（約維持 4 秒，觀景窗出現 ＊ 符號）再重新構圖按下快門。',
      },
      a6400: {
        supported: true,
        shortcut: 'Fn → 測光模式；機背撥桿切至「AEL」按中央鍵鎖定',
        path: '① 測光模式：按 Fn 或 MENU 相機1（第9頁）→ 「測光模式」（可選「點測光」或「整個螢幕平均」或「高光」—拍舞台選高光超穩！）\n② 將機背撥桿切到「AEL」，按住中央鍵鎖定曝光。',
      },
    },
  },
  {
    id: 'back-button-focus',
    title: '後鍵對焦設定（半按快門不再亂重新對焦）',
    englishTitle: 'Back Button Focus (AF-ON)',
    category: 'focus',
    whenNeeded: '先對焦構圖再按快門、拍靜物鎖焦連拍、或隨時在追焦與鎖焦間無縫切換',
    keywords: ['後鍵對焦', 'AF-ON', 'BBF', '分離對焦', '半按快門'],
    cameras: {
      z6iii: {
        supported: true,
        path: 'MENU 自訂設定（鉛筆）→ 「a6 AF 啟動」→ 改為「僅限 AF-ON」\n（從此改用大拇指按機背 AF-ON 鍵對焦，快門鍵只管拍照！）',
        note: '建議搭配將「a1 AF-C 優先選擇」設為「釋放」，長按 AF-ON 追焦、放開即鎖焦。',
      },
      z50: {
        supported: true,
        path: '① MENU 自訂設定（鉛筆）→ 「f2 自訂控制（拍攝）」→ 將「AE-L/AF-L 按鍵」指定為「AF-ON」\n② MENU 自訂設定 → 「a6 AF 啟動」→ 設為「僅限 AF-ON」。',
        note: 'Z50 沒有獨立 AF-ON 鍵，改用大拇指按 AE-L/AF-L 鍵對焦非常順手！',
      },
      zfc: {
        supported: true,
        path: '① MENU 自訂設定（鉛筆）→ 「f2 自訂控制（拍攝）」→ 將「AE-L/AF-L 按鍵」指定為「AF-ON」\n② MENU 自訂設定 → 「a6 AF 啟動」→ 設為「僅限 AF-ON」。',
        note: '與 Z50 相同，改造 AE-L/AF-L 鍵即擁有完整後鍵對焦體驗！',
      },
      d7100: {
        supported: true,
        path: '① MENU 自訂設定 → 「f4 指定 AE-L/AF-L 按鍵」→ 設為「AF-ON」\n② MENU 自訂設定 → 「a4 AF 啟動」→ 設為「僅限 AF-ON」（若找不到 a4，直接設 f4 為 AF-ON 即可分離）。',
        note: 'D7100 沒有獨立 AF-ON 鍵，是把 AE-L/AF-L 鍵改造為後鍵對焦！',
      },
      '60d': {
        supported: true,
        path: 'MENU 橘色自訂功能 → 「C.Fn IV：操作/其他」→ 「C.Fn IV-1 快門鈕/AF-ON 按鈕」→ 改為「1：測光 + AF 啟動」或「3：AE 鎖 / 測光 + AF 啟動」。',
        note: '60D 有實體 AF-ON 鍵，改完後半按快門只測光、按大拇指 AF-ON 對焦。',
      },
      a6400: {
        supported: true,
        path: '① MENU 相機1（第6頁）→ 「半按快門 AF」→ 設為「關」\n② MENU 相機2（第8頁）→ 「自訂鍵（拍攝）」→ 將「AEL 按鈕」指定為「AF 開啟（AF On）」。',
        note: '記得把機背實體撥桿切在對應位置，大拇指按下去就啟動即時追蹤/眼部對焦！',
      },
    },
  },
  {
    id: 'eye-subject-af',
    title: '眼部偵測 / 主體追蹤對焦（拍人・小孩・寵物）',
    englishTitle: 'Eye AF & Subject Tracking',
    category: 'focus',
    whenNeeded: '大光圈拍人像怕對焦跑到鼻子/耳朵、拍跑動小孩與毛孩時',
    keywords: ['眼部對焦', '人眼對焦', 'Eye AF', '追蹤', '動物', '寵物', '人臉'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: 'i 選單 → 「AF 區域模式」選「3D 追蹤」＋「主體偵測」選「人物/動物」',
        path: '① AF 模式切「AF-C」\n② AF 區域模式選「3D 追蹤」或「自動區域 AF」\n③ MENU 相片拍攝選單 → 「AF 主體偵測選項」選「自動 / 人物 / 動物 / 鳥類 / 交通工具」。',
        note: 'Z6 III 的 3D 追蹤配眼部偵測是六台裡最輕鬆的組合！',
      },
      z50: {
        supported: true,
        shortcut: 'i 選單 → AF 區域模式選「自動區域 AF（人物 / 動物）」',
        path: '① 對焦切「AF-C」，i 選單 → 「AF 區域模式」選「自動區域 AF（人物）」或「自動區域 AF（動物）」\n② 多人時按方向鍵「左/右」可切換要鎖定哪隻眼睛；若要追蹤非人物體，在自動區域 AF 下按「OK」鍵叫出白框追蹤！',
        note: '記得更新 Z50 韌體至最新版，眼部偵測流暢度會明顯升級！',
      },
      zfc: {
        supported: true,
        shortcut: 'i 選單 → AF 區域模式選「寬區域 AF (L-人物 / L-動物)」或「自動區域」',
        path: '① 對焦切「AF-C」，i 選單 → 「AF 區域模式」選「寬區域 AF（L-人物）」或「寬區域 AF（L-動物）」\n② 把黃框移到主角範圍內，相機會只在框內抓眼部，不會誤抓背景路人！',
        note: '「寬區域 L + 眼部偵測」比 Z50 更好用，逛街背景人多時必開！',
      },
      d7100: {
        supported: false,
        shortcut: '按住左下角「AF/M 撥桿中央鍵」+ 雙轉盤',
        path: 'D7100 無即時眼部 AF（僅 Live View 有人臉偵測但速度慢）。\n實戰替代法：用觀景窗切「AF-S 單點」或動態「AF-C 9點 / 3D 追蹤」，用方向鍵直接把紅點移到模特兒較近那隻眼睛上對焦！',
      },
      '60d': {
        supported: false,
        shortcut: '按機背右上「對焦點選擇鍵」+ 轉盤切換 9 點位置',
        path: '60D 無眼部 AF。\n實戰替代法：切「ONE SHOT」單次對焦，優先用「中央雙十字對焦點」對準眼睛後微幅平移構圖（光圈 f/2.8 以下建議改手動切到較近邊緣的十字對焦點，避免餘弦誤差失焦）。',
      },
      a6400: {
        supported: true,
        shortcut: '對焦設 AF-C ＋ 對焦區域選「追蹤：擴充彈性定點」',
        path: '① MENU 相機1（第6頁）→ 「臉部/眼部 AF 設定」→ 臉部/眼部優先「開」，被攝體偵測可切「人」或「動物」\n② 對焦模式設「AF-C」、對焦區域選「追蹤：擴充彈性定點」→ 半按快門即自動咬住眼睛不放！',
        note: '可自訂 C1 鍵快速切換「人 / 動物」眼部對焦！',
      },
    },
  },
  {
    id: 'focus-peaking-mf',
    title: '對焦峰值與手動對焦放大（夜景・星空・微距必用）',
    englishTitle: 'Focus Peaking & MF Magnify',
    category: 'focus',
    whenNeeded: '拍銀河星空、煙火、微距花卉，自動對焦拉風箱對不到時改手動精準合焦',
    keywords: ['手動對焦', 'MF', '對焦峰值', '峰值', '放大對焦', '星空對焦', '微距'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: '切 MF 後直接按右下「＋」放大鏡鍵放大至 100%',
        path: 'MENU 自訂設定（鉛筆）→ 「d11 峰值對焦」→ 開啟（靈敏度 2，選紅色或黃色）；拍星空時按「＋」放大一顆亮星，轉對焦環讓星點縮到最小最銳利！',
      },
      z50: {
        supported: true,
        shortcut: '切 MF 後點螢幕右側觸控「＋」放大鏡圖示放大',
        path: 'MENU 自訂設定（鉛筆）→ 「d9 峰值對焦」→ 開啟（選靈敏度 2、紅色或黃色）；注意 Z50 的放大/縮小鍵是螢幕右側的觸控鈕，按「＋」可放大至 100% 精準對星點！',
      },
      zfc: {
        supported: true,
        shortcut: '切 MF 後按機背右下實體「＋」放大鍵放大至 100%',
        path: 'MENU 自訂設定（鉛筆）→ 「d9 峰值對焦」→ 開啟（靈敏度 2、紅或黃色）；轉動對焦環配實體「＋」鍵放大微調，側翻螢幕低角度拍微距超舒服！',
      },
      d7100: {
        supported: false,
        shortcut: '開 Live View（按 Lv 鍵）→ 按左側「＋（QUAL）」放大畫面',
        path: 'D7100 機身無對焦峰值。\n實戰精準手動對焦：切鏡頭為 M → 按「Lv」開啟即時預覽 → 連續按左側「＋」放大鍵到最大 → 轉對焦環看螢幕合焦（或看觀景窗左下角對焦確認綠點 ●）。',
      },
      '60d': {
        supported: false,
        shortcut: '開 Live View → 按右上角「放大鏡（＋）」切換 5x / 10x',
        path: '60D 原廠韌體無對焦峰值。\n實戰精準手動對焦：鏡頭撥至 MF → 按 Live View 鍵 → 按右上角放大鍵可切換 5x / 10x 放大 → 轉對焦環對到最清晰即可。',
      },
      a6400: {
        supported: true,
        shortcut: '切 MF 轉對焦環自動放大＋邊緣紅線提示',
        path: 'MENU 相機1（第13頁）：\n① 「峰值設定」→ 峰值顯示「開」（等級：中，顏色：紅或黃）\n② 「MF 輔助」→ 「開」（一轉對焦環自動局部放大 5.9x / 11.7x，超直覺！）',
      },
    },
  },
  {
    id: 'intervalometer',
    title: '間隔攝影 / 縮時攝影（拍雲海・車流・星軌）',
    englishTitle: 'Interval Timer / Time-Lapse',
    category: 'shooting_mode',
    whenNeeded: '架好腳架每隔幾秒自動連拍數百張，做日落縮時或疊星軌',
    keywords: ['間隔攝影', '縮時', 'timelapse', '星軌', '定時拍攝', 'interval'],
    cameras: {
      z6iii: {
        supported: true,
        path: '① 要存獨立 RAW 檔（星軌/後製）：MENU 相片拍攝選單 → 「間隔定時拍攝」→ 設定間隔秒數、張數、開啟「曝光平滑」→ 開始。\n② 直接機身合成 MP4 影片：MENU 相片拍攝選單 → 「縮時短片」。',
      },
      z50: {
        supported: true,
        path: '① 存獨立照片（疊星軌）：MENU 相片拍攝選單 → 「間隔定時拍攝」→ 設間隔、張數與「曝光平滑」開啟。\n② 直接機身合成 4K 影片：MENU 相片拍攝選單 → 「縮時短片」。',
        note: 'Z50 僅支援 Micro-USB 且不支援邊拍邊供電，拍長時間縮時務必先充飽電池！',
      },
      zfc: {
        supported: true,
        path: '① 存獨立照片（星軌）：MENU 相片拍攝選單 → 「間隔定時拍攝」→ 開啟「曝光平滑」與「靜音拍攝」省快門壽命。\n② 直接機身合成 4K 縮時：MENU 相片拍攝選單 → 「縮時短片」。',
        note: 'Z fc 支援 USB-C 邊充邊供電，插著 PD 行動電源拍整晚縮時超安心！',
      },
      d7100: {
        supported: true,
        path: 'MENU 拍攝選單 → 「間隔定時拍攝」→ 設定「立即開始」→ 設定間隔時間（需大於快門時間）與「間隔次數 × 每次張數」→ 選擇「開啟」開始拍攝。',
        note: 'D7100 只存單張照片，回家用電腦串成影片或疊星軌。',
      },
      '60d': {
        supported: false,
        path: 'Canon 60D 機身「無內建」間隔攝影！\n替代方案：插上 2.5mm 接頭的「定時快門線（型號 RS-60E3 規格）」直接設定間隔與張數，或連電腦開 Canon EOS Utility。',
        note: '拍星軌可用 30 秒快門 + 連拍模式 + 快門線卡住鎖定鍵，就會自動一張接一張連拍！',
      },
      a6400: {
        supported: true,
        path: 'MENU 相機1（第4頁）→ 「間隔拍攝功能」→ 間隔拍攝設「開」→ 設定開始延遲、間隔秒數、張數，並將「AE 追蹤靈敏度」設為「低」（防止亮度閃爍）→ 回拍攝畫面按一次快門啟動！',
        note: '拍完為獨立照片，可用 Sony Imaging Edge Desktop 或剪輯軟體合成縮時。',
      },
    },
  },
  {
    id: 'custom-user-modes',
    title: '常用參數記憶模式（一轉秒切人像／風景／動態）',
    englishTitle: 'Custom Modes (U1-U3 / C / MR)',
    category: 'shooting_mode',
    whenNeeded: '把最常拍的設定存進轉盤（例：U1=人像、U2=動態抓拍），關鍵時刻一秒切換不手忙腳亂',
    keywords: ['自訂模式', '記憶', 'U1', 'U2', 'U3', 'C模式', 'MR', '轉盤'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: '模式轉盤 U1 / U2 / U3',
        path: '① 先在 A/S/M 調好光圈、快門、AF、Auto ISO、連拍等所有設定\n② MENU 設定選單（扳手）→ 「儲存使用者設定」→ 選「儲存至 U1 / U2 / U3」。',
      },
      z50: {
        supported: true,
        shortcut: '模式轉盤 U1 / U2',
        path: '① 先調好所有拍攝參數（光圈、AF-C 眼部對焦、Auto ISO、連拍）\n② MENU 設定選單（扳手）→ 「儲存使用者設定」→ 存至「U1」或「U2」。',
      },
      zfc: {
        supported: false,
        shortcut: '無 U1/U2 轉盤！改用「機頂實體轉盤 + 我的選單 + i 選單」',
        path: 'Z fc 採復古機械轉盤設計，沒有 U1/U2 記憶檔位。\n實戰替代法：透過 ISO 轉盤下方撥桿秒切 P/S/A/M，並把最常調的 12 項設定排進「i 選單」與「我的選單」，一樣 2 秒到位！',
      },
      d7100: {
        supported: true,
        shortcut: '模式轉盤 U1 / U2',
        path: '① 先調好所有拍攝參數\n② MENU 設定選單（扳手）→ 「儲存使用者設定」→ 選「儲存至 U1 或 U2」。\n建議：U1 設「日常人像 A 模式」、U2 設「抓拍小孩/動態 S 模式 1/500s + AF-C」。',
      },
      '60d': {
        supported: true,
        shortcut: '模式轉盤 C 檔',
        path: '① 先在 Av/Tv/M 調好參數\n② MENU 黃色設定選單 3 → 「相機使用者設定」→ 「註冊」→ 確認存入 C 檔（可同時開啟「自動更新設定」）。',
      },
      a6400: {
        supported: true,
        shortcut: '模式轉盤 1 / 2',
        path: '① 先調好全部參數（含眼部對焦與過片模式）\n② MENU 相機1（第3頁）→ 「記憶（Memory）」→ 存入「1」或「2」（對應轉盤 1/2），還能存 M1–M4 在記憶卡上！',
      },
    },
  },
  {
    id: 'highlight-warning',
    title: '過曝警示（亮部閃爍 / 即時斑馬紋）',
    englishTitle: 'Highlight Blinkies & Zebra',
    category: 'display_assist',
    whenNeeded: '大太陽、雪地、白色婚紗或天空雲彩，確認有沒有過曝死白救不回來',
    keywords: ['過曝', '高光警告', '斑馬紋', 'zebra', '亮部閃爍', '死白', '直方圖'],
    cameras: {
      z6iii: {
        supported: true,
        path: '① 播放檢視閃爍：MENU 播放選單 → 「播放顯示選項」→ 勾選「高光」（看照片時按上下鍵切到閃爍高光頁）。\n② 拍攝即時監看：按「DISP」切出即時直方圖；錄影可開自訂 g14 斑馬紋。',
      },
      z50: {
        supported: true,
        path: '① 播放閃爍高光：MENU 播放選單 → 「播放顯示選項」→ 勾選「高光」（檢視照片時按方向鍵上下切出高光閃爍頁）。\n② 拍攝即時監看：連按「DISP」顯示即時直方圖。',
      },
      zfc: {
        supported: true,
        path: '① 播放閃爍高光：MENU 播放選單 → 「播放顯示選項」→ 勾選「高光」並按 OK。\n② 拍攝即時監看：連按「DISP」切出即時直方圖，搭配機頂 EV 實體轉盤一轉修回不爆白！',
      },
      d7100: {
        supported: true,
        path: 'MENU 播放選單 → 「播放顯示選項」→ 勾選「高光」並按「OK」確認。\n拍完按播放鍵，再用方向鍵「上 / 下」切到「高光」頁，過曝處會黑白閃爍。',
      },
      '60d': {
        supported: true,
        path: 'MENU 藍色播放選單 2 → 「高光警告」→ 設為「啟用」。\n拍完按播放鍵，按「INFO」切換至資訊/直方圖畫面，死白區域會閃爍黑框警告。',
      },
      a6400: {
        supported: true,
        shortcut: '拍攝當下就能看到即時斑馬紋！',
        path: 'MENU 相機2（第6頁）→ 「斑馬紋設定」→ 斑馬紋顯示「開」→ 斑馬紋等級選「100+」（出現條紋代表即將死白，往回減 EV 直到條紋剛好消失即可！）。',
        note: '拍完檢視按「上（DISP）」切直方圖頁也能看閃爍高光。',
      },
    },
  },
  {
    id: 'grid-level',
    title: '三分構圖格線與電子水平儀',
    englishTitle: 'Rule of Thirds Grid & Virtual Horizon',
    category: 'display_assist',
    whenNeeded: '拍海平面、建築直線怕拍歪，或練習三分法構圖時',
    keywords: ['水平儀', '格線', '九宮格', '三分線', '地平線', '拍歪', 'grid'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: '按「DISP」循環切換出電子水平儀',
        path: '① 構圖格線：MENU 自訂設定 → 「d16 構圖格線顯示」開 + 「d17 構圖格線類型」選 3×3。\n② 水平儀：拍攝時連按「DISP」鍵叫出雙軸水平儀。',
      },
      z50: {
        supported: true,
        shortcut: '按「DISP」切出電子水平儀；自訂 d7 開構圖格線',
        path: '① 構圖格線：MENU 自訂設定 → 「d7 構圖格線顯示」→ 「開啟」。\n② 水平儀：拍攝時連按機背「DISP」鍵切換直到出現水平儀。',
      },
      zfc: {
        supported: true,
        shortcut: '按「DISP」切出電子水平儀；自訂 d7 開構圖格線',
        path: '① 構圖格線：MENU 自訂設定 → 「d7 構圖格線顯示」→ 「開啟」。\n② 水平儀：拍攝時連按「DISP」鍵叫出雙軸水平儀（側翻螢幕低角度拍建築超準！）。',
      },
      d7100: {
        supported: true,
        path: '① 觀景窗格線：MENU 自訂設定 → 「d2 觀景器格線顯示」設「開啟」。\n② 水平儀：Live View 模式下按「info」切換出水平儀；也能在「f2 指定 Fn 按鍵」設為觀景器虛擬水平儀！',
      },
      '60d': {
        supported: true,
        shortcut: '按「INFO」鍵呼叫電子水平儀',
        path: '① 電子水平儀：待機按「INFO」可於螢幕顯示，或在 Live View 按「INFO」疊加水平儀。\n② Live View 格線：MENU 紅4（即時顯示設定）→ 「格線顯示」選「格線 1（3×3）」。',
      },
      a6400: {
        supported: true,
        shortcut: '按方向鍵「上（DISP）」切換電子水平儀',
        path: '① 格線：MENU 相機2（第6頁）→ 「格線」→ 選「三分線格線」。\n② 水平儀：拍攝時連按方向鍵「上（DISP）」直到畫面出現電子水平儀（若沒出現，先至相機2「DISP 按鈕」勾選水平儀）。',
      },
    },
  },
  {
    id: 'silent-shutter',
    title: '靜音快門（無聲電子快門）',
    englishTitle: 'Silent Shooting / Electronic Shutter',
    category: 'shooting_mode',
    whenNeeded: '音樂會、教堂、圖書館、拍熟睡寶寶或安靜展場不想發出喀嚓聲時',
    keywords: ['靜音', '無聲', '電子快門', '安靜', '音樂會', 'silent'],
    cameras: {
      z6iii: {
        supported: true,
        path: 'MENU 設定選單（扳手）→ 「靜音模式」→ 設為「開啟」（同時關閉對焦嗶聲與機械快門聲）。',
        note: '部分堆疊式感光元件果凍效應極低，但室內 LED 燈下若看到條紋，請至相片拍攝選單開「高頻減輕閃爍」或切回機械快門。',
      },
      z50: {
        supported: true,
        shortcut: 'MENU 相片拍攝選單 → 「靜音拍攝」→ 開啟',
        path: 'MENU 相片拍攝選單 → 「靜音拍攝」→ 設為「開啟」（並可在 i 選單加入靜音拍攝快速開關）。',
        note: '開靜音快門時內建閃燈不可用，室內 LED 燈源下留意果凍或橫條紋！',
      },
      zfc: {
        supported: true,
        shortcut: 'MENU 相片拍攝選單 → 「靜音拍攝」→ 開啟',
        path: 'MENU 相片拍攝選單 → 「靜音拍攝」→ 設為「開啟」（建議放進 i 選單方便進美術館/餐廳一鍵開關）。',
        note: '拍快速移動物體或 LED 燈下易有果凍或條紋，平常請切回關閉。',
      },
      d7100: {
        supported: false,
        shortcut: '左上釋放模式轉盤轉到「Q（安靜快門）」',
        path: 'D7100 為機械反光鏡單眼，無法完全無聲！\n替代法：按住轉盤解鎖鍵，把模式轉盤下方的「釋放模式轉盤」轉到「Q」（按下快門後延遲反光鏡回彈，音量降低一些），並關閉對焦提示音（自訂 d1）。',
      },
      '60d': {
        supported: false,
        path: 'Canon 60D 無全靜音快門。\n替代法：開 Live View（反光鏡已升起），並在 MENU 紅4「靜音拍攝」選「模式 1」可明顯減輕快門聲，同時至 MENU 紅1 關閉「提示音」。',
      },
      a6400: {
        supported: true,
        path: 'MENU 相機2（第4頁）→ 「靜音拍攝」→ 設為「開」（並於設定選單關閉「音頻訊號」提示音）。',
        note: '開靜音快門時閃光燈不可用，且拍快速移動物體或螢光燈下易有果凍變形或橫條紋。',
      },
    },
  },
  {
    id: 'timer-mirror-lockup',
    title: '2 秒自拍防震 / 反光鏡預鎖（夜景與長曝必備）',
    englishTitle: '2s Self-Timer & Mirror Lockup',
    category: 'shooting_mode',
    whenNeeded: '上腳架拍夜景、煙火、瀑布長曝卻沒帶快門線，想徹底消除按快門手震時',
    keywords: ['自拍', '2秒', '定時', '反光鏡預鎖', '曝光延遲', '防震', '腳架', '長曝'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: '機背左下「釋放模式鍵」→ 選「自拍 2 秒」',
        path: '① 按釋放模式鍵切到「自拍」→ 於自訂設定 c3 設定延遲為「2 秒」\n② 或開自訂設定「d5 曝光延遲模式」設 1–2 秒（無反沒有反光鏡震動，2 秒自拍已極度穩固）。',
      },
      z50: {
        supported: true,
        shortcut: '按機背下方「釋放模式鍵」→ 選「自拍」',
        path: '① 按方向鍵下方「釋放模式鍵」切到「自拍」→ 至自訂設定「c2 自拍」設延遲為「2 秒」\n② 或開自訂設定「d4 曝光延遲模式」設 2 秒（無反相機無反光鏡機震，2 秒延遲極穩！）。',
      },
      zfc: {
        supported: true,
        shortcut: '按機背「釋放模式鍵」→ 選「自拍 2 秒」',
        path: '① 按「釋放模式鍵」切「自拍」→ 至自訂設定「c2 自拍」將延遲改為「2 秒」\n② 也可開自訂設定「d4 曝光延遲模式」設 1–2 秒，按快門放手後自動穩定曝光。',
      },
      d7100: {
        supported: true,
        shortcut: '釋放轉盤切「自拍」或「Mup」；或開 d4 曝光延遲',
        path: '單眼拍長曝兩大防機震神技：\n① MENU 自訂設定 → 「d4 曝光延遲模式」選 2 秒（按快門先升反光鏡，停 2 秒等震動消失再曝光！）\n② 或把釋放轉盤轉到「Mup」（按第一下升反光鏡、等 2 秒再按第二下拍）。',
        note: '記得拍完把 d4 曝光延遲關回「關閉」，不然手持拍照會慢 2 秒！',
      },
      '60d': {
        supported: true,
        shortcut: '機頂「DRIVE」鍵選「2 秒自拍」＋ C.Fn III-5 反光鏡預鎖',
        path: '① 按機頂「DRIVE」鍵選「2 秒自拍定時」\n② 進 MENU 橘色「C.Fn III-5 反光鏡預鎖」設為「1：啟用」\n組合效果：按一次快門 → 反光鏡立刻先升起 → 2 秒後自動無震拍攝！（最推薦組合）',
        note: '拍完記得把 C.Fn III-5 關回「0：關閉」。',
      },
      a6400: {
        supported: true,
        shortcut: '按轉輪「左鍵（過片模式）」→ 選「自拍定時器（單張）2 秒」',
        path: '按方向鍵「左」→ 選「自拍定時器（單張）」→ 按左右鍵選「2 秒」即可。無反相機無反光鏡機震，配合電子前簾快門（開）極為清晰！',
      },
    },
  },
  {
    id: 'bulb-long-exposure',
    title: 'B 快門長曝光（超過 30 秒：星軌・煙火・ND1000）',
    englishTitle: 'Bulb / Time Mode (>30s)',
    category: 'shooting_mode',
    whenNeeded: '白天裝 ND1000 減光鏡拍超滑水面、拍煙火或超過 30 秒長曝時',
    keywords: ['B快門', 'Bulb', '超過30秒', '長曝', '煙火', 'ND1000', 'Time', '1/3 STEP'],
    cameras: {
      z6iii: {
        supported: true,
        path: '切「M 模式」把快門往慢轉到底：\n• 30" → 「Bulb」（按住快門線才曝）→ 「Time」（按一下開始、再按一下結束，不用一直按著！）\n• Z6 III 還能至自訂設定「d6 擴展快門速度」直接設最長 900 秒（15 分鐘），完全免快門線！',
        note: 'd6 擴展快門是 Z6 III 超級隱藏神功能，設 60s/120s/300s 直接機身倒數！',
      },
      z50: {
        supported: true,
        path: '切「M 模式」將主指令轉盤往慢轉過 30"：\n• 「Bulb」：按住快門曝光、放開結束\n• 「Time」：按一下開始、再按一下結束（不需快門線也能長曝超過 30 秒，建議配手機 SnapBridge 遙控按開始與結束防晃！）。',
        note: '注意 Z50 機身沒有傳統有線快門線孔，遙控需用藍牙 ML-L7 或手機 SnapBridge！',
      },
      zfc: {
        supported: true,
        shortcut: '機頂快門實體轉盤直接有「B」與「T」檔！4–30 秒請轉「1/3 STEP」',
        path: '① 拍 4 秒～30 秒：撥桿切「M」→ 快門轉盤務必轉到「1/3 STEP」→ 用後主轉盤就能調出 5s～30s！\n② 超過 30 秒：直接把機頂快門轉盤轉到「T（Time，按一下開始、再按一下結束）」或「B（Bulb）」！',
        note: 'Z fc 也沒有有線快門線孔，用「T 檔 + 2 秒自拍 / SnapBridge 遙控」最穩！',
      },
      d7100: {
        supported: true,
        path: '切「M 模式」將後主轉盤往慢轉過 30" → 出現「bulb」（配快門線按住）或轉「--（Time）」配合紅外線遙控器 ML-L3 按一下開、按一下關。',
      },
      '60d': {
        supported: true,
        shortcut: '模式轉盤直接轉到獨立的「B」檔！',
        path: '60D 模式轉盤有專屬的「B」檔，轉過去後設定光圈與 ISO，接上 RS-60E3 快門線按住並向上推鎖定鈕開始計時曝光。',
      },
      a6400: {
        supported: true,
        path: '① 切「M 模式」，並確認「過片模式」為單張（連拍時無法進入 BULB）、「靜音拍攝」為關\n② 快門往慢轉過 30" 就會出現「BULB」，搭配快門線或手機遙控拍攝。',
      },
    },
  },
  {
    id: 'long-exposure-nr',
    title: '長時間曝光降噪（長曝熱噪點開關時機）',
    englishTitle: 'Long Exposure Noise Reduction',
    category: 'wb_exposure',
    whenNeeded: '長曝超過數秒出現紅藍亮點（熱噪），或連拍星軌/煙火不想等機身黑屏處理時',
    keywords: ['長曝降噪', '熱噪', '黑屏', '等待', '星軌', 'LENR'],
    cameras: {
      z6iii: {
        supported: true,
        path: 'MENU 相片拍攝選單 → 「長時間曝光減低雜訊」→ 拍單張夜景開「開啟」；拍煙火、星軌或縮時務必設「關閉」（否則曝 30 秒就要再等 30 秒黑屏！）。',
      },
      z50: {
        supported: true,
        path: 'MENU 相片拍攝選單 → 「長時間曝光減低雜訊」→ 單張長曝夜景可「開啟」，拍煙火、星軌與縮時務必設「關閉」。',
      },
      zfc: {
        supported: true,
        path: 'MENU 相片拍攝選單 → 「長時間曝光減低雜訊」→ 拍煙火或星軌務必設「關閉」，避免每張拍完卡黑屏。',
      },
      d7100: {
        supported: true,
        path: 'MENU 拍攝選單 → 「長時間曝光減低雜訊」→ 拍煙火/星軌關掉，拍單張長曝風景可開啟。',
      },
      '60d': {
        supported: true,
        path: 'MENU 橘色「C.Fn II-1 長時間曝光雜訊消除」→ 0：關 / 1：自動 / 2：開。拍煙火或星軌請切回「0：關」。',
      },
      a6400: {
        supported: true,
        path: 'MENU 相機1（第10頁）→ 「長時間曝光雜訊消除」→ 拍煙火、星軌、縮時請設「關」避免每拍一張就卡死等待。',
      },
    },
  },
  {
    id: 'ibis-vr-toggle',
    title: '防手震開關（手持開・上腳架關）',
    englishTitle: 'IBIS / VR / IS / OSS Stabilization',
    category: 'system',
    whenNeeded: '架上腳架拍夜景或流水前，避免防手震誤動作讓照片微糊',
    keywords: ['防手震', 'IBIS', 'VR', 'IS', 'OSS', 'SteadyShot', '減震', '腳架'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: 'i 選單 → 「減震（VR）」快速切換',
        path: 'MENU 相片拍攝選單 → 「減震」：手持開「正常」（拍搖拍追焦開「運動」）；上腳架切「關閉」。',
      },
      z50: {
        supported: true,
        shortcut: 'i 選單 → 「光學減震」（Z DX 鏡頭無鏡身實體 VR 開關！）',
        path: 'Z50 無機身防手震，且 Z DX 16-50mm / 50-250mm 鏡身沒有實體 VR 撥桿！必須進「i 選單」或 MENU 相片拍攝選單 → 「光學減震」開關（上腳架務必進選單關掉！）。',
      },
      zfc: {
        supported: true,
        shortcut: 'i 選單 → 「光學減震」（上腳架請從選單關閉）',
        path: 'Z fc 無機身防手震；若裝有 VR 的 Z DX 鏡頭（如 16-50mm VR），請由「i 選單」或相片拍攝選單 → 「光學減震」切換（手持正常 / 搖拍運動 / 上腳架關閉）。',
      },
      d7100: {
        supported: true,
        path: 'D7100 機身無防手震，直接看鏡頭側邊的實體「VR」撥桿：手持開 ON，上腳架撥 OFF。',
      },
      '60d': {
        supported: true,
        path: '60D 機身無防手震，直接看鏡頭側邊的實體「STABILIZER（IS）」撥桿：手持開 ON，上腳架撥 OFF。',
      },
      a6400: {
        supported: true,
        path: 'α6400 機身無防手震；若使用 Sony OSS 防手震鏡頭，至 MENU 相機2（第4頁）→ 「SteadyShot」開關（部分鏡頭鏡身有實體 OSS 開關），上腳架請切「關」。',
      },
    },
  },
  {
    id: 'raw-dual-card',
    title: 'RAW / JPEG 畫質與雙記憶卡設定',
    englishTitle: 'Image Quality & Dual Card Slot',
    category: 'system',
    whenNeeded: '開拍重要旅程確保有 RAW 可救色溫，或開啟雙卡備份防止卡片掛掉',
    keywords: ['RAW', 'JPEG', '雙卡', '備份', '畫質', '卡槽', 'NEF', 'CR2', 'ARW'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: 'i 選單 → 影像品質；雙卡在相片拍攝選單設定',
        path: '① 影像品質：i 選單選「NEF (RAW) + JPEG 精細」（RAW 建議選「高效★」省空間畫質無損）\n② 雙卡：MENU 相片拍攝選單 → 「第二插槽的作用」→ 重要場合選「備份」或「RAW 主要 / JPEG 次要」。',
      },
      z50: {
        supported: true,
        shortcut: 'i 選單 → 「影像品質」選 NEF (RAW) + JPEG 精細',
        path: '按「i」鍵 → 「影像品質」選「RAW」或「RAW + FINE」（位元深度於相片拍攝選單設 14 位元畫質最佳）。Z50 為單 SD 卡槽（在電池倉旁）。',
      },
      zfc: {
        supported: true,
        shortcut: 'i 選單 → 「影像品質」選 NEF (RAW) + JPEG 精細',
        path: '按「i」鍵 → 「影像品質」選「RAW」或「RAW + FINE」。Z fc 為單 SD 卡槽（位於底部電池蓋內，注意裝腳架快拆板時會擋住卡槽）。',
      },
      d7100: {
        supported: true,
        shortcut: '按住左側「QUAL」鍵 + 後主轉盤切 RAW/JPG',
        path: '① 按住左側「QUAL」鍵轉後主轉盤切「RAW + FINE」\n② 雙 SD 卡：MENU 拍攝選單 → 「插槽 2 記憶卡的作用」→ 可選「備份」或「RAW 插槽1 / JPEG 插槽2」。',
      },
      '60d': {
        supported: true,
        shortcut: '按「Q」鍵 → 畫質（左下角）選 RAW 或 RAW+L',
        path: '按「Q」鍵移至畫質圖示（或 MENU 紅1 → 「影像畫質」），轉動轉盤選「RAW」或「RAW + L」。60D 為單 SD 卡槽。',
      },
      a6400: {
        supported: true,
        shortcut: '按「Fn」→ 檔案格式選 RAW 或 RAW & JPEG',
        path: 'MENU 相機1（第1頁）→ 「檔案格式」選「RAW」或「RAW & JPEG」。α6400 為單 SD 卡槽。',
      },
    },
  },
  {
    id: 'format-card',
    title: '機身內格式化記憶卡（快速清空最穩定）',
    englishTitle: 'Format Memory Card',
    category: 'system',
    whenNeeded: '回家備份完所有照片，出門前在相機裡徹底清空記憶卡避免檔案錯亂',
    keywords: ['格式化', 'format', '清空', '記憶卡', '刪除全部'],
    cameras: {
      z6iii: {
        supported: true,
        shortcut: '同時長按「刪除鍵（垃圾桶）」+「ISO 鍵」2 秒（雙鍵快格！）',
        path: 'MENU 設定選單（扳手）→ 「格式化記憶卡」→ 選擇插槽 1（CFexpress）或插槽 2（SD）→ 確定。',
      },
      z50: {
        supported: true,
        path: 'MENU 設定選單（扳手）→ 「格式化記憶卡」→ 選「確定」（Z50 沒有雙鍵快格，建議把「格式化記憶卡」加入「我的選單」第一格！）。',
      },
      zfc: {
        supported: true,
        path: 'MENU 設定選單（扳手）→ 「格式化記憶卡」→ 選「確定」（同樣無雙鍵快格，建議放進「我的選單」省時間！）。',
      },
      d7100: {
        supported: true,
        shortcut: '同時長按「刪除鍵」+「測光鍵（皆標有紅字 FORMAT）」2 秒，出現 For 閃爍再按一次即格式化！',
        path: 'MENU 設定選單（扳手）→ 「格式化記憶卡」→ 選插槽 1 或插槽 2。',
      },
      '60d': {
        supported: true,
        path: 'MENU 黃色設定選單 1 → 「格式化記憶卡」→ 選擇「確定」（勾選低階格式化可徹底清理，但較久）。',
      },
      a6400: {
        supported: true,
        path: 'MENU 設定選單（黃箱第5頁）→ 「格式化」→ 按確認（建議把「格式化」加入「我的選單」省去翻 5 頁！）。',
      },
    },
  },
  {
    id: 'transfer-phone',
    title: '傳照片到手機（即時分享・檢視細節）',
    englishTitle: 'Transfer Photos to Phone',
    category: 'system',
    whenNeeded: '拍完想立刻傳給同行的朋友或發社群打卡時',
    keywords: ['wifi', '藍牙', '傳手機', 'snapbridge', 'app', '連線', '分享'],
    cameras: {
      z6iii: {
        supported: true,
        path: 'MENU 網路選單 → 「連接至智慧型裝置」→ 配對手機 App「SnapBridge」（藍牙自動傳 2MP 小圖，要原圖可切 Wi-Fi 模式；若大量傳 RAW 建議用 USB-C 線直連手機或讀卡機最快！）。',
      },
      z50: {
        supported: true,
        path: 'MENU 設定選單（扳手）→ 「連接至智慧型裝置」→ 配對手機「SnapBridge」App（藍牙可自動背景傳 2MP 打卡圖，要原解析度或 RAW 請在 App 切 Wi-Fi 連線下載）。',
      },
      zfc: {
        supported: true,
        path: 'MENU 設定選單（扳手）→ 「連接至智慧型裝置」→ 配對「SnapBridge」App（也可直接用 USB-C 線連手機或讀卡機高速傳原圖！）。',
      },
      d7100: {
        supported: false,
        path: 'D7100 無內建 Wi-Fi（需外接 WU-1a 模組，不推薦）。\n最穩最快解法：隨身帶一顆「USB-C / Lightning SD 讀卡機」，插上手機 5 秒直讀原圖與 RAW！',
      },
      '60d': {
        supported: false,
        path: 'Canon 60D 無內建 Wi-Fi。\n最穩最快解法：隨身帶一顆手機用 SD 讀卡機直讀，免配對、不耗機身電量、速度快 10 倍！',
      },
      a6400: {
        supported: true,
        path: '播放照片按「Fn」鍵（或 MENU 網路 → 「傳送至智慧型手機功能」）→ 選擇在相機上選取影像 → 手機用「Imaging Edge Mobile / Creators\' App」掃描螢幕 QR Code 連線下載。',
      },
    },
  },
];
