import { Article } from '../../types';

export const taihuArticle: Article = {
  id: 'taihu',
  title: '臺鵠',
  category: '科技/人工智慧',
  date: '2026-12-16',
  icon: '🦢',
  excerpt: '臺鵠是國立臺灣大學跨校團隊開發的台灣人文知識探勘系統，2026年12月9日正式發布，採用檢索增強生成技術回答問題並逐句標示出處。',
  infobox: {
    title: '臺鵠',
    subtitle: 'TAIHU',
    rows: [
      { label: '全稱', value: '臺灣人文知識對話AI探勘系統' },
      { label: '開發', value: '國立臺灣大學、國立中央大學、國立臺灣師範大學跨校團隊' },
      { label: '計畫主持人', value: '葉素玲' },
      { label: '發布日期', value: '2026年12月9日' },
      { label: '網站', value: 'taihu.ntu.edu.tw' },
    ],
  },
  markdown: `**臺鵠**是台灣人文知識探勘系統，英文簡稱TAIHU。國立臺灣大學領軍的跨校團隊歷時約三年開發，2026年12月9日正式發布。系統用自然語言回答台灣人文問題，回答逐句標示史料出處。

## 背景

臺鵠是國家科學及技術委員會「生成式對話之台灣人文知識探勘系統計畫」的研發成果，由台灣大學心理學系教授葉素玲擔任計畫主持人，結合中央大學、台灣師範大學跨校團隊研發[^1]。名稱取自《史記》「燕雀安知鴻鵠之志」的「鵠」字，英文全稱為Taiwan Humanities Conversational AI Knowledge Discovery System[^2]。

## 資料

系統整合國家文化記憶庫、熱蘭遮城日誌、明清台灣行政檔案、漢文台灣日日新報、台灣省議會史料總庫等典藏，涵蓋各時期歷史文獻[^1]。

## 技術

臺鵠採用檢索增強生成技術，運作邏輯為先找資料、再回答，依據檢索到的史料生成內容並逐句標註來源[^1]。系統設有出處查核機制，逐句比對回答是否獲得原始文獻支持，並標示查核結果和推理過程[^1]。臺鵠不自行訓練大型語言模型基礎模型，透過檢索增強生成、提示工程和資料檢索強化既有模型的應用效能[^2]。

## 使用

使用者可透過網頁版和「臺鵠LINE小幫手」查詢地方文史[^1]。系統為國科會補助的學術研究計畫，免費提供使用[^2]。`,
  sources: [
    { title: '台大發布「臺鵠」系統　生成式AI讓歷史文獻活起來', url: 'https://www.cna.com.tw/news/ahel/202612090121.aspx', publisher: '中央社', date: '2026-12-09', accessDate: '2026-12-16' },
    { title: '常見問題', url: 'https://taihu.ntu.edu.tw/intro/faqs', publisher: '臺鵠TAIHU', accessDate: '2026-12-16' },
  ],
  relatedIds: ['taide', 'taiwan-md'],
};
