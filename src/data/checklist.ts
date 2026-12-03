import { ChecklistItem } from '../types';

export const PRE_SHOOT_CHECKLIST: ChecklistItem[] = [
  {
    id: 'bat',
    group: '出門前',
    text: '主電池充飽 + 備用電池已放進包包',
    hint: 'Z6 III 與 α6400 待機與連拍耗電比單眼快，務必帶備電或行動電源（Z6 III 支援 USB-C 充電）',
  },
  {
    id: 'card',
    group: '出門前',
    text: '確認記憶卡已插在機身內，並於機身內格式化',
    hint: '千萬別拍到現場才發現記憶卡忘在讀卡機裡！Z6 III / D7100 可設定雙卡備份',
  },
  {
    id: 'lens',
    group: '出門前',
    text: '檢查鏡頭前玉指紋與入塵，備妥拭鏡布與吹球',
    hint: '逆光與夜景時鏡頭油漬會造成難看霧氣與炫光',
  },
  {
    id: 'reset-iso-wb',
    group: '開拍前歸零',
    text: '歸零上次留下的奇怪設定：ISO、白平衡 K 值、曝光補償 EV',
    hint: '最常發生的慘案：昨晚拍夜景設 ISO 6400 或 3200K，隔天大太陽忘記調回來！',
  },
  {
    id: 'raw',
    group: '開拍前歸零',
    text: '確認影像格式為 RAW（或 RAW + JPEG）',
    hint: '色溫不確定、高反差逆光或重要旅行，開 RAW 回家就能無痛救回白平衡與暗部',
  },
  {
    id: 'af-drive',
    group: '開拍前歸零',
    text: '檢查對焦模式（AF-S / AF-C）與連拍／自拍定時器是否復位',
    hint: '避免忘記關 10 秒自拍或包圍曝光（BKT），導致抓拍瞬間錯失畫面',
  },
  {
    id: 'tripod-vr',
    group: '夜拍與腳架',
    text: '上腳架時關閉防手震（IBIS / VR / IS / OSS）',
    hint: '腳架固定時防手震會產生微幅補償晃動，反而讓長曝變模糊',
  },
  {
    id: 'tripod-delay',
    group: '夜拍與腳架',
    text: '開啟 2 秒自拍定時（或接快門線），D7100/60D 視情況開反光鏡預鎖',
    hint: '消除手指按快門的瞬間機震，讓夜景建築與星芒銳利無比',
  },
];
