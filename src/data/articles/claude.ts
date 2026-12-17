import { Article } from '../../types';

export const claudeArticle: Article = {
  id: 'claude',
  title: 'Claude',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/大型語言模型', '商業/科技公司', '科技/AI安全', '社會/網路文化'],
  date: '2026-12-17',
  icon: '🧡',
  excerpt: 'Claude是Anthropic開發的大型語言模型家族和AI助理，以憲法AI訓練方法和安全定位著稱，2026年最新旗艦為Claude Fable 5.2。',
  infobox: {
    title: 'Claude',
    subtitle: 'Anthropic AI助理',
    rows: [
      { label: '開發者', value: 'Anthropic' },
      { label: '首次發表', value: '2023年3月14日' },
      { label: '名稱由來', value: '資訊理論之父克勞德·夏農' },
      { label: '最新旗艦', value: 'Claude Fable 5.2（2026年11月9日）' },
      { label: '現行系列', value: 'Fable、Opus、Sonnet、Haiku' },
      { label: '上下文長度', value: '100萬token' },
      { label: '訓練方法', value: '憲法AI' },
      { label: '取用方式', value: 'claude.ai、行動應用程式、API' },
    ],
  },
  markdown: `**Claude**是Anthropic開發的[[large-language-model|大型語言模型]]家族，也是其[[artificial-intelligence|人工智慧]]助理產品的名稱。Claude以憲法AI訓練方法和安全定位著稱，模型分為Fable、Opus、Sonnet、Haiku等等級，透過claude.ai、行動應用程式和API提供服務。2026年最新旗艦模型是Claude Fable 5.2。

## 歷史

Anthropic由前[[openai|OpenAI]]員工在2021年創立，創辦人包含Dario Amodei和Daniela Amodei兄妹，公司定位是人工智慧安全和研究機構[^1]。Claude名稱向資訊理論之父克勞德·夏農致敬，首代Claude在2023年3月14日推出，分為Claude和速度較快、成本較低的Claude Instant，透過API和合作夥伴產品提供[^2]。

Claude 3家族在2024年3月推出，分為Opus、Sonnet、Haiku三個等級，Opus是當時Anthropic能力最強的模型，Haiku和Sonnet在2024年3月19日登上[[google|Google]] Cloud Vertex AI[^3]。Claude.ai網頁版和iOS應用程式在2024年5月開放歐洲用戶，免費版和Pro訂閱方案同步推出[^4]。

Claude Opus 4在2025年5月22日推出，Anthropic首次啟用ASL-3等級防護，原因是不能排除模型跨越生物武器協助能力的門檻[^5]。2026年Anthropic陸續推出4.6、4.7、4.8、5和5.5等世代，更新節奏約每兩到三個月一輪[^6]。

## 模型

Claude Fable 5在2026年6月9日推出，新增Fable等級，定位高難度技術工作，Mythos 5是同一底層模型降低部分防護的版本，只透過Anthropic控管的管道提供[^7]。Claude Opus 5.5在2026年9月22日推出，Anthropic稱其代理程式開發和知識工作表現領先，典型工作負載運行成本比Opus 5低40%，API價格為每百萬輸入token 4美元、輸出token 20美元[^8]。

Claude Sonnet 5.5在2026年9月28日推出，定位速度和智慧的平衡，價格為每百萬輸入token 2美元、輸出token 10美元[^6]。Claude Haiku 5.5在2026年10月7日推出，定位高流量、低成本和速度敏感任務，價格自每百萬輸入token 0.10美元、輸出token 0.50美元起[^6]。

Claude Fable 5.2和Claude Mythos 5.2在2026年11月9日推出，Anthropic稱兩者是其能力最強的模型，程式開發、金融和科學表現再創新高，API價格為每百萬輸入token 8美元、輸出token 40美元[^9]。Fable 5.2是配備完整防護的公開版本，Mythos 5.2降低防護，只透過受信任取用計畫提供，兩者輸入上限100萬token、每請求最多600張圖片[^10]。

截至2026年11月，Claude現行陣容為Fable 5.2、Opus 5.5、Sonnet 5.5和Haiku 5.5，Anthropic建議多數工作負載從Opus 5.5開始，高流量簡單任務使用Haiku 5.5[^6]。Claude的競爭對手包括[[chatgpt|ChatGPT]]、[[gemini|Gemini]]和[[grok|Grok]]，Anthropic以程式開發能力和安全防護作為主要區隔[^8]。

## 訓練

憲法AI是Anthropic提出的對齊方法，模型依一組書面原則自我批評和修正回答，再以人工智慧回饋的強化學習訓練，減少對大量人類標籤的依賴[^1]。Anthropic在2023年公布Claude憲法原則，來源包含聯合國世界人權宣言等文件，2026年版憲法擴充到約23,000字[^11]。

## 安全

Anthropic在2023年9月發布負責任擴展政策，作為管理先進人工智慧災難性風險的自願框架，2026年2月24日生效的3.0版加入風險報告和前沿安全路線圖要求[^12]。政策3.4版在2026年7月8日生效，2026年8月風險報告把高風險失準的災難性風險評為低，12月更新稱風險上升、信心下降，評級維持低[^13]。

Anthropic稱Opus 5.5是首個配備Fable等級防護的Opus模型，防護範圍包含資安、生物和模型蒸餾，外部紅隊測試超過150小時、發送數萬次請求，沒有產生通用越獄方法[^14]。批評者指出，負責任擴展政策由Anthropic自行撰寫、修訂和評估，沒有外部機構強制執行，屬於自願承諾[^5]。

## 爭議

作家Andrea Bartz、Charles Graeber和Kirk Wallace Johnson在2024年控告Anthropic，指控公司下載數百萬本盜版書籍訓練Claude[^15]。美國聯邦法官William Alsup在2025年6月裁定，以合法購買書籍訓練語言模型屬於合理使用，Anthropic永久保存盜版書庫則不屬於合理使用[^15]。

Anthropic同意支付15億美元和解金，涵蓋約482,460本書，每本最高約3,000美元，法院在2026年7月20日核准最終和解，原告律師稱此為已知金額最高的著作權賠償[^15]。和解範圍只涵蓋2025年8月25日前的行為，模型輸出相關和未來侵權主張不在和解範圍內[^16]。

## 現況

截至2026年12月，Claude Fable 5.2是公開取用的最強模型，Opus 5.5是Anthropic建議的預設起點，Sonnet 5.5和Haiku 5.5分別對應均衡和高流量需求[^6]。Claude透過claude.ai、桌面和行動應用程式、API，以及Amazon Bedrock、Google Cloud等雲端平台提供，模型權重不對外開放[^10]。

## 功能

Claude接受文字和圖片輸入，輸出文字，長上下文支援整份文件和程式碼庫分析，Fable 5.2每請求最多處理600張圖片[^10]。[[anthropic|Anthropic]]把Opus定位長時間代理程式開發和知識工作，Sonnet定位速度和智慧平衡，Haiku定位高流量低成本任務，Fable定位高難度技術工作[^6]。Claude透過Messages API提供無狀態REST介面，模型權重不對外開放，下游供應商只能黑箱推論取用[^10]。Anthropic在2026年公益報告中稱，Claude已用於蛋白質設計等科學工作，外部紅隊對Opus 5.5防護進行超過150小時測試[^14]。`,
  sources: [
    { title: 'Claude AI | Chatbot, Anthropic, Models, Families, & Weaknesses', url: 'https://www.britannica.com/topic/Claude-AI', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-17' },
    { title: 'Anthropic launches Claude, a chatbot to rival OpenAI’s ChatGPT', url: 'https://techcrunch.com/2023/03/14/anthropic-launches-claude-a-chatbot-to-rival-openais-chatgpt/', publisher: 'TechCrunch', date: '2023-03-14', accessDate: '2026-12-17' },
    { title: 'Claude 3 models on Vertex AI', url: 'https://www.anthropic.com/news/google-vertex-general-availability', publisher: 'Anthropic', date: '2024-03-19', accessDate: '2026-12-17' },
    { title: 'Claude is now available in the EU', url: 'https://www.anthropic.com/news/claude-europe', publisher: 'Anthropic', date: '2024-05-14', accessDate: '2026-12-17' },
    { title: 'Responsible Scaling Policy', url: 'https://claude.vi.ki/responsible-scaling-policy/history/3', publisher: 'Claude Wiki', accessDate: '2026-12-17' },
    { title: 'Anthropic Claude models: lineup and how to choose', url: 'https://www.bankyblueprints.com/ai/anthropic-models/', publisher: 'Banky Blueprints', accessDate: '2026-12-17' },
    { title: 'Claude Mythos 5 + Fable 5 Model Documentation Form v2', url: 'https://trust.anthropic.com/doc/trust?rid=6a6c6613e70790516bb8e66d&r=iz673w96495gyjer8h78n&download=true', publisher: 'Anthropic', date: '2026-07-24', accessDate: '2026-12-17' },
    { title: 'Announcements', url: 'https://www.anthropic.com/news/announcements', publisher: 'Anthropic', accessDate: '2026-12-17' },
    { title: 'Newsroom', url: 'https://www.anthropic.com/news', publisher: 'Anthropic', accessDate: '2026-12-17' },
    { title: 'Model Documentation Form (Fable 5.2 and Mythos 5.2)', url: 'https://trust.anthropic.com/doc/trust?rid=6af218aac4eecdb7fd9b9024&r=iz673w96495gyjer8h78n&download=true', publisher: 'Anthropic', date: '2026-11-09', accessDate: '2026-12-17' },
    { title: 'Claude release (2023): Meet Claude', url: 'https://epoch.founden.co/events/claude', publisher: 'Epoch Chronicle', accessDate: '2026-12-17' },
    { title: 'Anthropic’s Responsible Scaling Policy (version 3.0)', url: 'https://assets.claude.com/e670587677525f28df69b59e5fb4c22cc5461a17.pdf', publisher: 'Anthropic', date: '2026-02-24', accessDate: '2026-12-17' },
    { title: 'Anthropic’s Responsible Scaling Policy', url: 'https://tg.zswa.cc/responsible-scaling-policy', publisher: 'Anthropic', accessDate: '2026-12-17' },
    { title: 'Anthropic 2026 Public Benefit Report', url: 'https://www-cdn.anthropic.com/a9ceec76a54d28d27affffcdab6faf7c142cd587.pdf', publisher: 'Anthropic', accessDate: '2026-12-17' },
    { title: 'Bartz v. Anthropic', url: 'https://www.edgepedia.org/bartz-v-anthropic', publisher: 'Edgepedia', accessDate: '2026-12-17' },
    { title: 'Bartz v. Anthropic Settlement: Copyright Exposure', url: 'https://theinnovationattorney.com/bartz-v-anthropic-settlement-copyright-exposure/', publisher: 'The Innovation Attorney', accessDate: '2026-12-17' },
  ],
  relatedIds: ['artificial-intelligence', 'large-language-model', 'openai', 'chatgpt', 'gemini', 'grok'],
};
