import { BrandName, CameraId, CameraProfile } from '../types';

export const BRAND_ORDER: BrandName[] = ['Nikon', 'Apple', 'Canon', 'Sony'];

export const BRAND_META: Record<
  BrandName,
  { label: string; tagline: string; dotColor: string }
> = {
  Nikon: { label: 'Nikon', tagline: '全幅＆APS-C 無反 / 單眼', dotColor: 'bg-amber-400' },
  Apple: { label: 'Apple iPhone', tagline: '隨身計算攝影旗艦', dotColor: 'bg-violet-400' },
  Canon: { label: 'Canon', tagline: '經典 APS-C 單眼', dotColor: 'bg-rose-400' },
  Sony: { label: 'Sony', tagline: '輕巧即時眼部追焦無反', dotColor: 'bg-sky-400' },
};

export const CAMERAS: CameraProfile[] = [
  {
    id: 'z6iii',
    brand: 'Nikon',
    deviceType: 'camera',
    name: 'Nikon Z6 III',
    shortName: 'Z6 III',
    sensor: '全片幅 24.5MP（部分堆疊式）',
    cropFactor: 1.0,
    mount: 'Nikon Z',
    accentColor: 'text-amber-600 dark:text-amber-400',
    badgeBg: 'bg-amber-500/15 border-amber-500/50 text-amber-800 dark:text-amber-300',
    isoSweetSpot: 3200,
    isoMaxUsable: 12800,
    hasIBIS: true,
    ibisNote: '內建 5 軸機身防手震（最高 8 級，含對焦點減震）；上腳架請關閉「減震」',
    hasEyeAF: true,
    afSummary: 'EXPEED 7 3D 追蹤 + 人物/動物/鳥類/交通工具主體偵測',
    customModes: '轉盤 U1 / U2 / U3',
    quickMenuButton: '機背「i」鍵（12 格自訂速控選單）',
    strengths: [
      '全部機種中高感畫質最強，夜拍 ISO 6400–12800 仍非常乾淨',
      '內建強力 5 軸防手震，手持慢快門與低光容錯極高',
      '3D 追蹤 + 眼部偵測對焦，人像與動態拍攝最省心',
    ],
    watchOuts: [
      '全片幅在同樣光圈下景深較淺，拍雙人或合照記得縮到 f/4–f/5.6',
      '使用純靜音電子快門於 LED 燈下拍攝時，留意條紋閃爍並開啟高頻減輕閃爍',
    ],
  },
  {
    id: 'z50',
    brand: 'Nikon',
    deviceType: 'camera',
    name: 'Nikon Z50',
    shortName: 'Z50',
    sensor: 'APS-C (DX) 20.9MP CMOS',
    cropFactor: 1.5,
    mount: 'Nikon Z',
    accentColor: 'text-emerald-600 dark:text-emerald-400',
    badgeBg: 'bg-emerald-500/15 border-emerald-500/50 text-emerald-800 dark:text-emerald-300',
    isoSweetSpot: 1600,
    isoMaxUsable: 6400,
    hasIBIS: false,
    ibisNote: '無機身防手震，依賴 Z DX 鏡頭 VR（如 16-50mm VR）；上腳架請進選單關閉減震',
    hasEyeAF: true,
    afSummary: 'EXPEED 6 209 點對焦 + 自動區域「人眼 / 動物眼部偵測」（無 3D 追蹤）',
    customModes: '轉盤 U1 / U2',
    quickMenuButton: '機背「i」鍵（12 格速控選單）+ 正面 Fn1 / Fn2',
    strengths: [
      '握把深且機身輕巧，APS-C 高感純淨度驚人（ISO 3200–6400 實用）',
      '內建機頂彈出式閃光燈，室內暗處或大逆光補眼神光超方便',
      '保留 Nikon 雙轉盤與 U1/U2 記憶模式，操作邏輯跟 Z6 III 無縫接軌',
    ],
    watchOuts: [
      '沒有機身防手震，裝無 VR 定焦鏡（如 40mm f/2）時務必守住安全快門 1/(焦距×1.5)',
      '180° 下翻螢幕裝上腳架時會被雲台擋住，且機身僅 Micro-USB 充電、單 SD 卡槽',
    ],
  },
  {
    id: 'zfc',
    brand: 'Nikon',
    deviceType: 'camera',
    name: 'Nikon Z fc',
    shortName: 'Z fc',
    sensor: 'APS-C (DX) 20.9MP CMOS',
    cropFactor: 1.5,
    mount: 'Nikon Z',
    accentColor: 'text-teal-600 dark:text-teal-400',
    badgeBg: 'bg-teal-500/15 border-teal-500/50 text-teal-800 dark:text-teal-300',
    isoSweetSpot: 1600,
    isoMaxUsable: 6400,
    hasIBIS: false,
    ibisNote: '無機身防手震，依賴 Z DX 鏡頭 VR；使用 28mm f/2.8 等無 VR 定焦請保安全快門',
    hasEyeAF: true,
    afSummary: '209 點對焦 + 自動區域＆寬區域(L)「人眼 / 動物眼部偵測」',
    customModes: '無 U1/U2（採機頂實體復古轉盤＋我的選單）',
    quickMenuButton: '機頂實體 ISO / 快門 / EV 轉盤 ＋ 機背「i」鍵 ＋ 正面 Fn',
    strengths: [
      'FM2 經典復古外型＋機頂實體 ISO / 快門 / 曝光補償三轉盤，沒開機就能一眼看清參數',
      '側翻多角度觸控螢幕，高低角度、直拍與上腳架完全不受阻擋，且支援 USB-C 邊充邊拍',
      '支援「寬區域 AF (L-人物 / L-動物)」可限定區域抓眼部對焦，比 Z50 更有彈性',
    ],
    watchOuts: [
      '快門轉盤要拍 4 秒以上長曝或微調 1/3 格快門時，必須轉到「1/3 STEP」才能用後轉盤調！',
      '沒有機身防手震、沒有內建閃燈、沒有 U1/U2 模式，且原廠握把較淺，長焦建議配外接手把',
    ],
  },
  {
    id: 'd7100',
    brand: 'Nikon',
    deviceType: 'camera',
    name: 'Nikon D7100',
    shortName: 'D7100',
    sensor: 'APS-C 24.1MP（無低通濾鏡）',
    cropFactor: 1.5,
    mount: 'Nikon F',
    accentColor: 'text-yellow-700 dark:text-yellow-400',
    badgeBg: 'bg-yellow-500/15 border-yellow-600/40 dark:border-yellow-500/40 text-yellow-800 dark:text-yellow-300',
    isoSweetSpot: 800,
    isoMaxUsable: 3200,
    hasIBIS: false,
    ibisNote: '無機身防手震，依賴鏡頭 VR；手持安全快門需乘以 1.5x 換算焦距',
    hasEyeAF: false,
    afSummary: '51 點光學對焦（15 點十字）；人像建議用 AF-S 單點對準較近那隻眼',
    customModes: '轉盤 U1 / U2',
    quickMenuButton: '左側實體鍵（WB / ISO / QUAL）+「i」鍵',
    strengths: [
      '實體按鍵與雙轉盤操控極快，不用進選單就能秒調 WB / ISO / BKT',
      '無低通濾鏡細節極銳利，風景與望遠（1.5x 等效增距）很出色',
      '雙 SD 卡槽 + 內建間隔定時拍攝，出遊穩定可靠',
    ],
    watchOuts: [
      'ISO 超過 3200 暗部雜訊與色偏明顯上升，夜拍盡量用大光圈或腳架',
      '觀景窗拍不到即時曝光預覽，拍完記得瞄一眼螢幕直方圖與高光閃爍',
    ],
  },
  {
    id: '60d',
    brand: 'Canon',
    deviceType: 'camera',
    name: 'Canon EOS 60D',
    shortName: 'Canon 60D',
    sensor: 'APS-C 18MP CMOS',
    cropFactor: 1.6,
    mount: 'Canon EF / EF-S',
    accentColor: 'text-rose-600 dark:text-rose-400',
    badgeBg: 'bg-rose-500/15 border-rose-500/50 text-rose-700 dark:text-rose-300',
    isoSweetSpot: 800,
    isoMaxUsable: 1600,
    hasIBIS: false,
    ibisNote: '無機身防手震，依賴鏡頭 IS；安全快門需乘 1.6x 換算焦距',
    hasEyeAF: false,
    afSummary: '9 點全十字對焦（中央點雙十字最準）；人像建議中央點對眼或手動選邊緣點',
    customModes: '轉盤 C（自訂）＋ 獨立 B（B 快門）檔',
    quickMenuButton: '機背「Q」速控鍵 + 速控轉盤',
    strengths: [
      'Canon 膚色自然討喜，順光與窗光人像直出很舒服',
      '側翻螢幕方便低角度仰拍與俯拍構圖，按「Q」鍵所有常用參數一目了然',
      '轉盤有獨立 B 檔，長曝星軌/煙火切換最直覺',
    ],
    watchOuts: [
      '高感極限約 ISO 1600（緊急才上 3200），低光優先開大光圈或降快門',
      '無內建間隔拍攝與 Wi-Fi；拍縮時需接 2.5mm 定時快門線（RS-60E3）',
    ],
  },
  {
    id: 'a6400',
    brand: 'Sony',
    deviceType: 'camera',
    name: 'Sony ILCE-6400 (α6400)',
    shortName: 'Sony α6400',
    sensor: 'APS-C 24.2MP Exmor CMOS',
    cropFactor: 1.5,
    mount: 'Sony E',
    accentColor: 'text-sky-600 dark:text-sky-400',
    badgeBg: 'bg-sky-500/15 border-sky-500/50 text-sky-700 dark:text-sky-300',
    isoSweetSpot: 1600,
    isoMaxUsable: 6400,
    hasIBIS: false,
    ibisNote: '無機身防手震！若用無 OSS 定焦鏡，手持快門務必守住 1/(焦距×1.5) 以上',
    hasEyeAF: true,
    afSummary: '425 點相位對焦 + 即時眼部 AF（人/動物）與超強即時追蹤',
    customModes: '轉盤 1 / 2（記憶喚出）＋ 卡內 M1–M4',
    quickMenuButton: '機背「Fn」12 格快速選單 + 我的選單',
    strengths: [
      '體積輕巧隨身無負擔，即時眼部對焦與追蹤拍小孩、寵物、街拍極神',
      '支援即時曝光預覽、斑馬紋過曝警示、對焦峰值與內建間隔拍攝',
      '高感在 APS-C 中表現優異，ISO 3200–6400 仍具實用度',
    ],
    watchOuts: [
      '沒有機身防手震，夜間手持容易微震糊掉，快門寧可快一格也別太慢',
      'Sony 預設白平衡在室內偶爾偏綠或偏冷，人像建議微調白平衡往 M+1 / A+1',
    ],
  },
  {
    id: 'iphone17pro',
    brand: 'Apple',
    deviceType: 'phone',
    name: 'iPhone 17 Pro',
    shortName: 'iPhone 17 Pro',
    sensor: '三鏡頭 48MP Pro Fusion（13 / 24 / 100mm + 8x）',
    cropFactor: 1.0,
    mount: '0.5x / 1x / 2x / 4x / 8x',
    accentColor: 'text-violet-600 dark:text-violet-400',
    badgeBg: 'bg-violet-500/15 border-violet-500/50 text-violet-800 dark:text-violet-300',
    isoSweetSpot: 800,
    isoMaxUsable: 3200,
    hasIBIS: true,
    ibisNote: '第二代感光元件位移式光學防手震 + 錄影動作模式，手持夜拍極穩',
    hasEyeAF: true,
    afSummary: '自動人臉／寵物偵測＋LiDAR 夜間對焦（拍完還能事後切換景深焦點！）',
    customModes: '設定 → 相機 → 保留設定（記憶風格/曝光/ProRAW）',
    quickMenuButton: '側邊「相機控制」實體鍵 ＋ 畫面頂部控制列',
    strengths: [
      '三顆鏡頭全面 48MP，4x（100mm）人像與 8x（200mm）望遠畫質遠勝歷代 iPhone',
      '新一代「攝影風格」觸控調盤能即時微調底色（色溫）與色調（對比），拍完還可無損再改！',
      '48MP Apple ProRAW 保留驚人寬容度，且支援 USB-C 高速直傳電腦或外接硬碟',
    ],
    watchOuts: [
      '原生相機沒有直接顯示即時直方圖與手動 K 值，進階控光建議搭配 Halide / Lightroom / Project Indigo',
      '夜間對著強路燈或霓虹拍攝仍可能有鏡頭鬼影，稍微偏移拍攝角度即可避開',
    ],
  },
  {
    id: 'iphone14max',
    brand: 'Apple',
    deviceType: 'phone',
    name: 'iPhone 14 Max',
    shortName: 'iPhone 14 Max',
    sensor: '6.7" Photonic Engine（0.5x / 1x / 2x-3x）',
    cropFactor: 1.0,
    mount: '0.5x / 1x / 2x（Pro Max 含 3x）',
    accentColor: 'text-indigo-600 dark:text-indigo-400',
    badgeBg: 'bg-indigo-500/15 border-indigo-500/50 text-indigo-800 dark:text-indigo-300',
    isoSweetSpot: 640,
    isoMaxUsable: 2500,
    hasIBIS: true,
    ibisNote: '感光元件位移式光學防手震 + 動作模式，日常手持與邊走邊拍都很穩',
    hasEyeAF: true,
    afSummary: '智慧人臉追蹤＋長按螢幕啟動 AE/AF 鎖定（再上下滑動小太陽微調曝光！）',
    customModes: '設定 → 相機 → 保留設定（記住上次模式與曝光調整）',
    quickMenuButton: '點按上方「^」展開列（閃燈 / 夜間 / EV / 風格）',
    strengths: [
      '6.7 吋大螢幕取景與檢視構圖非常舒服，Photonic Engine 讓室內低光細節進步顯著',
      '「原況照片（Live Photo）→ 事後切長時間曝光」免 ND 鏡就能拍出絲絹瀑布與車流光軌',
      '若為 14 Pro Max 版本更支援 48MP ProRAW 與 2x（48mm）無損裁切人像焦段',
    ],
    watchOuts: [
      '在 1x 以外盡量使用原生倍率按鈕（0.5x / 1x / 2x / 3x），避免雙指亂縮放造成數位模糊',
      '開「智慧型 HDR」在逆光或夜景容易把暗部拉太亮顯平淡，記得滑動小太陽壓低 -0.3～-0.7 EV',
    ],
  },
  {
    id: 'iphone13pro',
    brand: 'Apple',
    deviceType: 'phone',
    name: 'iPhone 13 Pro',
    shortName: 'iPhone 13 Pro',
    sensor: '三鏡頭 12MP（13 / 26mm f/1.5 / 77mm 3x）+ LiDAR',
    cropFactor: 1.0,
    mount: '0.5x / 1x / 3x（含 2cm 微距）',
    accentColor: 'text-fuchsia-600 dark:text-fuchsia-400',
    badgeBg: 'bg-fuchsia-500/15 border-fuchsia-500/50 text-fuchsia-800 dark:text-fuchsia-300',
    isoSweetSpot: 640,
    isoMaxUsable: 2000,
    hasIBIS: true,
    ibisNote: '主鏡頭感光元件位移式防手震＋3x 望遠光學防手震，手持夜拍可靠',
    hasEyeAF: true,
    afSummary: '三鏡頭皆支援夜間模式＋LiDAR 輔助暗部人像對焦',
    customModes: '設定 → 相機 → 保留設定（記住 ProRAW 與攝影風格）',
    quickMenuButton: '上方「^」展開控制列 ＋ 左下小花「微距控制」',
    strengths: [
      '3x（77mm）光學望遠拍半身人像、寵物、美食壓縮感極佳，構圖乾淨無變形',
      '支援 Apple ProRAW（12MP），大逆光或複雜色溫時開 RAW 回家可輕鬆救回白平衡與高光',
      '支援「微距控制（小花開關）」，最近 2 公分拍花蕊、露珠與公仔細節超清楚',
    ],
    watchOuts: [
      '暗光下切 3x 望遠有時會自動跳回 1x 主鏡數位裁切，靠近明亮光源或改用 ProRAW / 第三方 App 鎖鏡',
      '原生 JPEG 銳化感偶爾偏重，重要風景或人像建議開 Apple ProRAW 畫質會自然細膩很多',
    ],
  },
];

