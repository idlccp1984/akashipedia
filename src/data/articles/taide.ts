import { Article } from '../../types';

export const taideArticle: Article = {
  id: 'taide',
  title: 'TAIDE',
  category: '科技/人工智慧',
  date: '2026-12-16',
  icon: '🤖',
  excerpt: 'TAIDE是國家科學及技術委員會推動的可信任生成式AI對話引擎計畫，2023年啟動，開發符合台灣語言和文化的繁體中文大型語言模型。',
  infobox: {
    title: 'TAIDE',
    subtitle: '可信任人工智慧對話引擎',
    rows: [
      { label: '全稱', value: 'Trustworthy AI Dialogue Engine' },
      { label: '推動機關', value: '國家科學及技術委員會' },
      { label: '執行', value: '國家實驗研究院' },
      { label: '啟動', value: '2023年4月' },
      { label: '網站', value: 'taide.tw' },
    ],
  },
  markdown: `**TAIDE**是可信任人工智慧對話引擎的英文簡稱，全稱為Trustworthy AI Dialogue Engine。國家科學及技術委員會2023年推動計畫，開發符合台灣語言和文化的繁體中文大型語言模型，模型公開釋出供下載使用。

## 背景

計畫2023年4月啟動，初期名稱為「可信任生成式AI發展先期計畫」，現行名稱為「推動臺灣可信任生成式AI發展計畫」[^1]。TAIDE以台灣文化為基底，融入台灣特有的語言、價值觀和風俗習慣，目標是打造可信任的生成式AI引擎基礎模型[^2]。訓練文本資料由團隊向政府單位和民間出版社洽談，合法取得授權[^3]。

## 模型

2024年4月15日，團隊釋出商用版TAIDE LX-7B模型，功能包含自動摘要、書信撰寫、文章撰寫、英中翻譯和中英翻譯[^3]。2024年4月29日，團隊釋出以Llama 3為基礎的Llama3-TAIDE-LX-8B-Chat-Alpha1[^3]。2025年2月11日，Llama3.1-TAIDE-LX-8B-Chat釋出，上下文長度由8K增加到131K[^3]。2025年8月22日，Gemma-3-TAIDE-12b-Chat釋出[^3]。2026年2月13日，Gemma-3-TAIDE-12b-Chat-2602釋出，強化模型對台灣文化、地理、歷史的理解[^3]。

## 應用

計畫成果應用於法律、教育、醫療領域，包含判決書誤植文字偵測、華語教學輔助工具Edu-TAIDE、重大傷病個案管理輔助平台[^4]。`,
  sources: [
    { title: 'TAIDE是什麼？台灣自己的繁體中文AI模型', url: 'https://yuntech.idv.tw/local-ai/taide/', publisher: 'yuntech.idv.tw', accessDate: '2026-12-16' },
    { title: 'TAIDE模型', url: 'https://www.taide.tw/public/download-model', publisher: 'TAIDE', accessDate: '2026-12-16' },
    { title: 'TAIDE Taiwanese Native Large Language Model', url: 'https://www.taide.tw/en', publisher: 'TAIDE', accessDate: '2026-12-16' },
    { title: '推動臺灣可信任生成式AI發展計畫成果展現', url: 'https://www.taide.tw/public/showcaseList', publisher: 'TAIDE', accessDate: '2026-12-16' },
  ],
  relatedIds: ['taihu', 'taiwan-md'],
};
