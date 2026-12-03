export interface AmbientLight {
  id: string;
  name: string;
  kelvin: number;
  emoji: string;
  description: string;
  neutralSetting: string;
  creativeSetting: string;
  tintTip: string;
}

export const AMBIENT_LIGHTS: AmbientLight[] = [
  {
    id: 'candle',
    name: '燭光 / 營火 / 鎢絲燈泡',
    kelvin: 2200,
    emoji: '🕯️',
    description: '光線極暖偏橘紅，自動白平衡常會過度修正變得死白或反而仍然太黃。',
    neutralSetting: '2500K–2800K（還原接近白色）',
    creativeSetting: '3400K–4200K（保留溫暖氛圍但不死黃）',
    tintTip: '若人臉偏橘紅，不必降到完全死白，保留一點暖調最耐看。',
  },
  {
    id: 'nightmarket',
    name: '夜市 / 黃光咖啡廳 / 室內暖燈',
    kelvin: 3000,
    emoji: '🏮',
    description: '最容易把人臉拍得蠟黃的混雜光源，也是新手最常踩雷的色溫場景。',
    neutralSetting: '3000K–3300K（消除蠟黃膚色）',
    creativeSetting: '3800K–4300K（保留咖啡廳溫馨感）',
    tintTip: '老舊省電燈泡或便宜 LED 常帶綠偏，記得在 WB Shift 往洋紅（M）推 +1～+2。',
  },
  {
    id: 'fluorescent',
    name: '商場 / 辦公室 / 便利商店白光',
    kelvin: 4200,
    emoji: '🏢',
    description: '冷白燈管或 LED 容易讓膚色發青、發綠，顯得氣色不好。',
    neutralSetting: '4200K–4600K',
    creativeSetting: '4800K–5200K（稍微補暖讓氣色更好）',
    tintTip: '關鍵不是只調 K 值！這類光源幾乎都要把白平衡微調往 M（洋紅）推 +1～+2 去除綠臉。',
  },
  {
    id: 'daylight',
    name: '晴天直射陽光（上午 10 點～下午 3 點）',
    kelvin: 5400,
    emoji: '☀️',
    description: '最標準的白光基準，設「日光」或 5200K–5600K 顏色最忠實。',
    neutralSetting: '5200K–5500K（日光預設）',
    creativeSetting: '5600K–5800K（微微暖調更討喜）',
    tintTip: '站樹蔭下時環境反射綠光，留意臉部是否泛綠，必要時微調 M+1。',
  },
  {
    id: 'golden',
    name: '日出 / 日落黃金時刻',
    kelvin: 3600,
    emoji: '🌅',
    description: '現場光本身是金橘色（約 3500K），如果開 AWB 相機會把金黃色「中和洗白」！',
    neutralSetting: '3800K–4200K（會把夕陽變平淡，不建議）',
    creativeSetting: '5800K–6500K 或「陰天」模式（鎖住濃郁金黃！）',
    tintTip: '拍夕陽最經典口訣：關掉自動白平衡，直接切「陰天」或 6000K–6500K！',
  },
  {
    id: 'cloudy',
    name: '陰天 / 多雲戶外',
    kelvin: 6500,
    emoji: '☁️',
    description: '雲層濾掉暖光讓環境偏藍偏冷，但光線非常柔和，其實很適合拍人像。',
    neutralSetting: '6000K–6500K（陰天預設）',
    creativeSetting: '6500K–7000K（補回溫暖膚色）',
    tintTip: '陰天用 AWB 常會顯得灰冷無生氣，手動拉高到 6000K 以上立刻變高級。',
  },
  {
    id: 'shade',
    name: '建築物陰影 / 開放陰影下',
    kelvin: 7500,
    emoji: '🏛️',
    description: '陰影處只吃到藍天反射光，實際色溫很高，未補償時照片會嚴重發藍。',
    neutralSetting: '6800K–7500K（陰影預設）',
    creativeSetting: '7200K–7800K（人像膚色紅潤自然）',
    tintTip: '大太陽下請模特兒退到騎樓或牆壁陰影拍，把白平衡設 7000K 就能拍出絕美柔光人像。',
  },
  {
    id: 'bluehour',
    name: '日落後藍調時刻 / 城市夜景',
    kelvin: 9000,
    emoji: '🌃',
    description: '日落後 15–30 分鐘天空呈現寶藍色，搭配街燈暖光形成絕美冷暖對比。',
    neutralSetting: '5000K（標準日光，還原真實對比）',
    creativeSetting: '3600K–4200K（強化夢幻深藍夜空＋琥珀街燈）',
    tintTip: '藍調夜景想拍出電影感冷藍天空，把 K 值「往下調」到 3800K–4200K！',
  },
];

export interface WbRescueCard {
  id: string;
  symptom: string;
  badgeColor: string;
  cause: string;
  instantFix: string;
  targetExample: string;
}

