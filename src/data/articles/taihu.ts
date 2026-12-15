import { Article } from '../../types';

export const taihuArticle: Article = {
  id: 'taihu',
  title: '臺鵠',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '學術/數位人文', '文化/歷史', '科技/檢索增強生成', '台灣/研究計畫'],
  date: '2026-12-16',
  icon: '🦢',
  excerpt: '臺鵠是國立臺灣大學跨校團隊開發的台灣人文知識探勘系統，2026年12月9日正式發布，採用檢索增強生成技術回答問題並逐句標示出處。',
  infobox: {
    title: '臺鵠',
    subtitle: 'TAIHU',
    rows: [
      { label: '全稱', value: '臺灣人文知識對話AI探勘系統' },
      { label: '英文全稱', value: 'Taiwan Humanities Conversational AI Knowledge Discovery System' },
      { label: '開發', value: '國立臺灣大學、國立中央大學、國立臺灣師範大學跨校團隊' },
      { label: '計畫主持人', value: '葉素玲' },
      { label: '共同主持人', value: '傅立成' },
      { label: '發布日期', value: '2026年12月9日' },
      { label: '資料庫', value: '16個授權資料庫、17套資料集' },
      { label: '獎項', value: '2025年未來科技獎' },
      { label: '網站', value: 'taihu.ntu.edu.tw' },
    ],
  },
  markdown: `**臺鵠**是[[taiwan|台灣]]人文知識探勘系統，英文簡稱TAIHU。[[national-taiwan-university|國立臺灣大學]]領軍的跨校團隊歷時約三年開發，2026年12月9日正式發布。系統用[[natural-language|自然語言]]回答台灣人文問題，回答逐句標示[[historical-sources|史料]]出處。臺鵠和[[taide|TAIDE]]同屬台灣在地語料建設計畫，[[taiwan-md|Taiwan.md]]處理公開知識庫，臺鵠處理典藏史料檢索。

## 背景

### 計畫

臺鵠是[[national-science-and-technology-council|國家科學及技術委員會]]「生成式對話之台灣人文知識探勘系統計畫」的研發成果，由台灣大學心理學系教授[[yeh-su-ling|葉素玲]]擔任計畫主持人，結合[[national-central-university|中央大學]]、[[national-taiwan-normal-university|台灣師範大學]]跨校團隊研發[^1]。葉素玲同時擔任台大理學院院長，團隊結合人文歷史、[[artificial-intelligence|人工智慧]]、心理學專長[^2]。共同主持人為台大電機工程學系教授[[fu-li-chen|傅立成]][^2]。

### 名稱

名稱取自[[records-of-the-grand-historian|《史記》]]「燕雀安知鴻鵠之志」的「鵠」字，英文全稱為Taiwan Humanities Conversational AI Knowledge Discovery System[^3][^4]。葉素玲表示，語言和文化承載社會的集體記憶，研發臺鵠是希望在人工智慧時代建構專屬台灣的人文知識平台[^2]。

### 發布

國立臺灣大學2026年12月9日在臺北舉辦成果發表記者會，正式發布臺鵠系統[^1][^2]。系統2025年獲得[[future-tech-award|未來科技獎]]，2025年10月首次公開展示[^5][^9][^12]。團隊建立台灣人文知識評測基準的研究成果獲得2026年人工智慧技術與應用國際研討會最佳學生論文獎[^6]。

## 資料

### 典藏

系統整合[[national-cultural-memory-bank|國家文化記憶庫]]、[[dagregister-van-het-kasteel-zeelandia|熱蘭遮城日誌]]、明清台灣行政檔案、[[taiwan-nichinichi-shimpo|漢文台灣日日新報]]、台灣省議會史料總庫等典藏，涵蓋荷治、明鄭、清領、日治、戰後各時期歷史文獻[^1][^2]。團隊和國立臺灣歷史博物館、國史館臺灣文獻館、臺大數位人文研究中心、臺南市政府文化局合作，整合16個授權資料庫[^6]。使用者未指定查詢範圍時，系統從17套資料集中自動挑選相關來源[^5]。

### 合作

台大規劃和國立臺灣歷史博物館合作，把臺鵠的知識生成技術導入國家文化記憶庫網站，朝向170萬筆開放素材的整合應用發展[^2][^6]。台大預計2028年百歲校慶時，由台大百歲紀念館接手營運臺鵠，推廣至研究、教育、公共服務領域[^1][^2]。

## 技術

### 檢索

臺鵠採用[[retrieval-augmented-generation|檢索增強生成]]技術，運作邏輯為先找資料、再回答，依據檢索到的史料生成內容並逐句標註來源[^1]。傅立成指出，生成式人工智慧面對需要嚴謹考據的人文歷史時，編造錯誤資訊容易造成誤解，檢索增強生成用來降低[[ai-hallucination|人工智慧幻覺]]風險[^6]。系統支援切換不同[[large-language-model|大型語言模型]]，自動模式依問題難易分流，複雜問題交由深度研究代理處理[^5]。

### 查核

系統設有出處查核機制，逐句比對回答是否獲得原始文獻支持，並標示查核結果和推理過程[^1][^6][^10][^11]。團隊結合歷史和人工智慧領域學者專長，共同建立[[taihu-benchmark|台灣人文知識評測基準]]，評估系統檢索品質[^1]。臺鵠不自行訓練大型語言模型基礎模型，透過檢索增強生成、[[prompt-engineering|提示工程]]和資料檢索強化既有模型的應用效能，現行使用OpenAI GPT和Anthropic Claude等商用模型[^3]。

### 限制

傅立成表示，跨語言查詢和翻譯需要處理歷史術語和文化脈絡，團隊未來視需求評估開發多語言功能[^5]。系統具備文字轉語音功能，未來可能加入台語語音輸出[^5]。

## 使用

### 介面

使用者可透過網頁版和「臺鵠LINE小幫手」查詢地方文史[^1][^7][^8]。網頁版支援Google帳號登入，左側欄保存歷史對話紀錄，並提供「歷史上的今天」小故事[^5]。回答可整理成[[mind-map|心智圖]]，呈現人物、事件、地點之間的關係[^5]。

### 費用

系統為國科會補助的學術研究計畫，不以營利為目的，免費提供使用[^3]。臺鵠旨在打造對話式人文知識探勘平台，協助人文學者突破資料分散和查詢效率低落問題，提升台灣本土人文資料的可及性[^3]。`,
  sources: [
    { title: '台大發布「臺鵠」系統　生成式AI讓歷史文獻活起來', url: 'https://www.cna.com.tw/news/ahel/202612090121.aspx', publisher: '中央社', date: '2026-12-09', accessDate: '2026-12-16' },
    { title: '台大跨校團隊研發「臺鵠」系統 AI查台灣史料快速又正確', url: 'https://news.ltn.com.tw/news/life/breakingnews/5667682', author: '楊綿傑', publisher: '自由時報', date: '2026-12-09', accessDate: '2026-12-16' },
    { title: '常見問題', url: 'https://taihu.ntu.edu.tw/intro/faqs', publisher: '臺鵠TAIHU', accessDate: '2026-12-16' },
    { title: 'NTU launches Taiwan-focused AI platform', url: 'https://www.taipeitimes.com/News/taiwan/archives/2026/12/10/2003869208', publisher: 'Taipei Times', date: '2026-12-10', accessDate: '2026-12-16' },
    { title: '臺鵠：先找史料，再回答台灣的人文問題', url: 'https://taiwan.md/technology/TAIHU/', publisher: 'Taiwan.md', accessDate: '2026-12-16' },
    { title: '聊天就能探索台灣歷史 台大跨校團隊研發「臺鵠」系統 助降低AI幻覺', url: 'https://udn.com/news/story/6928/9929462?from=udn-catebreaknews_ch2', author: '柯美儀', publisher: '聯合新聞網', date: '2026-12-09', accessDate: '2026-12-16' },
    { title: '臺鵠 TAIHU 官方網站', url: 'https://taihu.ntu.edu.tw/', publisher: '國立臺灣大學', accessDate: '2026-12-16' },
    { title: '臺鵠上線了，學生該怎麼用一個「有出處」的 AI？', url: 'https://jinnispace.com/blog/taihu', publisher: 'jinnispace.com', date: '2026-12-12', accessDate: '2026-12-16' },
    { title: '賀 本系師生研究團隊榮獲國科會2025未來科技獎', url: 'https://www.csie.ntu.edu.tw/zh_tw/AboutUs/Honor/%5B%E7%8D%B2%E7%8D%8E%E5%85%AC%E5%91%8A%5D-%E8%B3%80-%E6%9C%AC%E7%B3%BB%E5%B8%AB%E7%94%9F%E7%A0%94%E7%A9%B6%E5%9C%98%E9%9A%8A%E6%A6%AE%E7%8D%B2%E5%9C%8B%E7%A7%91%E6%9C%832025%E6%9C%AA%E4%BE%86%E7%A7%91%E6%8A%80%E7%8D%8E-81229274', publisher: '國立臺灣大學資訊工程學系', date: '2025-09-04', accessDate: '2026-12-16' },
    { title: '人文、心理學者跨界造AI！台大發表「臺鵠」 聊天查百年史料', url: 'https://www.ctee.com.tw/news/20261209701452-431401', publisher: '工商時報', date: '2026-12-09', accessDate: '2026-12-16' },
    { title: '聊天就能探索台灣歷史 台大跨校團隊研發「臺鵠」系統 助降低AI幻覺（經濟日報）', url: 'https://money.udn.com/money/story/5648/9929462', author: '柯美儀', publisher: '經濟日報', date: '2026-12-09', accessDate: '2026-12-16' },
    { title: '2025未來科技獎獲獎名單', url: 'http://www.npust.edu.tw/portaldoc/news/112851_4.pdf', publisher: '國立屏東科技大學', accessDate: '2026-12-16' },
  ],
  relatedIds: ['taide', 'taiwan-md', 'taiwan'],
};
