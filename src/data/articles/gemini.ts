import { Article } from '../../types';

export const geminiArticle: Article = {
  id: 'gemini',
  title: 'Gemini',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/大型語言模型', '科技/Google', '商業/科技公司', '社會/網路文化'],
  date: '2026-12-17',
  icon: '✨',
  excerpt: 'Gemini是Google DeepMind開發的多模態大型語言模型家族，也是Google同名AI助理產品，2026年推出Gemini 4系列，Gemini應用程式用戶達10億。',
  infobox: {
    title: 'Gemini',
    subtitle: 'Google AI模型與助理',
    rows: [
      { label: '開發者', value: 'Google DeepMind' },
      { label: '首次發表', value: '2023年12月6日' },
      { label: '前身', value: 'Bard（2024年2月8日改名）' },
      { label: '最新系列', value: 'Gemini 4（2026年）' },
      { label: '代表模型', value: 'Gemini 4 Carbon、Neon、Hydrogen、Argon' },
      { label: '上下文長度', value: '100萬token' },
      { label: '應用用戶', value: '10億（2026年10月）' },
      { label: '取用方式', value: 'Gemini應用程式、搜尋AI模式、API' },
    ],
  },
  markdown: `**Gemini**是Google DeepMind開發的多模態大型語言模型家族，也是[[google|Google]]同名人工智慧助理產品的名稱。Gemini模型能處理文字、圖片、音訊、影片和程式碼，透過Gemini應用程式、Google搜尋AI模式、Workspace和開發者API提供服務。2026年Gemini進入第四代，應用程式用戶達到10億。

## 歷史

Google在2023年2月發表對話服務Bard，起初使用LaMDA模型，後來改用PaLM 2，產品定位是回應[[openai|OpenAI]] [[chatgpt|ChatGPT]]走紅後的對話式[[artificial-intelligence|人工智慧]]服務[^1]。Google在2023年12月6日發表首批Gemini模型，分為Ultra、Pro、Nano三個規模，Bard同日改用Gemini Pro[^1]。

Google在2024年2月8日把Bard改名為Gemini，推出行動應用程式和付費方案Gemini Advanced，對話產品和底層[[large-language-model|大型語言模型]]自此共用同一名稱[^1]。Gemini 1.5在2024年2月推出，上下文長度擴大到100萬token，長文件處理成為Gemini的主要賣點之一[^2]。

Gemini 2.0在2024年12月推出，Google把代理能力、原生工具使用列為第二代重點[^2]。Gemini 2.5在2025年3月25日推出，Pro版本登上LMArena排行榜第一名，Google稱2.5系列為思考模型，回答前先進行推理[^3]。

Gemini 3在2025年11月18日推出，Pro版本先行預覽，發表當天同步進入Google搜尋AI模式、Gemini應用程式、AI Studio和Vertex AI[^4]。Google公布Gemini 3 Pro在LMArena得到1501 Elo分，Deep Think模式則先提供安全測試者，之後開放Google AI Ultra訂閱者[^4]。

## 模型

Gemini 3.1 Pro在2026年2月19日推出，Google稱其核心推理能力再進一步，ARC-AGI-2測驗得分77.1%[^5]。2026年年中起，Gemini 3系列陸續推出3.5 Flash、3.6 Flash、3.8 Flash等版本，Flash定位速度和成本，Flash-Lite定位高流量低成本任務[^6]。

Gemini 4 Argon在2026年10月1日公布，10月13日全球開放，定位複雜程式開發、金融、法律、資安防禦和科學工作，輸出上限擴大到100萬token[^7]。Argon上市價格為每百萬輸入token 2美元、輸出token 10美元，優惠期結束後調整為4美元和20美元[^7]。

Gemini 4 Hydrogen在2026年11月12日推出，定位日常程式開發和代理工作流程，價格為每百萬輸入token 1.50美元、輸出token 7.50美元[^8]。Gemini 4 Neon在2026年11月18日推出，定位複雜程式開發、知識工作和科學流程，價格為每百萬輸入token 3美元、輸出token 15美元[^9]。

Google DeepMind模型卡清單顯示，2026年11月10日更新Gemini 4 Carbon，11月12日更新Hydrogen，11月18日更新Neon，第四代以元素名稱區分型號，和第三代的數字版本並行販售[^10]。Carbon定位最強推理和長程代理工作，Neon兼顧深度和效率，Hydrogen主打快速執行，Argon主打深度工作[^11]。

## 產品

Gemini應用程式在2026年10月達到10億用戶，Alphabet執行長Sundar Pichai在第三季財報說明中公布此數字，API每分鐘處理近320億token[^12]。Gemini同時進入Google搜尋AI模式、Workspace、Android和開發者平台AI Studio，企業端透過Vertex AI和Gemini API取用[^4]。

Google在2026年12月推出試辦方案，讓Google AI Ultra訂閱者在第三方程式開發工具中使用Gemini 4模型，試辦期到2027年1月9日[^13]。Gemini的競爭對手包括[[claude|Claude]]和[[grok|Grok]]，三家公司在2026年都推出新一代旗艦模型，競爭焦點集中在代理程式開發、長上下文和推理成本[^6]。

## 安全

Google稱Gemini 4 Argon配備公司歷來最完整的防護組合，上市前先透過Fairwind計畫提供受信任的資安防禦者測試，並參與美國政府自願性的上市前模型取用程序[^7]。DeepMind為每個Gemini版本發布模型卡，記載輸入輸出規格、知識截止日期和已知限制，Gemini 4系列知識截止日期為2026年3月[^10]。

## 爭議

2024年2月，Gemini圖片生成功能產出歷史人物種族描繪錯誤的圖片，例如把美國開國元勳畫成不同族裔，圖片在社群平台流傳後引發批評[^14]。Google在2024年2月22日暫停Gemini生成人物圖片，稱正在修正歷史描繪不準確的問題，改進版將重新推出[^14]。

Google搜尋高層Prabhakar Raghavan在2024年2月23日說明，團隊為呈現多元人物所做的調整，沒有處理不應呈現多元的情境，模型也變得過度謹慎、拒絕部分正常請求[^15]。人物圖片生成功能在2024年8月28日以Imagen 3模型恢復，先提供付費用戶英文版測試[^15]。

## 現況

截至2026年12月，Gemini 4系列有Carbon、Neon、Hydrogen、Argon四個型號，Gemini 3系列的3.8 Flash等版本仍在販售，兩代產品線並行[^6]。Google在2026年11月回顧中把Neon、Carbon、Hydrogen列為當月主要發布，Gemini應用程式、API和Workspace是主要取用管道[^11]。

## 功能

Gemini原生多模態架構讓同一模型處理文字、圖片、音訊和影片輸入，長上下文支援整份文件、程式碼庫和影音內容分析[^16]。[[deepmind|Google DeepMind]]在模型頁把Gemini 4列為新一代前沿智慧，Neon、Hydrogen、Carbon和Argon分別對應不同速度、成本和推理深度需求[^16]。Gemini 3應用程式更新加入生成式介面和Gemini Agent，Agent能串連Deep Research、Canvas和Workspace應用程式執行多步驟任務，先開放美國Google AI Ultra訂閱者[^4]。開發者透過Gemini API和AI Studio取用模型，企業透過Vertex AI部署，訂閱者透過Gemini應用程式和搜尋AI模式使用，同一模型家族覆蓋消費、開發和企業三種管道[^4]。`,
  sources: [
    { title: 'What Is Google Gemini? Google’s 2023 AI Model', url: 'https://history.itlibra.com/en/events/google-gemini-2023', publisher: 'ITLibra', accessDate: '2026-12-17' },
    { title: 'A new era of intelligence with Gemini 3', url: 'https://blog.google/intl/en-mena/product-updates/explore-get-answers/gemini-3-launches-in-mena/', publisher: 'Google', date: '2025-11-18', accessDate: '2026-12-17' },
    { title: 'Gemini 2.5: Our newest Gemini model with thinking', url: 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-model-thinking-updates-march-2025/', publisher: 'Google', date: '2025-03-25', accessDate: '2026-12-17' },
    { title: 'See new Gemini app updates with the Gemini 3 AI model', url: 'https://blog.google/products-and-platforms/products/gemini/gemini-3-gemini-app/', publisher: 'Google', date: '2025-11-18', accessDate: '2026-12-17' },
    { title: 'Gemini 3.1 Pro: Announcing our latest Gemini AI model', url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/', publisher: 'Google', date: '2026-02-19', accessDate: '2026-12-17' },
    { title: 'Gemini 4 vs Gemini 3: Should You Upgrade', url: 'https://www.su8.codes/blog/gemini-4-vs-gemini-3', publisher: 'SU8 Codes', accessDate: '2026-12-17' },
    { title: 'Gemini 4 Argon: our next era of frontier intelligence', url: 'https://blog.google/intl/en-mena/company-news/technology/gemini-4-argon-our-next-era-of-frontier-intelligence/', publisher: 'Google', date: '2026-10-01', accessDate: '2026-12-17' },
    { title: 'Introducing Gemini 4 Hydrogen', url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-Hydrogen/', publisher: 'Google', date: '2026-11-12', accessDate: '2026-12-17' },
    { title: 'Introducing Gemini 4 Neon', url: 'https://blog.google/intl/en-in/products/introducing-gemini-4-neon/', publisher: 'Google', date: '2026-11-18', accessDate: '2026-12-17' },
    { title: 'Model cards', url: 'https://deepmind.google/models/model-cards/', publisher: 'Google DeepMind', accessDate: '2026-12-17' },
    { title: 'Google AI announcements from November 2026', url: 'https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-november-2026/', publisher: 'Google', date: '2026-12-03', accessDate: '2026-12-17' },
    { title: 'Google Gemini Statistics (December 2026): Search & App Data', url: 'https://www.rhinorank.io/blog/google-gemini-stats/', publisher: 'RhinoRank', accessDate: '2026-12-17' },
    { title: 'Use your Google AI Ultra plan in eligible coding agents', url: 'https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/', publisher: 'Google', date: '2026-12-09', accessDate: '2026-12-17' },
    { title: 'Google pauses AI tool Gemini’s ability to generate images of people after historical inaccuracies', url: 'https://techcrunch.com/2024/02/22/google-gemini-image-pause-people/', publisher: 'TechCrunch', date: '2024-02-22', accessDate: '2026-12-17' },
    { title: 'Why did Google pause Gemini’s AI images of people in 2024?', url: 'https://warningshots.ai/i/gemini-image-generation-pause/', publisher: 'Warning Shots', accessDate: '2026-12-17' },
    { title: 'Gemini', url: 'https://deepmind.google/models/gemini/', publisher: 'Google DeepMind', accessDate: '2026-12-17' },
  ],
  relatedIds: ['google', 'artificial-intelligence', 'large-language-model', 'chatgpt', 'claude', 'grok'],
};
