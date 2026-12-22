import { Article } from '../../types';

export const discordArticle: Article = {
  id: 'discord',
  title: 'Discord',
  category: '科技/社群平台',
  categories: ['科技/社群平台', '科技/通訊軟體', '娛樂/電子遊戲', '文化/網路文化', '科技/美國企業'],
  date: '2026-12-22',
  icon: '🎮',
  excerpt: 'Discord是2015年推出的語音、視訊與文字通訊平台，以伺服器與頻道組織社群，2026年月活躍使用者超過2億人、日活躍使用者超過9,000萬人。',
  infobox: {
    title: 'Discord',
    subtitle: '社群通訊平台',
    rows: [
      { label: '開發者', value: 'Discord Inc.' },
      { label: '創辦人', value: 'Jason Citron、Stanislav Vishnevskiy' },
      { label: '推出日期', value: '2015年5月13日' },
      { label: '總部', value: '美國舊金山' },
      { label: '執行長', value: 'Humam Sakhnini（2025年4月起）' },
      { label: '月活躍使用者', value: '超過2億人（2026年）' },
      { label: '日活躍使用者', value: '超過9,000萬人（2026年第2季）' },
      { label: '收費', value: '免費，Nitro訂閱另計' },
      { label: '網站', value: 'discord.com' },
    ],
  },
  markdown: `**Discord**是2015年推出的語音、視訊與文字通訊平台，使用者在稱為伺服器的社群空間中以頻道分工討論，平台由Discord Inc.營運，總部位於[[美國]]舊金山。Discord在2026年公布月活躍使用者超過2億人，日活躍使用者超過9,000萬人。

## 歷史

共同創辦人Jason Citron在2011年以約1.04億美元把手機遊戲社群OpenFeint賣給[[日本]]GREE，隨後在2012年創辦遊戲工作室Hammer & Chisel，工程師Stanislav Vishnevskiy在2013年加入[^1]。團隊開發平板對戰遊戲Fates Forever期間對既有語音軟體不滿，把自家聊天系統獨立成產品，Discord在2015年5月13日公開推出，初期定位為遊戲玩家語音工具[^2]。2020年疫情期間月活躍使用者倍增至約1.4億人，平台由遊戲社群擴展為一般社群通訊工具[^3]。

2021年3月彭博與華爾街日報報導多家公司有意收購Discord，微軟被指為主要買家，估值約100億美元，Discord最終結束談判維持獨立[^3]。同年公司以約150億美元估值募資5億美元，並宣布與PlayStation整合、獲Sony投資[^1]。Citron在2025年4月把執行長職位交給前動視暴雪副董事長Humam Sakhnini，自己留在董事會擔任顧問[^2]。彭博在2026年1月報導Discord已秘密申請首次公開發行，與高盛、摩根大通合作，截至2026年11月未見公開招股書[^4]。

## 功能

Discord以伺服器為單位組織社群，伺服器內分文字頻道與語音頻道，管理員以身分組控制權限，第三方機器人提供音樂、管理與遊戲功能[^5]。平台支援語音通話、視訊通話、螢幕分享與直播，2026年3月起語音與視訊通話預設端對端加密，文字訊息不在加密範圍[^6]。[[台灣]]的[[虛擬YouTuber]]、遊戲社群與創作者普遍以Discord伺服器作為粉絲聚集與公告管道，功能設計與[[Twitch]]直播社群高度重疊。

付費訂閱Nitro提供自訂表情、較大上傳額度與伺服器加成，美國價格為每月9.99美元，Nitro Basic為每月2.99美元[^4]。營收來源包含Nitro訂閱、商店、Quests廣告與創作者銷售抽成，公司未公布經查核的年度營收[^4]。Sacra估計Discord在2024年底的年度經常性營收為7.25億美元，高於2023年估計的6億美元[^7]。

## 使用者

Discord在2025年4月的人事公告宣布月活躍使用者超過2億人，2026年2月公告沿用此數字作為下限[^7]。2026年第2季日活躍使用者超過9,000萬人，公司表示超過90%使用者會玩電玩遊戲，每月遊戲時數合計19億小時[^4]。註冊帳號總數未公布，統計網站估計介於6.9億至7.5億之間，公司未公布統計方法[^7]。

## 爭議

兒童安全是Discord長期的爭議焦點。2026年2月9日公司宣布全球推出青少年適齡體驗，要求無法判定為成人的使用者以臉部掃描或證件上傳驗證年齡，引發隱私反彈，技術長Vishnevskiy在部落格承認做法未達標，全球上線延至2026年下半年[^8]。反彈背景包含2025年9月第三方供應商外洩事件，約7萬名使用者的政府證件照片外流，Vishnevskiy表示已停止與該供應商合作[^8]。年齡驗證供應商Persona共同創辦人Song公開表示Discord對其能力的說法不準確，稱Persona提供裝置端驗證，雙方說法並陳[^8]。

2026年9月22日起Discord以帳號訊號模型把帳號分為成人、青少年與未確認三組，青少年與未確認帳號預設啟用較嚴格的安全設定，公司表示模型不讀取訊息與通話內容，超過90%使用者不需額外驗證[^9]。[[美國]]多州對Discord提訴，指控公司誤導家長並未充分保護兒童，包含紐澤西州2025年的訴訟與德州2026年5月的訴訟，Discord否認指控，案件均未判決[^6]。巴西資料保護機關在2026年8月命令Discord暫停全國直播功能，理由為兒童安全措施不足，聯邦法院在12月3日裁定僅限完成年齡驗證的18歲以上使用者可直播或觀看[^10]。

## 現況

Discord在2026年9月29日宣布推出Ads Manager與行動裝置優先的Video Quests廣告格式，計畫2027年初開放自助投放[^7]。2026年12月8日上線年度回顧Checkpoint 2026，公司公布該年使用者共傳送5兆個詞與4,600億個表情符號[^11]。公司在2025年4月表示已連續五季錄得正值的調整後EBITDA，該指標為非一般公認會計原則的獲利數字[^7]。`,
  sources: [
    { title: 'Discord History: May 13, 2015 Launch & Founders', url: 'https://corpdigest.com/company/discord/company-history', publisher: 'corpdigest.com', accessDate: '2026-12-22' },
    { title: 'Discord: Founders, CEO, Software & History', url: 'https://www.softwarelore.com/companies/discord', publisher: 'SoftwareLore', accessDate: '2026-12-22' },
    { title: 'Discord Business Model', url: 'https://thinkinsights.net/print/pdf/node/29223', publisher: 'thinkinsights.net', accessDate: '2026-12-22' },
    { title: 'Discord Statistics 2026: Users, Usage and Monetization', url: 'https://moonetix.com/academy/monetization/discord-statistics', publisher: 'Moonetix', accessDate: '2026-12-22' },
    { title: 'Discord Explained', url: 'https://thecommonparent.com/downloads/discord-explained-2026.pdf', publisher: 'The Common Parent', accessDate: '2026-12-22' },
    { title: 'Discord Statistics 2027: Users, Servers & Original Growth Data', url: 'https://discordify.net/blog/discord-statistics/', publisher: 'discordify.net', accessDate: '2026-12-22' },
    { title: '2026 年 Discord 統計：使用者人數、人口分布、營收與伺服器', url: 'https://commentgrid.com/zh-TW/blog/discord-statistics', publisher: 'commentgrid.com', accessDate: '2026-12-22' },
    { title: 'Discord postpones age verification rollout amid criticism, promises transparency', url: 'https://www.windstream.net/news/read/article/the_associated_press-discord_postpones_age_verification_rollout_amid_cr-ap/vendor/The%20Associated%20Press', publisher: 'Associated Press', date: '2026-02-25', accessDate: '2026-12-22' },
    { title: 'How Discord estimates account holders ages', url: 'https://case-studies.ai/case-studies/risk-and-compliance/RC-080-ai-age-estimation-discord/', publisher: 'case-studies.ai', accessDate: '2026-12-22' },
    { title: 'After Three Months, Brazil Allows Discord Livestreaming Again, but With One Condition', url: 'https://www.strafe.com/news/read/after-three-months-brazil-allows-discord-livestreaming-again-but-with-one-condition/', publisher: 'strafe.com', accessDate: '2026-12-22' },
    { title: 'Discord Statistics 2026: Users, Revenue & Growth Data', url: 'https://affmaven.com/discord-statistics/', publisher: 'affmaven.com', accessDate: '2026-12-22' },
    { title: 'Discord: how a TeamSpeak alternative for gamers became the default community platform', url: 'https://realgrowthmatters.com/learn/case-studies/discord-community-platform-growth/', publisher: 'realgrowthmatters.com', accessDate: '2026-12-22' },
  ],
  relatedIds: [],
};