export const CAMERA_MAP: Record<CameraId, CameraProfile> = {
  z6iii: CAMERAS[0],
  z50: CAMERAS[1],
  zfc: CAMERAS[2],
  d7100: CAMERAS[3],
  '60d': CAMERAS[4],
  a6400: CAMERAS[5],
  iphone17pro: CAMERAS[6],
  iphone14max: CAMERAS[7],
  iphone13pro: CAMERAS[8],
};

/**
 * Computes equivalent focal length guidance for cameras OR native zoom buttons for iPhones.
 */
export function formatFocalForCamera(
  ffRange: string,
  cropFactor: number,
  cameraId?: CameraId
): string {
  if (cameraId && CAMERA_MAP[cameraId]?.deviceType === 'phone') {
    const nums = ffRange.match(/\d+/g)?.map(Number) || [];
    const avg = nums.length >= 2 ? (nums[0] + nums[1]) / 2 : nums[0] || 28;
    if (avg <= 22) return `建議用 0.5x 超廣角（13mm）或 1x（對應 ${ffRange}）`;
    if (avg <= 36) return `建議用 1x 主鏡頭（24–26mm，對應 ${ffRange}）`;
    if (avg <= 65) {
      if (cameraId === 'iphone13pro') return `建議用 1x 靠近或 3x 退兩步（對應 ${ffRange}）`;
      return `建議用 2x 焦段（48mm，對應 ${ffRange}）`;
    }
    if (avg <= 120) {
      if (cameraId === 'iphone17pro') return `建議用 4x 望遠（100mm，對應 ${ffRange}）`;
      if (cameraId === 'iphone13pro') return `建議用 3x 望遠（77mm，對應 ${ffRange}）`;
      return `建議用 2x / 3x 望遠鏡頭（對應 ${ffRange}）`;
    }
    return cameraId === 'iphone17pro'
      ? `建議用 4x–8x 望遠（100–200mm，對應 ${ffRange}）`
      : `建議用最高光學倍率（3x 望遠，對應 ${ffRange}）`;
  }

  if (cropFactor === 1.0) return `${ffRange}（全片幅原焦段）`;
  const nums = ffRange.match(/\d+/g);
  if (!nums || nums.length === 0) return ffRange;
  const converted = nums.map((n) => Math.round(Number(n) / cropFactor));
  if (converted.length >= 2) {
    return `鏡頭標示約 ${converted[0]}–${converted[1]}mm（等效全幅 ${ffRange}）`;
  }
  return `鏡頭標示約 ${converted[0]}mm（等效全幅 ${ffRange}）`;
}
