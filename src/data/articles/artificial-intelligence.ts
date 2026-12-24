import { Article } from '../../types';

export const artificialIntelligenceArticle: Article = {
  id: 'artificial-intelligence',
  title: '人工智慧',
  aliases: ['AI', 'Artificial Intelligence'],
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科學/計算機科學', '科技/機器學習'],
  date: '2026-12-16',
  icon: '🤖',
  excerpt: '人工智慧是研究讓機器執行感知、推理、學習和語言等智慧行為的計算機科學分支，1956年達特茅斯會議後成為獨立學科。',
  infobox: {
    title: '人工智慧',
    rows: [
      { label: '英文', value: 'Artificial Intelligence，AI' },
      { label: '學科成立', value: '1956年達特茅斯會議' },
      { label: '提出者', value: '約翰·麥卡錫等人' },
      { label: '主要分支', value: '機器學習、深度學習、自然語言處理、電腦視覺' },
      { label: '代表架構', value: 'Transformer（2017年）' },
    ],
  },
  markdown: `**人工智慧**是計算機科學的分支，研究讓機器執行感知、推理、學習、語言理解和決策等智慧行為的方法和系統。人工智慧一詞由約翰·麥卡錫等人在1955年提出，1956年達特茅斯會議後成為獨立學科。

## 歷史

1950年，英國數學家[[alan-turing|艾倫·圖靈]]發表〈計算機器與智慧〉，提出模仿遊戲，後稱圖靈測試，用對話分辨機器和人類作為智慧判準[^1]。1955年，麥卡錫、馬文·明斯基、納撒尼爾·羅切斯特和克勞德·夏農提出達特茅斯夏季研究計畫，首次使用「人工智慧」一詞[^2][^3]。

1956年夏季，達特茅斯學院舉行約六到八週的研討會，討論機器使用語言、形成抽象概念和自我改進等問題，會議被視為人工智慧學科的創立事件[^2]。1966年，約瑟夫·魏岑鮑姆在麻省理工學院完成聊天機器人ELIZA，用模式匹配模擬心理治療師對話[^1][^4]。

1970年代和1980年代末，人工智慧兩度因期望落空和經費縮減進入寒冬，專家系統的維護成本和能力上限是主因之一[^1]。1997年，IBM深藍擊敗西洋棋世界冠軍加里·卡斯帕洛夫，搜尋和評估函數的組合達到棋類高峰[^1]。

## 深度學習

2012年，多倫多大學的AlexNet在ImageNet影像辨識競賽取得15.3%的前五錯誤率，第二名為26.2%，深度卷積神經網路配合GPU訓練和大規模標註資料成為主流方法[^5][^6]。AlexNet包含6,000萬個參數，使用120萬張影像訓練[^6]。

2016年，[[google|Google]] DeepMind的AlphaGo以四比一擊敗圍棋九段棋手李世乭，系統結合策略網路、價值網路和蒙地卡羅樹搜尋[^7][^8]。2017年，Google研究人員發表〈Attention Is All You Need〉，提出完全依賴注意力機制的Transformer架構，捨棄遞迴和卷積運算[^9]。

Transformer架構支援平行訓練，成為[[large-language-model|大型語言模型]]的基礎，GPT、BERT等模型在2018年相繼發布[^1][^9]。生成對抗網路於2014年由伊恩·古德費洛提出，生成器和判別器互相對抗訓練，推動影像生成研究[^1][^4]。

## 生成式人工智慧

2022年11月30日，[[openai|OpenAI]]發布[[chatgpt|ChatGPT]]，以GPT-3.5系列模型為基礎，使用人類回饋強化學習微調對話行為，五天內用戶突破100萬[^10][^11]。2023年1月，ChatGPT月活躍用戶估計達到1億，成為當時普及速度最快的消費性應用程式[^10]。

生成式人工智慧學習資料分布後產生文字、影像、音訊、影片和程式碼，應用範圍包含寫作輔助、程式開發、客服和教育[^4]。2024年，歐盟通過人工智慧法案，依風險等級分類規範人工智慧系統，是全球首部綜合性人工智慧法規[^4]。

## 技術

機器學習從資料中學習規律，包含監督式學習、非監督式學習和強化學習三類主要方法[^1]。深度學習使用多層神經網路，2010年代後因資料量、GPU算力和演算法改進而快速發展[^4]。

自然語言處理處理文字理解和生成，電腦視覺處理影像辨識和分割，語音辨識把聲音轉換為文字[^1]。人工智慧系統的輸出品質取決於訓練資料、模型規模和評估方法，錯誤和偏見需要用測試集和人工審查控管[^4]。
`,
  sources: [
    { title: 'AI 發展大事記', url: 'https://www.theai.tw/timeline', publisher: 'TheAI學院', accessDate: '2026-12-16' },
    { title: 'The Dartmouth Workshop and the Birth of AI', url: 'http://ai.q4bits.com/articles/the-dartmouth-workshop/', publisher: 'Q4Bits Atlas', accessDate: '2026-12-16' },
    { title: 'Dartmouth Conference June 18, 1956: AI Is Named', url: 'https://history.itlibra.com/en/events/dartmouth-workshop-1956', publisher: 'IT & AI History', accessDate: '2026-12-16' },
    { title: 'History of generative AI', url: 'https://toloka.ai/blog/history-of-generative-ai/', publisher: 'Toloka', accessDate: '2026-12-16' },
    { title: 'ImageNet Classification with Deep Convolutional Neural Networks', url: 'https://computervisiononline.com/explains/alexnet-paper/', publisher: 'Computer Vision Online', accessDate: '2026-12-16' },
    { title: 'AlexNet', url: 'https://thehistoryofai.com/en/milestone/alexnet', publisher: 'The History of AI', accessDate: '2026-12-16' },
    { title: 'AlphaGo Beats Lee Sedol 4-1, 15 March 2016', url: 'https://history.itlibra.com/en/events/alphago-2016', publisher: 'IT & AI History', accessDate: '2026-12-16' },
    { title: 'AI and the long game', url: 'https://www.nature.com/articles/s42256-026-01203-1.pdf', publisher: 'Nature Machine Intelligence', date: '2026-02-24', accessDate: '2026-12-16' },
    { title: 'Attention Is All You Need', url: 'https://arxiv.org/abs/1706.03762', author: 'Ashish Vaswani等人', publisher: 'arXiv', date: '2017-06-12', accessDate: '2026-12-16' },
    { title: 'The ChatGPT moment: how one launch in November 2022 changed everything', url: 'https://aidigested.com/history/the-chatgpt-moment', publisher: 'AI Digested', accessDate: '2026-12-16' },
    { title: 'ChatGPT History: 2022 Launch to GPT-6', url: 'https://history.itlibra.com/en/events/chatgpt-launch-2022', publisher: 'IT & AI History', accessDate: '2026-12-16' },
    { title: 'AI 發展史', url: 'https://zi-yue-1129.github.io/ai-wiki/zh-TW/start/history/', publisher: 'AI Wiki 人工智慧知識庫', accessDate: '2026-12-16' },
  ],
  relatedIds: [],
};
