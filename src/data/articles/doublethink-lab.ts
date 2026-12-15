import { Article } from '../../types';

export const doublethinkLabArticle: Article = {
  id: 'doublethink-lab',
  title: '台灣民主實驗室',
  category: '公共政策/言論自由與媒體',
  categories: ['社會與公民/數位民主與公民科技'],
  date: '2026-12-14',
  icon: '🔬',
  excerpt:
    '臺灣專注於研究威權影響力、數位資訊操弄與民主韌性的非營利民間研究機構，代表作包含跨國指標專案《中國影響力指數》。',
  infobox: {
    title: '台灣民主實驗室',
    subtitle: '非營利民主韌性研究智庫',
    rows: [
      { label: '中文名稱', value: '社團法人台灣民主實驗室' },
      { label: '英文名稱', value: 'Doublethink Lab' },
      { label: '組織類型', value: '非營利研究與倡議組織' },
      { label: '共同創辦人', value: '沈伯洋、吳銘軒等', articleId: 'shen-pao-yang' },
      { label: '旗艦專案', value: '《中國影響力指數》（China Index）' },
      { label: '研究範疇', value: '資訊戰、認知作戰、威權銳實力' },
    ],
  },
  markdown: `**台灣民主實驗室**（英語：Doublethink Lab，全名「社團法人台灣民主實驗室」）是設於臺灣的非營利研究組織，致力於研究現代威權主義如何透過資訊操弄、數位基礎設施、媒體資本與學術交換對民主體制施加影響力[^1]。

## 研究背景與核心任務

面對跨國數位平台興起與境外假訊息攻勢，台灣民主實驗室結合資料科學、社會學與開源情報（OSINT）方法，長期追蹤社群媒體上的協同造假行為（Coordinated Inauthentic Behavior），並協助記者、學者與公民社會建立辨識資訊戰的公開資料庫[^1]。

## 主要研究專案

### 《中國影響力指數》（China Index）

該機構與全球各國研究夥伴合作建立《中國影響力指數》，系統性量測中華人民共和國對世界各國在不同領域的滲透程度[^2]。

| 評估領域 | 觀測指標範例 |
| :--- | :--- |
| 媒體與資訊環境 | 官媒內容合作、媒體股權影響、假訊息敘事擴散 |
| 學術與研究機構 | 研究經費依賴、自我審查機制、關鍵技術合作風險 |
| 政治與地方政商網絡 | 政商遊說管道、地方層級統戰交流網絡 |
| 經濟與基礎設施 | 關鍵供應鏈依賴、數位通訊硬體與雲端節點控制 |

### 資訊環境監測與開源情報

透過即時觀測社群平台熱門敘事，台灣民主實驗室定期發布選前與重大突發事件期間的境外資訊操作分析報告，說明謠言如何從境外內容農場流向通訊軟體與地方社群[^1]。

## 對新聞查證與公共討論之影響

機構的研究成果經常提醒媒體與研究者：在面臨系統性的資訊污染與不對稱認知作戰時，單純將「造謠與事實各採一半」只會讓操弄敘事獲得正當性（參見 [[true-neutrality|假平衡與真中立]]）[^1]。
`,
  sources: [
    {
      title: '台灣民主實驗室（Doublethink Lab）官方網站',
      url: 'https://doublethinklab.org/',
    },
    {
      title: 'China Index（中國影響力指數）官方研究資料庫',
      url: 'https://china-index.io/',
    },
  ],
  externalLinks: [
    {
      title: 'Doublethink Lab 研究報告庫',
      url: 'https://doublethinklab.org/',
    },
  ],
  relatedIds: ['shen-pao-yang', 'true-neutrality', 'kuma-academy'],
};
