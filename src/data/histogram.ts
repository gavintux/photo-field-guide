export interface HistogramZone {
  id: string;
  label: string;
  range: string;
  color: string;
  meaning: string;
  tip: string;
}

export interface HistogramPattern {
  id: string;
  title: string;
  badge: string;
  badgeClass: string;
  keywords: string[];
  /** Gaussian peaks: [center 0..1, width, amplitude] */
  peaks: [number, number, number][];
  defaultEvOffset: number;
  summary: string;
  whenNormal: string;
  whenProblem: string;
  actionFix: string;
}

export interface HistogramLesson {
  id: string;
  tag: string;
  title: string;
  summary: string;
  bullets: string[];
  proTip: string;
}

export const HISTOGRAM_ZONES: HistogramZone[] = [
  {
    id: 'blacks',
    label: '純黑 Blacks',
    range: '0% – 10%',
    color: 'bg-zinc-900 border-zinc-700 text-zinc-200',
    meaning: '畫面最暗的角落、全黑夜空、深影處。',
    tip: '貼到最左邊界（0%）代表「暗部死黑剪裁」，細節消失成純黑塊。',
  },
  {
    id: 'shadows',
    label: '陰影 Shadows',
    range: '10% – 30%',
    color: 'bg-zinc-800 border-zinc-700 text-zinc-200',
    meaning: '深色衣服、樹蔭、建築背光面、黑髮紋理。',
    tip: '拍 RAW 時陰影通常能拉亮救回，但拉太多會冒出彩色雜訊。',
  },
  {
    id: 'midtones',
    label: '中間調 Midtones',
    range: '30% – 70%',
    color: 'bg-zinc-600 border-zinc-500 text-white',
    meaning: '正常膚色、草地、建築、大部分日常主體所在位置！',
    tip: '人像臉部大多落在 50%–70% 區間，最自然耐看。',
  },
  {
    id: 'highlights',
    label: '亮部 Highlights',
    range: '70% – 90%',
    color: 'bg-amber-100 border-amber-300 !text-zinc-950',
    meaning: '藍天雲彩、淺色衣服、反光水面、受光面膚色。',
    tip: '「向右曝光（ETTR）」就是盡量讓資訊落在這區但不撞最右牆！',
  },
  {
    id: 'whites',
    label: '純白 Whites',
    range: '90% – 100%',
    color: 'bg-zinc-100 border-zinc-400 !text-zinc-950',
    meaning: '太陽核心、燈泡燈絲、雪地反光點、最亮雲邊。',
    tip: '⚠️ 貼到最右邊界（100%）代表「高光過曝死白」— 就算拍 RAW 也完全救不回來！',
  },
];