export const WB_RESCUE_CARDS: WbRescueCard[] = [
  {
    id: 'too-yellow',
    symptom: '畫面太黃、太橘（人像蠟黃）',
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    cause: '相機設定的 K 值比現場暖光高太多，或是 AWB 在黃光餐廳/夜市修正不足。',
    instantFix: '把相機 K 值「往下調」（往低數字轉），或切換至「鎢絲燈」預設。',
    targetExample: '例：從 5200K 降到 3200K–3600K',
  },
  {
    id: 'too-blue',
    symptom: '畫面太藍、太冷（陰天或陰影灰冷）',
    badgeColor: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    cause: '在陰影、陰天或雪地使用低 K 值或日光預設，沒補回暖色。',
    instantFix: '把相機 K 值「往上調」（往高數字轉），或切換至「陰天 / 陰影」預設。',
    targetExample: '例：從 5200K 拉高到 6500K–7200K',
  },
  {
    id: 'too-green',
    symptom: '臉色發綠、發青（商場 / 日光燈 / 樹蔭）',
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    cause: '不是黃藍問題，而是日光燈/便宜 LED 或樹葉反光造成「綠-洋紅」軸偏移。',
    instantFix: '打開「白平衡微調（WB Shift）」，把座標點往 M（洋紅）推 +1～+2 格！',
    targetExample: '調 K 值救不了綠臉，一定要調 G-M 軸！',
  },
  {
    id: 'sunset-washed',
    symptom: '夕陽拍出來不金黃、灰灰白白的',
    badgeColor: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    cause: '自動白平衡（AWB）太「聰明」，誤把夕陽橘光當成色偏給校正回白色了。',
    instantFix: '立刻關掉 AWB！手動設定 6000K–6500K 或切換「陰天」模式鎖住金黃。',
    targetExample: '拍晨昏、日出日落永遠不要用 AWB',
  },
  {
    id: 'mixed-light',
    symptom: '同時有窗外冷光 + 室內黃燈（混光災難）',
    badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    cause: '兩種色溫相差 2000K 以上，相機只能顧一邊。',
    instantFix: '以「主角臉上照到的光」為準！讓人物面向窗光（設 5500K）或全靠室內燈（設 3400K），並開 RAW 保留後製空間。',
    targetExample: '必要時把背景遠離另一種色溫燈源',
  },
];

/**
 * Given ambient light Kelvin and camera WB Kelvin setting,
 * returns an intuitive visual CSS tint representing how the captured photo looks.
 * Rule: cameraK > ambientK => photo looks WARMER (amber/orange).
 *       cameraK < ambientK => photo looks COOLER (blue/cyan).
 */
export function computePhotoShift(ambientK: number, cameraK: number, gmShift: number) {
  // Using mired difference (1,000,000 / K) matches human optical perception accurately
  const ambientMired = 1_000_000 / ambientK;
  const cameraMired = 1_000_000 / cameraK;
  // Positive diff => camera expects cooler light than reality => adds warmth
  const miredDiff = ambientMired - cameraMired;
  // Clamp normalized shift to [-1, 1]
  const warmCool = Math.max(-1, Math.min(1, miredDiff / 145));

  let verdict = '色彩還原中性自然';
  let verdictTone: 'neutral' | 'warm' | 'cool' = 'neutral';
  if (warmCool > 0.35) {
    verdict = '明顯偏暖 / 金黃橘調';
    verdictTone = 'warm';
  } else if (warmCool > 0.12) {
    verdict = '微微偏暖（討喜暖調）';
    verdictTone = 'warm';
  } else if (warmCool < -0.35) {
    verdict = '明顯偏冷 / 藍調冰冷';
    verdictTone = 'cool';
  } else if (warmCool < -0.12) {
    verdict = '微微偏冷（清透冷調）';
    verdictTone = 'cool';
  }

  // Construct overlay rgba color
  const r = warmCool >= 0 ? 255 : Math.round(60 + (1 + warmCool) * 100);
  const g = warmCool >= 0 ? Math.round(165 - warmCool * 45) : Math.round(145 + warmCool * 20);
  const b = warmCool >= 0 ? Math.round(50 - warmCool * 40) : 255;
  const alpha = Math.min(0.58, Math.abs(warmCool) * 0.55);

  // G-M tint overlay (-4 Green to +4 Magenta)
  const gmAlpha = Math.min(0.28, Math.abs(gmShift) * 0.065);
  const gmColor =
    gmShift > 0
      ? `rgba(232, 85, 185, ${gmAlpha.toFixed(3)})`
      : gmShift < 0
        ? `rgba(52, 211, 120, ${gmAlpha.toFixed(3)})`
        : 'transparent';

  return {
    warmCool,
    verdict,
    verdictTone,
    overlayColor: `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`,
    gmColor,
  };
}

/**
 * Maps a Kelvin value (2000-10000) to an intuitive light-source color swatch.
 */
export function kelvinToSwatch(kelvin: number): string {
  if (kelvin <= 2500) return '#ff8a3d';
  if (kelvin <= 3200) return '#ffb25c';
  if (kelvin <= 4000) return '#ffd194';
  if (kelvin <= 4800) return '#ffebd2';
  if (kelvin <= 5600) return '#f8fafc';
  if (kelvin <= 6600) return '#dbeafe';
  if (kelvin <= 7800) return '#93c5fd';
  return '#60a5fa';
}
