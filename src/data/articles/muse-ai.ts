import { Article } from '../../types';

export const museAiArticle: Article = {
  id: 'muse',
  title: 'Muse',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/AI代理', '企業/Meta', '產品/個人助理', '科技/大型語言模型'],
  date: '2026-12-22',
  icon: '🦉',
  excerpt: 'Muse是Meta在2026年9月8日推出的個人AI代理，能連接使用者的電子郵件、日曆、付款與購物帳號代為執行任務，免費版有使用額度，付費方案每月20美元起。',
  infobox: {
    title: 'Muse',
    subtitle: 'Meta個人AI代理',
    rows: [
      { label: '開發者', value: 'Meta Platforms' },
      { label: '推出日期', value: '2026年9月8日' },
      { label: '類型', value: '個人AI代理' },
      { label: '底層模型', value: 'Muse Spark系列' },
      { label: '平台', value: 'iOS、Android、muse.ai、WhatsApp' },
      { label: '付費方案', value: 'Power每月20美元、Maximum每月100美元' },
      { label: '專屬裝置', value: 'Muse Charm（299美元）' },
      { label: '官方網站', value: 'muse.ai' },
    ],
  },
  markdown: `**Muse**是Meta推出的個人AI代理，2026年9月8日在美國上線，透過iOS、Android、網站muse.ai與[[whatsapp|WhatsApp]]提供服務。Muse連接使用者的電子郵件、日曆、付款與購物帳號後，能代為寄信、訂票、填表、購物與規劃目標，使用者關閉應用程式後仍在雲端持續工作。Muse由Meta超級智慧實驗室開發的Muse Spark模型系列驅動，免費版有使用額度，付費方案分為每月20美元的Power與每月100美元的Maximum。

## 推出

[[mark-zuckerberg|馬克·祖克柏]]在2026年9月8日透過[[instagram|Instagram]]影片宣布Muse上線，把Muse定位為理解使用者目標、全天候協助達成目標的個人代理，舉例包括訂購烘焙材料、申請登山許可、追蹤訓練與健康數據、尋找研究人才[^1]。Meta在2026年年度回顧中稱Muse為「全球第一個個人AI代理」，強調Muse不只回答問題，還能實際完成工作，連接使用者日常使用的應用程式[^2]。

Muse上線初期僅在美國提供，之後擴展到新加坡、英國、歐盟與印度等市場，歐盟在2026年12月7日開放18歲以上使用者，印度在12月15日先推出iOS版[^3]。Meta在2026年9月29日推出小型企業版Muse for Small Business，串接Shopify、QuickBooks、Stripe等商業工具，不另收費用[^4]。

## 功能

Muse能寄送電子郵件、預訂旅遊、降低帳單、填寫表單、建立計畫、把食譜Reels轉成購物清單、發送邀請、議價與購物，執行敏感步驟前會先向使用者確認[^5]。使用者用對話方式下達指令，Muse在自己的雲端電腦中操作瀏覽器與已連接的帳號完成任務，並記住使用者重視的事項[^6]。

Muse提供目標追蹤、排程工作、文件與試算表製作、個人化資訊流等功能，使用者能自訂Muse的外觀、名稱與性格[^2]。Meta把Muse定位為「個人超級智慧」的起點，與[[chatgpt|ChatGPT]]、[[gemini|Gemini]]、[[claude|Claude]]、[[grok|Grok]]等以對話問答為主的產品區隔，主打代為執行而非僅供諮詢[^1]。

## 模型

Muse的底層模型是Muse Spark系列，由Meta超級智慧實驗室開發，首版在2026年4月8日發布，是該實驗室的第一個模型[^7]。Meta在2025年6月投資143億美元取得Scale AI的49%股份，並延攬Scale AI共同創辦人Alexandr Wang出任首席AI長、領導超級智慧實驗室[^7]。

Muse Spark是原生多模態推理模型，支援工具使用、視覺思維鏈與多代理編排，2026年9月2日推出的1.3版成為Muse上線時的代理模型[^8]。Muse Spark採閉源授權，與Meta先前開放權重的Llama系列不同，開發者透過Meta Model API付費使用[^9]。

## 隱私架構

祖克柏在發布影片中說明，Muse從設計之初採用私有Secure VM與Secure Credential Store，Meta無法讀取使用者的密碼與信用卡資料，敏感操作需要使用者確認[^1]。Muse另有Sentinel機制決定哪些資料能送出到網際網路，代理在專屬雲端電腦中運作，與使用者的個人裝置隔離[^10]。

Meta表示Muse的對話內容不會分享給廣告系統，TechCrunch在上線報導中指出，Muse要求使用者信任Meta處理比以往更多的個人資訊，Meta的說法在報導刊出時尚未經獨立驗證[^11]。Meta承諾推出以使用者持有金鑰加密的Confidential VM模式，比照WhatsApp端對端加密的作法，讓Meta也無法查看訊息內容[^10]。

## 定價

Muse免費版每週有1億個token的使用額度，Power方案每月20美元、每週5億個token，Maximum方案每月100美元、每週30億個token[^12]。TechCrunch報導，Muse上線時要求使用者先綁定付款卡，Meta預期多數使用者會停留在免費版[^13]。

Meta訂閱業務主管Helen Ma在2026年12月告訴Semafor，Muse將併入Meta One訂閱平台，企業基本存取維持免費，Meta同時規劃向商家收取費用，並未排除在對話中置入廣告[^12]。

## 裝置

Muse Charm是Meta為Muse打造的專屬裝置，售價299美元，2026年12月1日開放訂購，12月3日在Meta Lab門市販售，首批數量有限[^14]。Muse Charm具備24小時電池續航、藍牙、Wi-Fi與Verizon 5G，附12個月免費行動數據，僅在美國販售[^15]。

路透社報導，祖克柏推動Meta朝裝置方向發展，試圖把Muse帶出智慧型手機之外[^16]。Engadget指出，Muse Charm的訂購方式是請Muse代理代為下單，裝置本身被形容為電子雞造型的AI小工具[^17]。

## 競爭

2026年個人代理市場競爭激烈，OpenAI在9月29日推出dots，Google的Gemini Spark在5月宣布並進行測試，Perplexity Computer在2月25日上線，Muse在9月8日率先以消費產品形式推出[^6]。Muse與[[facebook|Facebook]]、[[instagram|Instagram]]同屬Meta旗下產品，Meta把代理連接到自家社交與訊息應用程式，形成與其他AI公司不同的分發路徑[^2]。

## 評價

TechCrunch以「Meta推出Muse AI代理，消費者會信任嗎」為題報導上線，指出Meta過去有聯邦貿易委員會和解、劍橋分析事件等紀錄，信任是Muse面對的核心問題，Wealth Engine的分析引述了這項質疑[^13]。GeekTicker指出，Muse Spark在GPQA Diamond科學推理測驗得分89.5%，低於Gemini 3.1 Pro的94.3%與Claude Opus 4.6的92.7%[^18]。AgentLed的產品說明認為，Muse的定位是像真人一樣傳訊息交辦任務，敏感步驟會先徵求同意[^10]。

Beconfidency的分析指出，Muse的重要性不只在功能清單，而在分發規模，Meta旗下應用程式的用戶基礎讓個人代理能直接觸及大量消費者[^6]。Bull or Bear的生態分析把Muse視為Meta在2026年把雲端自主代理放在日常任務、社交探索與零售交易中心位置的旗艦產品[^19]。`,
  sources: [
    { title: 'Mark Zuckerberg announces Muse launch', url: 'https://www.instagram.com/reel/DdCYVC5Bjca/', publisher: 'Instagram', date: '2026-09-08', accessDate: '2026-12-22' },
    { title: 'Meta’s 2026 Highlights: Muse, AI Glasses, and Building a Positive AI Future', url: 'https://about.fb.com/news/2026/12/meta-2026-highlights-ai-glasses-data-centers-muse-youth-well-being/', publisher: 'Meta', date: '2026-12-18', accessDate: '2026-12-22' },
    { title: 'Meta Muse: Pricing, Benchmarks & Security', url: 'https://neuraltrust.ai/blog/meta-muse', publisher: 'NeuralTrust', date: '2026-12-17', accessDate: '2026-12-22' },
    { title: 'What is Meta’s Muse agent, and should a business use it?', url: 'https://www.wakato.io/blog/what-is-meta-muse-and-should-a-business-use-it', publisher: 'Wakato', accessDate: '2026-12-22' },
    { title: 'Meta Muse AI Agent: Personal Computing With a Memory', url: 'https://beconfidency.agency/insights/meta-muse-personal-ai-agent', publisher: 'Beconfidency', accessDate: '2026-12-22' },
    { title: 'Meta Muse Review: The Personal AI Agent That Keeps Working After You Close the App', url: 'https://techlizard.com/?p=1813', publisher: 'TechLizard', accessDate: '2026-12-22' },
    { title: 'Meta debuts the Muse Spark model in a ground-up overhaul of its AI', url: 'https://techcrunch.com/2026/04/08/meta-debuts-the-muse-spark-model-in-a-ground-up-overhaul-of-its-ai/', publisher: 'TechCrunch', date: '2026-04-08', accessDate: '2026-12-22' },
    { title: 'What Is Muse Spark? Meta’s AI Model Explained', url: 'https://alien.org/blog/muse-spark', publisher: 'Alien.org', accessDate: '2026-12-22' },
    { title: 'Muse: Meta Superintelligence Labs AI Model', url: 'https://sibuilders.io/models/muse', publisher: 'SI Builders', accessDate: '2026-12-22' },
    { title: 'What Is Meta Muse? Meta’s Personal AI Agent Explained', url: 'http://agentled.com/agents/meta-muse/what-is', publisher: 'AgentLed', date: '2026-12-15', accessDate: '2026-12-22' },
    { title: 'Meta Muse AI Agent: Pricing, How to Use It, and How to Approve or Disconnect', url: 'https://life.thoysinc.com/en/meta-muse-ai-agent-guide/', publisher: 'Life in the US Notes', date: '2026-12-14', accessDate: '2026-12-22' },
    { title: 'Meta Muse Pricing (2026): Free Tier, Plans and the Charm', url: 'https://www.krewbot.com/meta-muse-pricing', publisher: 'KrewBot', date: '2026-12-12', accessDate: '2026-12-22' },
    { title: 'Meta Muse AI Agent Launches at $20 a Month', url: 'https://wealthengine.blog/2026/09/08/meta-muse-ai-agent/', publisher: 'Wealth Engine', date: '2026-09-08', accessDate: '2026-12-22' },
    { title: 'Meta’s Muse Charm is officially on sale', url: 'https://techcrunch.com/2026/12/01/metas-muse-charm-is-officially-on-sale/', publisher: 'TechCrunch', date: '2026-12-01', accessDate: '2026-12-22' },
    { title: 'Meta Launches $299 Muse Charm', url: 'https://www.macrumors.com/2026/12/01/meta-launches-muse-charm/', publisher: 'MacRumors', date: '2026-12-01', accessDate: '2026-12-22' },
    { title: 'Meta starts selling $299 Muse Charm AI device', url: 'https://www.channelnewsasia.com/business/meta-starts-selling-299-muse-charm-ai-device-6602816', publisher: 'Channel News Asia（路透社）', date: '2026-12-03', accessDate: '2026-12-22' },
    { title: 'Meta’s Muse Charm is on sale now for $299, but you have to ask your agent to buy one', url: 'https://www.engadget.com/2332605/metas-muse-charm-is-on-sale-now-for-dollar299-but-you-have-to-ask-your-agent-to-buy-one/', publisher: 'Engadget', date: '2026-12-01', accessDate: '2026-12-22' },
    { title: 'Meta’s Superintelligence Lab Shows Its First Hand: Inside Muse Spark', url: 'https://geekticker.com/2026/12/10/meta-muse-spark-superintelligence-labs-first-model/', publisher: 'GeekTicker', date: '2026-12-10', accessDate: '2026-12-22' },
    { title: 'Meta Muse Ecosystem: Architecture, Strategy & Risk Analysis', url: 'https://bullorbear.beehiiv.com/p/meta-muse-ecosystem', publisher: 'Bull or Bear', accessDate: '2026-12-22' },
  ],
  relatedIds: [],
};