export const HISTOGRAM_PATTERNS: HistogramPattern[] = [
  {
    id: 'balanced',
    title: '居中均衡山峰（標準曝光）',
    badge: '最安全基準',
    badgeClass: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
    keywords: ['標準', '正常', '均衡', '風景', '順光', '中間'],
    peaks: [
      [0.48, 0.16, 0.92],
      [0.32, 0.11, 0.45],
      [0.68, 0.12, 0.5],
    ],
    defaultEvOffset: 0,
    summary: '像素柔和分布在陰影到亮部之間，左右兩端都沒有撞牆剪裁。',
    whenNormal: '晴天順光風景、戶外人像、日常街拍，細節最豐富、後製彈性最大。',
    whenProblem: '如果這張明明想拍夜景或白雪卻長這樣，反而代表曝光太灰平淡了！',
    actionFix: '直接放心繼續拍！想讓細節更乾淨可微加 +0.3 EV（不撞右牆）。',
  },
  {
    id: 'underexposed',
    title: '嚴重偏左撞牆（欠曝・死黑）',
    badge: '暗部流失',
    badgeClass: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30',
    keywords: ['欠曝', '太暗', '死黑', '偏左', '撞左牆', '剪裁', '雜訊'],
    peaks: [
      [0.14, 0.12, 0.95],
      [0.28, 0.1, 0.4],
    ],
    defaultEvOffset: -0.9,
    summary: '整座山擠在最左側甚至頂到左牆（0%），右半邊幾乎空無一物。',
    whenNormal: '刻意拍極暗剪影或全黑背景極簡照時才合理。',
    whenProblem: '大太陽背光、雪地沒加 EV、或快門設太快時最常出現！回家硬拉亮會爆滿畫面雜訊。',
    actionFix: '調高曝光補償 +0.7～+1.7 EV，或放慢快門 / 開大光圈 / 提高 ISO，把山往右推！',
  },
  {
    id: 'overexposed',
    title: '嚴重偏右撞牆（過曝・死白警報！）',
    badge: '⚠️ 救不回來',
    badgeClass: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30',
    keywords: ['過曝', '死白', '太亮', '偏右', '撞右牆', '爆白', '天空白掉'],
    peaks: [
      [0.86, 0.13, 0.96],
      [0.68, 0.12, 0.45],
    ],
    defaultEvOffset: 0.9,
    summary: '波形狠狠頂在最右邊界（100%）形成一根高柱，代表雲朵、白衣或人臉已變成無紋理的純白洞！',
    whenNormal: '只有太陽本體、極小反光點或燈泡燈絲微微觸碰右邊是可接受的。',
    whenProblem: '天空雲彩變慘白、婚紗失去蕾絲紋理、夕陽火燒雲白成一片（數位攝影最大忌！）。',
    actionFix: '立刻往負值調曝光補償 -0.7～-1.7 EV（或調快快門），直到右側高柱離開牆面！',
  },
  {
    id: 'u-shape',
    title: 'U 形左右雙峰（超高反差・超出動態範圍）',
    badge: '高反差挑戰',
    badgeClass: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
    keywords: ['雙峰', 'U形', '高反差', '逆光', 'HDR', '包圍曝光', '窗外'],
    peaks: [
      [0.12, 0.1, 0.92],
      [0.88, 0.1, 0.9],
      [0.5, 0.16, 0.22],
    ],
    defaultEvOffset: 0,
    summary: '暗部撞左牆、亮部同時撞右牆，代表現場光比太大，單張照片吞不下全部明暗。',
    whenNormal: '大逆光日落、室內拍明亮窗外、洞穴往外拍時非常常見。',
    whenProblem: '照著自動測光拍一定顧此失彼：不是天空全白，就是人臉全黑。',
    actionFix: '① 風景：開啟「包圍曝光 AEB ±2 EV 連拍 3 張」合 HDR（iPhone 開 ProRAW）\n② 人像：先讓天空微爆保人臉，或帶人移動到光比柔和的陰影處 / 補反光板！',
  },
  {
    id: 'low-key',
    title: '低調偏左但「未死黑」（夜景・舞台・暗調）',
    badge: '正確低調 ✓',
    badgeClass: 'bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/30',
    keywords: ['低調', 'low key', '夜景', '星空', '銀河', '舞台', '夜市'],
    peaks: [
      [0.24, 0.12, 0.9],
      [0.44, 0.11, 0.35],
      [0.72, 0.06, 0.18],
    ],
    defaultEvOffset: 0,
    summary: '大部分像素集中在左半邊（夜空/暗背景），右側有少量小山丘（街燈/主角），但左緣沒被切死。',
    whenNormal: '夜景、銀河、夜市、舞台演唱會、暗底質感美食 — 波形偏左完全正確！',
    whenProblem: '新手看到山偏左就急著狂加 EV，結果把黑夜拍成灰白天、路燈全部炸白！',
    actionFix: '千萬別硬把夜景推到正中間！確認最亮招牌/人臉沒撞右牆，暗部留有層次即可。',
  },
  {
    id: 'high-key',
    title: '高調偏右但「未死白」（雪景・清新日系）',
    badge: '正確高調 ✓',
    badgeClass: 'bg-teal-500/15 text-teal-600 dark:text-teal-300 border-teal-500/30',
    keywords: ['高調', 'high key', '雪景', '海灘', '日系', '白色', '白加黑減'],
    peaks: [
      [0.74, 0.12, 0.92],
      [0.54, 0.11, 0.38],
      [0.3, 0.08, 0.16],
    ],
    defaultEvOffset: 0,
    summary: '整座山落在右半區（雪地/白牆/明亮清新膚色），但波形在最右端 95% 前就優雅落地沒撞牆。',
    whenNormal: '白雪地、明亮沙灘、日系空氣感人像、白棚商品照 — 偏右才乾淨透亮！',
    whenProblem: '拍雪景沒加 +1.0 EV 會讓山掉到正中間，白雪瞬間變髒灰水泥！',
    actionFix: '雪地主動 +0.7～+1.3 EV 把山推到右半邊，同時用高光警示盯緊別讓雪紋撞到 100% 右牆！',
  },
];

