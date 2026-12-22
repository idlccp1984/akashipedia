import { Article } from '../../types';

export const websimArticle: Article = {
  id: 'websim',
  title: 'Websim',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/網路平台', '文化/網路文化', '娛樂/電子遊戲', '科技/軟體'],
  date: '2026-12-22',
  icon: '🌐',
  excerpt: 'Websim是2024年推出的AI生成網站平台，使用者輸入文字描述或虛構網址，AI即生成可互動的網頁、遊戲與應用程式，2026年12月推出Worlds主題社群。',
  infobox: {
    title: 'Websim',
    subtitle: 'AI生成網站平台',
    rows: [
      { label: '開發者', value: 'Websim, Inc.' },
      { label: '推出年份', value: '2024年' },
      { label: '網站', value: 'websim.com' },
      { label: '舊網址', value: 'websim.ai（重新導向）' },
      { label: '類型', value: 'AI網站與遊戲生成平台' },
      { label: '平台', value: '網頁瀏覽器' },
      { label: '收費', value: '免費方案與付費訂閱並行' },
      { label: '總部', value: '美國舊金山' },
    ],
  },
  markdown: `**Websim**是2024年推出的AI生成網站平台，使用者輸入文字描述或虛構網址，AI即寫出程式碼並生成可在瀏覽器直接遊玩、操作的互動網頁、遊戲與應用程式。平台由Websim, Inc.營運，現行網址為websim.com，早期的websim.ai會重新導向至新網址。

## 起源

Websim在2024年初以WebSim之名在websim.ai上線，共同創辦人Rob Haisfield在2024年4月27日的Latent Space節目中表示，產品源自一場Mistral黑客松，靈感來自WorldSim這個模擬完整世界的提示詞[^1]。早期版本使用Claude 3，輸入虛構網址後生成不存在的網頁，頁面中的每個連結又通往另一個虛構頁面，名稱由此而來，意指模擬的網路[^2]。[[人工智慧]]生成內容的玩法在2024年6月經科技媒體報導後擴散，BGR當時的報導把服務稱為Websim.ai[^3]。

公司資料顯示Websim, Inc.於2024年在[[美國]]加州設立，總部位於舊金山，投資方包含True Ventures、Abstract Ventures與South Park Commons[^4]。創辦團隊名單在不同資料來源之間不一致，South Park Commons列出Sean Lee、Rob Haisfield與Max Bittker為創辦人[^2]。網址在2025年5月底由websim.ai遷移至websim.com，舊網址改為重新導向[^1]。

## 功能

使用者在輸入框描述想法後，AI代理寫出HTML、JavaScript與素材，成果即時在瀏覽器預覽，並發布到公開動態牆供他人遊玩、留言與再創作[^5]。平台內建的AI能力包含文字與影像理解、影像生成與11種語言的文字轉語音，專案不必自行申請API金鑰或架設伺服器[^6]。2025年11月13日的產品說明把Websim定位為面向初學者的開發工具替代方案，主打原型製作與實驗學習[^2]。

2026年8月21日的官方更新加入多人連線改版、資料庫支援強化、再創作建議、群體共建專案與會閱讀留言的代理[^7]。群體共建讓訪客提出想法並投票，代理實作勝出的提案並標註貢獻者，官方舉例的Websim City 2.0有超過30名貢獻者[^8]。2026年7月起使用者可連結[[ChatGPT]]帳號，讓建置代理改用該帳號運作，不消耗Websim點數[^9]。

2026年12月中旬首頁改版，專案依主題歸入Worlds，每個World有自己的動態牆與貼文，首頁列出Studio、Multiplayer、Numberblocks、Arcade與Horror等World[^10]。官方部落格最新文章為2026年8月21日的更新公告，Worlds改版未見官方部落格宣布[^10]。

## 收費

免費模型可無限次執行，標準模型每次消耗100點數，進階模型需Pro或Max方案並消耗點數[^1]。免費每日點數在2026年1月12日結束，創作者計畫與影片獎勵同步暫停[^11]。方案價格只在登入後顯示，公開頁面查不到確切金額，2026年11月的查核顯示方案頁會導向登入畫面[^6]。服務條款載明使用者保留所提供內容與生成成果的所有權，平台不以13歲以下兒童為對象[^6]。

## 評價

評測網站the-ai-future.com給Websim 3.5分（滿分5分），肯定其快速製作遊戲與原型的用途，扣分理由包含點數規則反覆變動、帳務抱怨與授權條款[^5]。better-design.com在2026年12月19日的查核指出，Websim適合快速遊戲、玩具與原型，不適合正式上線的軟體產品[^1]。LaunchToolsAI在2026年5月的評測指出平台沒有匯出功能，專案無法下載或嵌入其他網站，成果只能留在Websim網域內[^12]。[[台灣]]使用者接觸此類平台時，生成內容的著作權歸屬與點數消費規則是常見的討論焦點，條款文字成為主要依據[^6]。

## 現況

2026年12月19日的查核確認websim.com正常運作，首頁已換成Worlds版面，當日仍有新貼文，平台沒有手機應用程式[^1]。流量分析網站Semrush估計websim.com在2026年11月有337萬次造訪，平均停留時間19分17秒[^13]。2026年初社群曾傳出Websim停運的消息，網站實際持續運作，官方部落格維持更新至2026年8月[^1]。`,
  sources: [
    { title: 'Websim: What It Is, Is It Free, and Is It Safe? (2026)', url: 'https://better-design.com/blog/websim-ai', publisher: 'better-design.com', accessDate: '2026-12-22' },
    { title: 'WebSim.ai — Latent Space', url: 'https://latent.space/wiki/websim-ai-0309f8a4/', publisher: 'Latent Space', accessDate: '2026-12-22' },
    { title: 'AI Websites: This Tool Makes Fake Web Pages With One Text Prompt', url: 'https://www.itechguides.com/ai-websites-this-tool-makes-fake-web-pages-with-one-text-prompt/', publisher: 'iTechGuides', accessDate: '2026-12-22' },
    { title: 'Websim company profile', url: 'https://akta.pro/company-profiles/000b6sj/websim', publisher: 'akta.pro', accessDate: '2026-12-22' },
    { title: 'Websim AI review: free plan, credits, features and who it is for', url: 'https://the-ai-future.com/reviews/websim-ai', publisher: 'the-ai-future.com', accessDate: '2026-12-22' },
    { title: 'Websim AI: Is It Free? Games, Export and Limits', url: 'https://oryn.dev/blog/websim-ai', publisher: 'oryn.dev', accessDate: '2026-12-22' },
    { title: 'WebSim Blog', url: 'https://websim.com/blog', publisher: 'Websim', accessDate: '2026-12-22' },
    { title: 'Best Websim Games: 10 AI-Made Picks and Where to Play', url: 'https://roam.gg/best-websim-games', publisher: 'roam.gg', accessDate: '2026-12-22' },
    { title: 'How to Make a Game in Websim: Create, Test, Post', url: 'https://roam.gg/make/how-to-make-a-game-on-websim/', publisher: 'roam.gg', accessDate: '2026-12-22' },
    { title: 'Websim: AI tool for Game Developers', url: 'https://aiagentfy.app/tool/websim/', publisher: 'AIAgentfy', accessDate: '2026-12-22' },
    { title: 'WebSim AI: AI App and Game Builder Features, Pricing & Use Cases', url: 'https://www.nextfor.ai/products/websim-ai', publisher: 'nextfor.ai', accessDate: '2026-12-22' },
    { title: 'WebSim Review 2026', url: 'https://launchtoolsai.com/tools/websim', publisher: 'LaunchToolsAI', accessDate: '2026-12-22' },
    { title: 'websim.com Website Traffic, Ranking, Analytics [November 2026]', url: 'https://www.semrush.com/website/websim.com/overview/', publisher: 'Semrush', accessDate: '2026-12-22' },
  ],
  relatedIds: [],
};
