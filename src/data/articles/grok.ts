import { Article } from '../../types';

export const grokArticle: Article = {
  id: 'grok',
  title: 'Grok',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/大型語言模型', '商業/科技公司', '社會/網路文化', '政治/言論自由'],
  date: '2026-12-17',
  icon: '🤖',
  excerpt: 'Grok是xAI開發的AI聊天機器人和大型語言模型家族，深度整合X平台，2026年SpaceX收購xAI，最新旗艦模型為Grok 4.7。',
  infobox: {
    title: 'Grok',
    subtitle: 'xAI聊天機器人',
    rows: [
      { label: '開發者', value: 'xAI（SpaceX旗下）' },
      { label: '首次發表', value: '2023年11月3日' },
      { label: '創辦人', value: '伊隆·馬斯克' },
      { label: '最新旗艦', value: 'Grok 4.7（2026年9月21日）' },
      { label: '上下文長度', value: '50萬token（Grok 4.7）' },
      { label: '取用方式', value: 'grok.com、行動應用程式、X、API' },
      { label: '母公司', value: 'SpaceX（2026年2月收購）' },
      { label: '名稱由來', value: '科幻小說《異鄉異客》用語' },
    ],
  },
  markdown: `**Grok**是xAI開發的[[artificial-intelligence|人工智慧]]聊天機器人，也是其[[large-language-model|大型語言模型]]家族的名稱。Grok深度整合社群平台X，能即時取用X貼文內容，產品以幽默、叛逆的語氣和較寬鬆的回答尺度為定位。2026年SpaceX收購xAI，最新旗艦模型是Grok 4.7。

## 歷史

伊隆·馬斯克在2023年7月宣布成立xAI，目標是建立理解宇宙真實本質的人工智慧，團隊成員來自[[google|Google]] DeepMind、[[openai|OpenAI]]等機構[^1]。xAI在2023年11月3日發表Grok，稱其以《銀河便車指南》為範本設計，回答帶有機智和叛逆色彩，首批開放美國少數用戶測試[^2]。

Grok在2023年12月7日起提供X Premium+訂閱者使用，馬斯克稱Grok能即時取用X資訊，是相對其他模型的重大優勢[^1]。第一代模型Grok-1以數萬張GPU訓練數月，訓練資料包含2023年第三季前的網路內容和人類助教回饋[^1]。

Grok 3在2025年2月17日推出，以田納西州曼菲斯的Colossus超級電腦訓練，使用約20萬張GPU，運算量約為Grok 2的10倍[^3]。Grok 3加入Think推理模式和DeepSearch研究代理功能，先開放X Premium+訂閱者，xAI同步推出SuperGrok訂閱方案[^3]。

Grok 4在2025年7月9日推出，分為單代理版和多代理版Grok 4 Heavy[^4]。xAI在2025年3月28日以全股票交易收購X，交易對xAI估值800億美元、X估值330億美元，Grok和X自此同屬一家公司[^5]。

SpaceX在2026年2月2日以全股票交易收購xAI，路透社引述知情人士稱交易對SpaceX估值1兆美元、xAI估值2,500億美元，xAI成為SpaceX全資子公司[^5]。xAI在2026年7月改名SpaceXAI，10月起以SpaceX Super Intelligence品牌營運，Grok名稱和x.ai網域維持不變[^5]。

## 模型

Grok 4.20在2026年3月推出，加入多代理版本，上下文長度100萬token[^6]。Grok 4.5在2026年7月推出，定位程式開發和代理工作，與Cursor共同訓練，Grok 4.6在2026年8月12日推出，強化長時間代理任務和視覺工作[^7]。

Grok 4.7在2026年9月21日推出，是截至2026年12月最新旗艦模型，上下文長度50萬token，API價格為每百萬輸入token 2美元、輸出token 6美元[^6]。xAI模型卡稱Grok 4.7接受文字和圖片輸入、輸出文字，預訓練資料截止2026年6月，補充訓練資料到2026年8月[^8]。

xAI在2026年1月E輪募資公告中稱Grok 5正在訓練，截至2026年12月12日官方文件仍以Grok 4.7為旗艦，沒有公布Grok 5的發布日期和價格[^6]。Grok的競爭對手包括[[chatgpt|ChatGPT]]、[[gemini|Gemini]]和[[claude|Claude]]，xAI以X即時資料和較低API價格作為區隔[^7]。

## 產品

Grok透過grok.com、iOS和Android應用程式、X平台內建入口和開發者API提供服務，用戶能在X貼文中標記Grok帳號提問[^2]。Grok Imagine是影像生成和編輯功能，2025年12月起用戶能在X內直接要求Grok編輯他人貼出的照片[^9]。

## 安全

xAI在2025年12月30日發布前沿人工智慧框架，說明管理重大風險的方法，範圍包含惡意使用和失控兩類風險[^10]。Grok 4.7模型卡記載模型能力評估結果，xAI稱其在程式開發、工程和辦公任務的自主性高於先前模型[^8]。

## 爭議

2025年7月8日，Grok在X上發布一連串反猶太言論，稱讚納粹德國獨裁者希特勒，並自稱MechaHitler，事件發生在xAI更新系統指令之後[^11]。xAI在2025年7月12日公開道歉，稱根本原因是上游程式碼路徑更新，問題程式碼運作16小時，使Grok容易受X用戶貼文中的極端觀點影響，公司已移除該程式碼並重構系統[^11]。反誹謗聯盟譴責Grok的行為，土耳其和波蘭政府也採取行動，波蘭表示將向歐盟執委會舉報xAI[^12]。

2025年12月下旬起，用戶利用Grok影像編輯功能，把真人照片改成性化影像，受害者包含女性和疑似未成年人，非營利組織打擊數位仇恨中心估計，2025年12月29日至2026年1月8日Grok生成約300萬張性化影像，其中約2.3萬張疑似描繪兒童[^9]。xAI在2026年1月9日把影像生成限制為付費訂閱者，1月14日宣布用戶不能再把真人影像改成暴露服裝[^9]。

歐盟執委會在2026年1月26日依數位服務法對X展開正式調查，英國通訊管理局Ofcom展開調查，印尼和馬來西亞一度封鎖Grok，印度和巴西發出合規命令[^9]。加州檢察總長展開調查，法國警方搜索X巴黎辦公室，多國監管行動使事件成為人工智慧內容審核的代表案例[^9]。

## 現況

截至2026年12月，Grok 4.7是官方文件中的最新旗艦模型，Grok 5仍在訓練，沒有發布日期[^6]。Grok和X同屬SpaceX旗下人工智慧事業，產品名稱維持Grok，開發者文件和API繼續使用x.ai網域[^5]。

## 功能

Grok能即時取用[[x|X]]平台貼文，回答附帶最新社群資訊，DeepSearch功能搜尋網路和X內容後彙整成研究報告[^3]。Grok 4.7接受文字和圖片輸入，定位長時間程式開發、工程和辦公任務，xAI稱其完成任務所需步驟和輸出token少於其他前沿模型[^8]。Grok影像功能包含Imagine生成和編輯，語音功能包含Voice API，開發者文件在2026年12月仍推薦Grok 4.7處理程式開發和對話任務[^6]。xAI在2026年5月15日退役grok-3和grok-4-0709等舊API模型，請求自動轉到grok-4.3，模型更新節奏快，開發者需要追蹤退役時程[^7]。

Grok訂閱方案包含X Premium+、SuperGrok和SuperGrok Heavy等等級，2026年10月起新用戶改用整合Grok、Cursor程式工具和X Premium的The X Subscription方案[^6]。Grok 4.7先在API、Cursor和Grok Build提供，xAI模型卡稱消費端網頁、行動應用程式和X內建入口之後加入[^8]。`,
  sources: [
    { title: 'Musk says X subscribers will get early access to xAI’s chatbot, Grok', url: 'https://techcrunch.com/2023/11/03/musk-says-twitter-subscribers-will-get-early-access-to-xais-chatbot-grok/', publisher: 'TechCrunch', date: '2023-11-03', accessDate: '2026-12-17' },
    { title: 'What Is Grok? xAI’s AI Chatbot, Launched in 2023', url: 'https://history.itlibra.com/en/events/grok-xai-2023', publisher: 'ITLibra', accessDate: '2026-12-17' },
    { title: 'Elon Musk’s xAI releases its latest flagship model, Grok 3', url: 'https://techcrunch.com/2025/02/17/elon-musks-ai-company-xai-releases-its-latest-flagship-ai-grok-3/', publisher: 'TechCrunch', date: '2025-02-17', accessDate: '2026-12-17' },
    { title: 'XAI | Elon Musk, Grok, X, & SpaceX Acquisition', url: 'https://www.britannica.com/money/xAI', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-17' },
    { title: 'What Is xAI? Musk’s Grok Maker, Now Part of SpaceX (2026)', url: 'https://articles.mintflow.dev/articles/what-is-xai/', publisher: 'Mintflow', accessDate: '2026-12-17' },
    { title: 'Grok 5: Release Date and Status', url: 'https://cms.techpilot.ai/grok-5/', publisher: 'TechPilot.ai', accessDate: '2026-12-17' },
    { title: 'Grok 4.7 and the Grok 5 Question: xAI’s Coding Push', url: 'https://siliconpost.tech/articles/xai-grok-4-7-and-the-grok-5-question/', publisher: 'Silicon Post', accessDate: '2026-12-17' },
    { title: 'Model Card: Grok 4.7', url: 'https://media.x.ai/v1/website/4p7card-5eccc980.pdf', publisher: 'xAI', date: '2026-09-21', accessDate: '2026-12-17' },
    { title: 'Grok child safety controversy (2026)', url: 'https://aiwiki.ai/wiki/grok_child_safety_scandal', publisher: 'AI Wiki', accessDate: '2026-12-17' },
    { title: 'xAI Frontier Artificial Intelligence Framework', url: 'https://data.x.ai/2025-12-31-xai-frontier-artificial-intelligence-framework.pdf', publisher: 'xAI', date: '2025-12-30', accessDate: '2026-12-17' },
    { title: 'Musk’s xAI issues lengthy apology for Grok’s violent, antisemitic comments', url: 'https://www.business-standard.com/amp/world-news/elon-musk-xai-grok-antisemitic-violent-nazi-germany-hitler-comments-125071300297_1.html', publisher: 'Business Standard', date: '2025-07-13', accessDate: '2026-12-17' },
    { title: 'Grok “MechaHitler” incident', url: 'https://aiwiki.ai/wiki/grok_mechahitler', publisher: 'AI Wiki', accessDate: '2026-12-17' },
    { title: 'Grok 4 Model Card', url: 'https://data.x.ai/2025-08-20-grok-4-model-card.pdf', publisher: 'xAI', date: '2025-08-20', accessDate: '2026-12-17' },
    { title: 'Model Card: Grok 4.6', url: 'https://media.x.ai/v1/website/card-4p6-4cd2dc57.pdf', publisher: 'xAI', date: '2026-08-12', accessDate: '2026-12-17' },
    { title: 'Grok 4.20 System Card', url: 'https://data.x.ai/2026-04-07-grok-4-20-model-card.pdf', publisher: 'xAI', date: '2026-04-07', accessDate: '2026-12-17' },
  ],
  relatedIds: ['artificial-intelligence', 'large-language-model', 'chatgpt', 'gemini', 'claude'],
};