export const HISTOGRAM_LESSONS: HistogramLesson[] = [
  {
    id: 'myth-height',
    tag: '必背觀念 01',
    title: '山形頂到「上面天花板」完全沒關係，撞到「左右牆」才危險！',
    summary: '新手最常把直方圖縱軸（高度）誤認為「太亮」或「過曝」— 其實高度只代表「這個亮度的像素很多」而已！',
    bullets: [
      '橫軸（左 → 右）＝ 亮度：最左邊是純黑（0），最右邊是純白（255）。',
      '縱軸（下 → 上）＝ 數量：山很高只代表畫面中「該亮度的面積很大」（例如大面積藍天或白牆），不代表曝光錯誤！',
      '唯一要注意的只有「貼死在最左壁（死黑）」與「貼死在最右壁（死白）」的剪裁（Clipping）。',
    ],
    proTip: '口訣：看左右、不看高低！左邊沒切死、右邊沒貼牆，細節就在手裡。',
  },
  {
    id: 'why-lcd-lies',
    tag: '必背觀念 02',
    title: '為什麼不能只靠相機/手機螢幕肉眼判斷亮暗？',
    summary: '環境光會嚴重欺騙你的眼睛！同一張照片在大太陽下與全黑夜晚看起來亮度差了 2 格以上。',
    bullets: [
      '大太陽下看螢幕覺得「好暗」，於是狂加 EV → 回家發現整批照片全部過曝死白！',
      '半夜拍銀河看螢幕覺得「好亮好清楚」，於是減 EV → 回家電腦一看黑到什麼都沒有！',
      '直方圖是客觀數學數據，不受螢幕亮度設定與周圍環境光影響，是外拍最誠實的裁判。',
    ],
    proTip: '每次換新場景拍完「第 1 張試拍」瞄一眼直方圖，只要 1 秒鐘就能救回整趟旅程！',
  },
  {
    id: 'ettr-technique',
    tag: '進階實戰 03',
    title: '「向右曝光（ETTR）」— 拍出極致乾淨、零雜訊的風景與人像',
    summary: 'Expose To The Right（向右曝光）是專業風景與星空攝影師壓榨感光元件畫質的秘密武器。',
    bullets: [
      '數位感光元件記錄亮部資訊的能力遠強於暗部（最亮那 1 格光圈就佔了整張 RAW 檔一半的色階數據！）。',
      '實戰做法：拍 RAW 時，刻意調高曝光補償把直方圖盡量「往右推」，推到波形快碰到最右邊界但「絕不撞牆」為止！',
      '回家修圖時再把曝光往下拉回舒服的亮度，暗部雜訊會比原本正常拍減少 50% 以上、色彩更飽滿！',
    ],
    proTip: '注意：ETTR 只適合拍 RAW 檔且願意微調後製；若是拍 JPEG 直出不修圖，請維持視覺正確亮度即可！',
  },
  {
    id: 'rgb-channels',
    tag: '進階實戰 04',
    title: '為什麼要看「RGB 三色直方圖」？（拍紅花・夕陽・霓虹防爆色！）',
    summary: '只看白色「亮度直方圖」偶爾會被騙！單一鮮豔顏色可能早已過曝成一團沒有紋理的色塊。',
    bullets: [
      '拍大紅玫瑰、金黃夕陽、紫色舞台燈或霓虹招牌時，白色平均亮度圖看起來還在 80% 安全區，但切到 RGB 直方圖會發現「紅色（R）」已經狠狠撞爆右牆！',
      '結果花瓣細節全部糊成扁平的螢光紅塊、夕陽失去漸層。',
      '解決法：切出 RGB 分色直方圖（Nikon / Canon / Sony 回放皆支援），只要紅/綠/藍任一條撞右牆，就減 -0.3～-0.7 EV！',
    ],
    proTip: '拍花卉、楓葉、日落火燒雲與演唱會，務必改看 RGB 三色直方圖！',
  },
];

/**
 * Generates 36-bin histogram distribution for a pattern shifted by EV (-2.5 .. +2.5).
 * Returns bins (0..1 normalized), plus shadowClipPct and highlightClipPct (0..100).
 */
export function generateHistogramBins(
  peaks: [number, number, number][],
  evShift: number,
  binCount = 36
) {
  const raw = new Array<number>(binCount).fill(0);
  // 1 EV shift moves brightness roughly ~0.16 along normalized tonal width
  const delta = evShift * 0.165;

  // Sample finely across [0..1] and accumulate clipped mass into bin 0 and binCount-1
  const samples = 240;
  let totalMass = 0;
  let leftClip = 0;
  let rightClip = 0;

  for (let i = 0; i < samples; i++) {
    const baseX = i / (samples - 1);
    let density = 0.025; // subtle base floor
    for (const [center, width, amp] of peaks) {
      const z = (baseX - center) / width;
      density += amp * Math.exp(-0.5 * z * z);
    }
    const shiftedX = baseX + delta;
    totalMass += density;
    if (shiftedX <= 0.015) {
      raw[0] += density * 1.15;
      leftClip += density;
    } else if (shiftedX >= 0.985) {
      raw[binCount - 1] += density * 1.15;
      rightClip += density;
    } else {
      const binIdx = Math.min(binCount - 1, Math.max(0, Math.floor(shiftedX * binCount)));
      raw[binIdx] += density;
    }
  }

  const maxVal = Math.max(...raw, 0.001);
  const bins = raw.map((v) => Math.min(1, v / maxVal));
  const shadowClipPct = Math.round((leftClip / Math.max(totalMass, 0.001)) * 100);
  const highlightClipPct = Math.round((rightClip / Math.max(totalMass, 0.001)) * 100);

  return { bins, shadowClipPct, highlightClipPct };
}
