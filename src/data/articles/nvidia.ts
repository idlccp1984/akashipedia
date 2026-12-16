import { Article } from '../../types';

export const nvidiaArticle: Article = {
  id: 'nvidia',
  title: '輝達',
  category: '科技/半導體',
  categories: ['科技/半導體', '企業/美國企業', '科技/人工智慧'],
  date: '2026-12-16',
  icon: '💚',
  excerpt: '輝達是美國半導體公司，1993年由黃仁勳等人創辦，產品包含圖形處理器和人工智慧運算平台，2025年成為全球首家市值突破5兆美元的企業。',
  infobox: {
    title: '輝達',
    subtitle: 'NVIDIA',
    rows: [
      { label: '成立', value: '1993年4月5日' },
      { label: '創辦人', value: '黃仁勳、克里斯·馬拉科夫斯基、克蒂斯·普里姆' },
      { label: '總部', value: '美國加州聖克拉拉' },
      { label: '產品', value: '圖形處理器、人工智慧運算平台' },
      { label: '上市', value: '那斯達克（NVDA）' },
    ],
  },
  markdown: `**輝達**是美國半導體公司，英文名稱為NVIDIA，總部設於加州聖克拉拉，設計圖形處理器和人工智慧運算平台，產品用於遊戲、資料中心、科學研究和汽車等領域。

## 歷史

輝達於1993年4月5日創立，創辦人為[[jensen-huang|黃仁勳]]、克里斯·馬拉科夫斯基、克蒂斯·普里姆[^1]。公司第一款產品NV1於1995年5月推出，市場反應不佳[^2]。1997年推出的RIVA 128大量銷售，成為原始設備製造商的熱門選擇[^2]。

1999年1月，輝達在那斯達克掛牌上市，發行350萬股，每股12美元[^3]。同年推出的GeForce 256帶來硬體幾何轉換和光源處理，輝達稱之為圖形處理器的發明[^3]。2006年11月，輝達發表CUDA，讓開發者用圖形處理器進行通用平行運算[^4]。

2020年4月27日，輝達完成以約70億美元收購網路設備公司邁絡思[^5]。2024年3月18日，輝達在GTC大會發表Blackwell平台，包含B200圖形處理器和機架級系統[^6]。

## 市值

2023年5月，輝達市值突破1兆美元[^7]。2025年7月9日，輝達成為首家市值突破4兆美元的公司[^8]。2025年10月29日，輝達市值突破5兆美元，成為全球第一個達到此里程碑的企業，黃仁勳當日宣布[[artificial-intelligence|人工智慧]]晶片訂單金額達5,000億美元[^9][^10]。

## 產品

GeForce是輝達的遊戲圖形處理器產品線，1999年首次亮相，後續擴充到桌上型和筆記型電腦[^2]。資料中心產品包含H100、Blackwell系列圖形處理器和Grace中央處理器，晶片多由[[tsmc|台積電]]代工生產[^6]。CUDA是輝達的平行運算平台和程式模型，開發者在平台上撰寫程式，使用圖形處理器加速運算[^4]。`,
  sources: [
    { title: 'NVIDIA since 1993: GPUs, CUDA, and Data Centres', url: 'https://history.itlibra.com/en/organizations/nvidia', publisher: 'ITLibra', accessDate: '2026-12-16' },
    { title: 'Nvidia: history, founders, products, AI chips and numbers', url: 'https://www.arageek.com/en/company/nvidia', publisher: 'AraGeek', accessDate: '2026-12-16' },
    { title: 'NVIDIA history: from GeForce and CUDA to AI infrastructure', url: 'https://tomodahinata.com/en/blog/nvidia-history-from-gpu-to-ai-infrastructure', publisher: 'Tomoda Hinata', accessDate: '2026-12-16' },
    { title: 'How NVIDIA Became the Backbone of AI', url: 'https://capitalessons.com/stories/how-nvidia-became-the-backbone-of-ai/', publisher: 'Capital Lessons', accessDate: '2026-12-16' },
    { title: 'Nvidia Timeline', url: 'https://chronlines.com/t/EeBG1c8k3fwgVpGzJ1Qv', publisher: 'Chronlines', accessDate: '2026-12-16' },
    { title: 'NVIDIA Blackwell Platform', url: 'https://www.nvidia.com/en-us/data-center/technologies/blackwell-architecture/', publisher: 'NVIDIA', accessDate: '2026-12-16' },
    { title: 'Nvidia has started the $5 trillion club', url: 'https://www.wcia.com/technology/ap-technology/ap-nvidia-has-started-the-5-trillion-club-a-look-at-its-rise-by-the-numbers/', publisher: '美聯社', date: '2025-10-29', accessDate: '2026-12-16' },
    { title: 'Nvidia becomes first $5 trillion firm as AI rally picks up steam', url: 'https://www.japantimes.co.jp/business/2025/10/30/tech/nvidia-5-trillion-firm-ai/', publisher: '[[japan|日本]]時報', date: '2025-10-30', accessDate: '2026-12-16' },
    { title: '輝達再創里程碑 成全球首家市值破5兆美元企業', url: 'https://www.cna.com.tw/news/aopl/202510290389.aspx', publisher: '中央社', date: '2025-10-29', accessDate: '2026-12-16' },
    { title: '輝達成全球首家市值破5兆美元企業 超越印日德等國GDP', url: 'https://www.cna.com.tw/news/aopl/202510303001.aspx', publisher: '中央社', date: '2025-10-30', accessDate: '2026-12-16' },
    { title: '黃仁勳完成輝達股票出售計畫 自6月來逾10億美元', url: 'https://www.cna.com.tw/news/aopl/202511013001.aspx', publisher: '中央社', date: '2025-11-01', accessDate: '2026-12-16' },
    { title: 'NVIDIA官方網站', url: 'https://www.nvidia.com/', publisher: 'NVIDIA', accessDate: '2026-12-16' },
  ],
  relatedIds: [],
};
