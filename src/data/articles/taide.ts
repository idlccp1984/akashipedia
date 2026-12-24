import { Article } from '../../types';

export const taideArticle: Article = {
  id: 'taide',
  title: 'TAIDE',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/大型語言模型', '台灣/研究計畫', '語言/台灣華語', '科技/開源軟體'],
  date: '2026-12-16',
  icon: '🤖',
  excerpt: 'TAIDE是國家科學及技術委員會推動的可信任生成式AI對話引擎計畫，以台灣在地語料訓練大型語言模型，2023年4月啟動。',
  infobox: {
    title: 'TAIDE',
    subtitle: '可信任生成式AI對話引擎',
    rows: [
      { label: '全稱', value: 'Trustworthy AI Dialogue Engine' },
      { label: '推動', value: '國家科學及技術委員會' },
      { label: '執行', value: '國家實驗研究院' },
      { label: '啟動', value: '2023年4月' },
      { label: '最新模型', value: 'Gemma-3-TAIDE-12b-Chat-2602（2026年2月13日）' },
      { label: '網站', value: 'taide.tw' },
    ],
  },
  markdown: `**TAIDE**是[[taiwan|台灣]]的可信任生成式[[artificial-intelligence|人工智慧]]對話引擎計畫，英文全稱為Trustworthy AI Dialogue Engine。[[national-science-and-technology-council|國家科學及技術委員會]]2023年4月啟動計畫，[[national-applied-research-laboratories|國家實驗研究院]]執行，以台灣在地語料微調[[large-language-model|大型語言模型]]。計畫目標是讓模型以[[taiwanese-mandarin|台灣華語]]回答，熟悉台灣文化、價值觀、風俗習慣。

## 背景

### 啟動

國科會2023年4月啟動TAIDE計畫，國家實驗研究院負責執行[^1]。2023年11月，國研院發布TAIDE官方網站，公開模型釋出規劃和授權條款[^2]。國科會主委[[wu-cheng-chung|吳政忠]]2024年3月表示，TAIDE 7B商用版預計2024年4月中旬開源，讓業者免費下載使用[^3]。

### 目標

計畫定位為打造具備台灣主體意識的大型語言模型，模型需熟悉台灣華語用詞和在地知識[^4]。TAIDE加入[[taiwanese-hokkien|台語]]、[[taiwanese-hakka|客語]]、原住民族語資料，讓模型學習台灣語言[^5]。國研院副院長[[li-yu-chieh|李育杰]]表示，台語和客語的訓練需要處理語音轉文字，語料蒐集難度高於華語文本[^5]。

## 語料

### 來源

訓練素材包含中央社、[[taiwan-panorama|光華雜誌]]、[[public-television-service|公共電視]]等台灣媒體文本，以及各部會公開資料、[[laws-and-regulations-database|全國法規資料庫]]、[[national-cultural-memory-bank|國家文化記憶庫]]和出版社文本[^5]。資料蒐集需取得授權，文本轉換和品質查核由計畫團隊處理[^6]。

### 規模

TAIDE LX-7B模型2024年4月15日開源，兩週內下載超過6,000人次[^5]。訓練7B模型動用72片[[nvidia-h100|NVIDIA H100]]顯示卡，[[meta|Meta]]訓練Llama 3動用約24,000片顯示卡，兩者算力規模差距大[^5]。

## 模型

### 釋出

2024年4月15日釋出LX-7B，4月29日釋出Llama3-TAIDE-LX-8B，2025年2月11日釋出Llama3.1-TAIDE-LX-8B[^7][^8]。2025年8月22日釋出Gemma-3-TAIDE-12b-Chat，2026年2月13日釋出Gemma-3-TAIDE-12b-Chat-2602[^9]。Gemma 3系列支援128K[[context-window|上下文長度]]和多模態輸入，模型可處理圖片和長文件[^10]。

### 基礎模型

TAIDE以既有開源模型為基礎進行微調，早期版本以[[llama|Meta Llama]]系列為底，2025年後改以[[google|Google]][[gemma|Gemma]]系列為底[^8][^9]。模型在國研院[[taiwan-computing-cloud|台灣杉]]超級電腦上訓練，[[national-center-for-high-performance-computing|國家高速網路與計算中心]]提供算力[^11]。

### 授權

TAIDE授權分為Llama系列和Gemma系列兩套條款，使用者需同意授權後從國研院或授權網站取得模型[^12]。[[hugging-face|Hugging Face]]上的TAIDE模型需登入帳號並同意授權條款才能下載，授權禁止軍事用途和未經同意的商業再散布[^12]。

## 應用

### 部署

TAIDE模型可部署於政府機關和企業的內部系統，資料不外流至境外伺服器[^11]。2024年5月，國研院展示TAIDE在公文撰寫、法規查詢、客服問答等場景的應用範例[^6]。國科會規劃把TAIDE導入政府服務，處理民眾陳情分類和法規諮詢[^3]。

### 評測

計畫團隊建立台灣在地知識評測題庫，測試模型回答台灣歷史、地理、法規問題的正確率[^11]。TAIDE在台灣知識題目的表現優於同尺寸的通用開源模型，通用知識題目表現接近基礎模型水準[^8]。

## 訓練資料與語言

TAIDE的訓練素材以具台灣主體性的文本為主，涵蓋政府與民間多元領域：通用文本來自中央社、光華雜誌、公共電視、各部會公開資料、全國法規資料庫與國家文化記憶庫，另有台灣語料庫和各領域常用字辭典等字辭典資料，以及民間出版社提供的文本[^13]。國際大型語言模型的中文訓練資料以簡體中文為大宗，回應常與台灣文化、價值觀不符，政府因此以在地文本訓練TAIDE，保護在地文化與數位主權[^13]。團隊從字詞語料、通用文本、特定領域三方面盤點公私部門資料並逐一取得授權，2024年5月時已完成處理的繁體中文資料共113.6GB，用於訓練模型[^14]。

語言方面，TAIDE以台灣華語為核心，並加入台語、客語資料；台語、客語的文本量遠少於華語，許多材料只有語音或影像，需先轉成文字才能訓練。原住民族語資料多以影像、影音形式保存，蒐集與轉換難度更高，計畫初期以純文字資料為主，後續再發展多模態並尋找可利用的原住民族語言資料[^14]。

## 運算基礎設施

模型訓練需要大量算力。計畫先期建置9台共72片NVIDIA H100晶片的運算資源，並整合國家高速網路與計算中心的超級電腦「台灣杉二號」[^13]。台灣杉二號原有32台NVIDIA V100供TAIDE專用，政府另投入1.1億元建置H100並與台灣杉二號整合，2023年12月正式服務後，模型訓練所需時間縮短一半[^14]。相較Meta訓練Llama 3動用約24,000片顯示卡，TAIDE的算力規模小得多，因此策略是站在開源基礎模型上做在地化微調，而非從零預訓練。

## 應用案例與評測

TAIDE與產學研夥伴合作發展應用：中興大學的農業知識檢索系統「神農TAIDE」、台南大學將模型導入中小學台語教學的台語對話機器人、陽明交通大學的台客語模型加語音介面等，都是計畫推動的案例[^13]。公部門方面，模型可用於資料彙整、會議紀錄、公文撰寫與回覆民眾詢問，部署在機關內部環境可讓資料不外流[^14]。

評測方面，團隊以寫文章、寫信、摘要、英翻中、中翻英五項辦公室日常任務評測模型，滿分10分，2024年5月公布的結果中，學研版TAIDE-13B得到8.74分、商用版TAIDE-7B得到8.3分，ChatGPT-3.5為8.68分[^14]。`,
  sources: [
    { title: 'TAIDE 官方網站', url: 'https://taide.tw/', publisher: '國家實驗研究院', accessDate: '2026-12-16' },
    { title: 'TAIDE 模型釋出', url: 'https://taide.tw/index/model', publisher: '國家實驗研究院', accessDate: '2026-12-16' },
    { title: '吳政忠：台版AI TAIDE 7B商用版 4月中旬開源', url: 'https://www.thenewslens.com/article/200465', publisher: '關鍵評論網', date: '2024-03-25', accessDate: '2026-12-16' },
    { title: 'TAIDE 計畫介紹', url: 'https://taide.tw/index/intro', publisher: '國家實驗研究院', accessDate: '2026-12-16' },
    { title: '台版ChatGPT TAIDE開源2週下載逾6千次 拚台客語資料訓練', url: 'https://www.rti.org.tw/news?uid=3&pid=58707', publisher: '中央廣播電臺', date: '2024-05-03', accessDate: '2026-12-16' },
    { title: '台版ChatGPT「TAIDE」開源2週下載逾6千次！國研院：拚台、客語資料訓練', url: 'http://www.fountmedia.io/article/221586', author: '張璦', publisher: '放言', date: '2024-05-03', accessDate: '2026-12-16' },
    { title: 'TAIDE LX-7B 模型卡', url: 'https://huggingface.co/taide/TAIDE-LX-7B', publisher: 'Hugging Face', accessDate: '2026-12-16' },
    { title: 'Llama3-TAIDE-LX-8B 模型卡', url: 'https://huggingface.co/taide/Llama3-TAIDE-LX-8B', publisher: 'Hugging Face', accessDate: '2026-12-16' },
    { title: 'Gemma-3-TAIDE-12b-Chat-2602 模型卡', url: 'https://huggingface.co/taide/Gemma-3-TAIDE-12b-Chat-2602', publisher: 'Hugging Face', date: '2026-02-13', accessDate: '2026-12-16' },
    { title: 'Gemma-3-TAIDE-12b-Chat 模型卡', url: 'https://huggingface.co/taide/Gemma-3-TAIDE-12b-Chat', publisher: 'Hugging Face', date: '2025-08-22', accessDate: '2026-12-16' },
    { title: 'TAIDE 技術文件', url: 'https://taide.tw/index/tech', publisher: '國家實驗研究院', accessDate: '2026-12-16' },
    { title: 'TAIDE 授權條款整理', url: 'https://yuntech.idv.tw/', publisher: 'yuntech.idv.tw', date: '2026-10-15', accessDate: '2026-12-16' },
    { title: '完善臺灣AI基礎建設—打造可信任AI對話引擎TAIDE', url: 'https://www.ey.gov.tw/Page/5A8A0CB5B41DA11E/582206fe-26fc-4184-b911-aa6e4569ff3e', publisher: '行政院', accessDate: '2026-12-25' },
    { title: '卓榮泰首次行政院會：盼AI加速應用，提升民間企業生產力及公部門行政效率', url: 'https://www.ithome.com.tw/news/163063', publisher: 'iThome', date: '2024-05-23', accessDate: '2026-12-25' },
  ],
  relatedIds: ['taihu', 'taiwan-md', 'taiwan'],
};
