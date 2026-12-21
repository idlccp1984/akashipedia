import { Article } from '../../types';

export const douyinArticle: Article = {
  id: 'douyin',
  title: '抖音',
  category: '科技/社群平台',
  categories: ['科技/社群平台', '經濟/電子商務', '文化/網路文化', '政治/兩岸關係', '科技/人工智慧'],
  date: '2026-12-22',
  icon: '🎬',
  excerpt: '抖音是字節跳動2016年推出的短影音平台，主要面向中國大陸市場，日活躍用戶逾6億，與海外版TikTok為不同產品，台灣公部門設備自2019年起限制使用。',
  infobox: {
    title: '抖音',
    subtitle: 'Douyin',
    rows: [
      { label: '上線', value: '2016年9月' },
      { label: '開發商', value: '字節跳動' },
      { label: '總部', value: '中國北京市' },
      { label: '海外版', value: 'TikTok（不同產品）' },
      { label: '日活躍用戶', value: '逾6億' },
      { label: '口號', value: '記錄美好生活' },
      { label: '電商交易額', value: '2025年逾4.35兆元人民幣' },
      { label: '台灣狀態', value: '公部門限制使用，民間未禁' },
    ],
  },
  markdown: `**抖音**是中國字節跳動公司2016年9月推出的短影音平台，主要面向中國大陸市場，用戶以全屏上下滑動的方式觀看演算法推薦的影片。抖音日活躍用戶逾6億，業務涵蓋直播、電商與本地生活服務，海外版TikTok與抖音是不同產品，帳號與內容互不相通。

## 沿革

[[china|中國]]的抖音最初以A.me為名在2016年9月26日上線，同年12月22日更名為抖音，定位為年輕人的音樂短影音社區[^1]。字節跳動同時推出火山小視頻與西瓜視頻切入短影音市場，抖音瞄準一二線城市年輕人，捨棄雙列瀑布流，採用全屏單列上下滑的介面，把用戶的滑走、停留與完播轉化為演算法的回饋訊號[^2]。早期營運團隊深入藝術院校挖掘創作者，設計話題挑戰與內建特效濾鏡，2018年6月國內日活躍用戶突破1.5億，超過競爭對手快手[^2]。

2018年3月，抖音口號[^18]由專注新生代的音樂短影音社群改為記錄美好生活，內容從對嘴唱跳擴展到美食、旅遊、親子與實用教學，用戶年齡層隨之擴大[^3]。影片長度從15秒逐步放寬至1分鐘、3分鐘與10分鐘，平台加入直播功能，為電商業務打下基礎[^3]。2020年8月，含火山版在內的日活躍用戶突破6億，近年日活躍用戶維持在6億以上[^2][^17]。2026年7月，QuestMobile數據顯示抖音占中國移動互聯網總使用時長19.4%，首次超過微信的18.8%，字節跳動旗下應用程式合計占40.9%[^4]。

## 產品

推薦演算法是抖音的核心。用戶開啟應用程式直接進入推薦頁，不需要先追蹤帳號，系統依觀看行為調整推送內容，創作者的流量分配高度依賴演算法而非粉絲關係[^2]。商業模式包括廣告、直播打賞、興趣電商與本地生活團購。興趣電商的邏輯是貨找人，演算法在用戶觀看娛樂影片時推送商品直播與短片，與傳統電商的人找貨模式相反[^3]。2025年抖音電商商品交易總額突破4.35兆元人民幣，規模接近阿里巴巴國內電商的一半[^5]。媒體測算2025年抖音國內業務總營收約9,012億元人民幣，其中廣告收入約4,200億元，占46.6%[^6]。

字節跳動2024年全年營收約1.13兆元人民幣，淨利潤2,409億元，2026年2月股權交易估值達5,500億美元[^5]。字節跳動為非上市公司，營收與利潤數字來自媒體測算，未經公開審計[^6]。集團產品還包括今日頭條、紅果短劇、番茄小說、豆包與飛書，海外市場有TikTok、CapCut與Lark[^7]。

## 海外版

[[tiktok|TikTok]]是字節跳動2017年推出的海外市場產品，2018年收購Musical.ly並將其帳號與內容併入TikTok[^1]。TikTok官方在2023年12月13日聲明，抖音與TikTok是不同產品，各有獨立的平台程式碼與管理團隊，在不同地區由不同公司主體經營，抖音只能在中國大陸應用程式商店下載，TikTok只能在中國大陸以外地區下載與營運[^8]。加拿大隱私專員辦公室的國會問答紀錄指出，兩款應用程式同屬字節跳動，使用相同基礎程式碼，抖音的演算法是TikTok創建與成功的基礎，TikTok從未在中國大陸營運[^9]。TikTok發言人Jamie Favazza在2023年表示，TikTok與抖音是不同市場的不同應用程式，內容政策與原始碼各自獨立，敏感詞平台與詞表由不同團隊管理；Forbes引述多名現任與前任員工的說法，認為兩家公司的分離多屬表面，文件顯示內部在資訊、用戶數據與敏感詞系統上缺乏功能分離[^10]。

## 台灣爭議

抖音在[[taiwan|台灣]]的管制分為三層。公部門層面，[[moda|數位發展部]]在2022年12月27日澄清，抖音與TikTok國際版屬於危害國家資通安全產品，2019年行政院公布各機關對危害國家資通安全產品限制使用原則後，已限制公部門資通設備及所屬場域使用，公務人員私人行動載具與一般民眾不在限制範圍內[^11]。2025年9月修正公布、同年12月1日施行的資通安全管理法第11條明定，公務機關不得下載、安裝或使用危害國家資通安全產品，禁令升格為法律層級[^12]。

民間層面，一般民眾自用不在禁止範圍。國家安全局2025年7月公布的中製應用程式檢測結果顯示，抖音在15個檢測項目中有13項違規[^8]。數位發展部在2025年12月3日召開記者會，說明抖音、[[xiaohongshu|小紅書]]、微博、微信與百度雲盤5款應用程式的資安風險，包括蒐集敏感性資訊、讀取儲存空間、逾越使用權限、掌握生物特徵、擷取系統資訊、數據回傳與分享六大風險行為，提醒民眾應避免安裝或使用[^13]。數位發展部同時指出，中國網絡安全法與國家情報法規定企業須將用戶資料提供給國安、公安與情報工作部門，國人隱私處於高風險[^13]。

經營層面，抖音未在台灣落地。陸委會在2022年表示，抖音並未在台設立分公司或辦事處，依臺灣地區與大陸地區人民關係條例第40條之1，不得在台經營相關業務，台灣區應用程式商店上架的是國際版TikTok，中國大陸版抖音未在台灣區上架，兩者帳號、商品與付款各自獨立[^8]。TikTok Shop的開放市場名單沒有台灣，台灣創作者的導購靠個人檔案連結與折扣碼等其他通路[^14]。

時任數位發展部部長唐鳳在2022年媒體茶敘表示，公部門不用這類產品的理由是使用行為會回傳數據，且下次更新的主導權不在使用者手上，民眾理解後可自行判斷是否使用，立法限制需要社會共識[^15]。台灣社會對抖音的討論還包括認知作戰與青少年使用時間，[[dcard|Dcard]]等社群常出現家長反映子女沉迷短影音的貼文，相關辯論與[[filter-bubble|過濾氣泡]]、[[cross-strait-relations|兩岸關係]]的議題交織。

## 內容治理

中國監管機關對抖音內容持續出手。2026年12月，國家廣播電視總局召開微短劇專項治理推進會，要求抖音、紅果短劇等平台大幅降低霸總、重生、逆襲、甜寵、穿越等同質化內容占比，推薦演算法不得優先推送，2026年以來全網累計下線有害低俗微短劇19.5萬部[^16]。字節時間一詞在2026年引發論戰，媒體人秦朔提出中國互聯網進入字節時間的說法，抖音集團副總裁李亮發文反駁，認為該判斷極不嚴謹，短劇與短影片屬於競爭充分、格局變化快的行業，沒有公司能穩居市場[^4]。編劇汪海林批評AI短劇半年生產二十多萬部卻基本不賺錢，影視行業內捲嚴重；影評人譚飛認為平台賺錢、其他參與者多半虧損，流量邏輯使內容生產者承擔全部風險[^4]。

抖音的音樂內容牽涉授權問題，平台在各國與音樂著作權集體管理團體談判使用報酬，台灣的對應組織是[[must|MÜST]]中華音樂著作權協會。短影音的推薦機制與[[threads|Threads]]、[[roblox|Roblox]]等平台的演算法治理形成對照，各國監管重點分別落在資安、兒童保護與內容審核[^13]。`,
  sources: [
    { title: '抖音早期產品設計與增長數據分析', url: 'https://lostabaddon.substack.com/p/732', publisher: 'LostAbaddon', accessDate: '2026-12-22' },
    { title: '为什么是抖音和小红书：中国移动互联网的产品机制与分发革命', url: 'https://lostabaddon.substack.com/p/732', publisher: 'LostAbaddon', accessDate: '2026-12-22' },
    { title: '揭祕抖音在幹嘛？從魔性演算法到日賺鬥金的商業版圖解析', url: 'https://uptogo.com.tw/%e5%95%86%e6%a5%ad/%e5%95%86%e6%a5%ad%e6%a8%a1%e5%bc%8f/%e6%8a%96%e9%9f%b3%e5%9c%a8%e5%b9%b9%e5%98%9b%ef%bc%9f/', publisher: 'UpToGo', date: '2026-02-15', accessDate: '2026-12-22' },
    { title: '「抖音」的搜尋結果彙整', url: 'https://www.ctee.com.tw/search/%E6%8A%96%E9%9F%B3', publisher: '工商時報', accessDate: '2026-12-22' },
    { title: 'TikTok母公司字節跳動估值飆升至5500億美元 創中國網路企業新高', url: 'https://news.cnyes.com/news/id/6354100', publisher: '鉅亨網', accessDate: '2026-12-22' },
    { title: '恐怖的閉環思維：從「字節時間」之爭説起', url: 'https://daily.hstong.com/news/hk/detail/26110911112800297', publisher: '華盛通', accessDate: '2026-12-22' },
    { title: '陸全網進入「字節時代」？從抖音到豆包 生態版圖獨缺1塊', url: 'https://www.ctee.com.tw/search/%E6%8A%96%E9%9F%B3', publisher: '工商時報', accessDate: '2026-12-22' },
    { title: '抖音商城台灣怎麼買？中國版App下單＋集運寄台灣教學2026', url: 'https://0523.tw/douyin-to-taiwan', publisher: '好運器', accessDate: '2026-12-22' },
    { title: 'ETHI Appearance on Social Media and Foreign Entities: Additional questions and answers', url: 'https://WWW.PRIV.GC.CA/en/privacy-and-transparency-at-the-opc/proactive-disclosure/opc-parl-bp/ethi_20231025/q-a_20231025/', publisher: 'Office of the Privacy Commissioner of Canada', date: '2023-10-25', accessDate: '2026-12-22' },
    { title: "TikTok Parent ByteDance's 'Sensitive Words' Tool Monitors Discussion Of China, Trump, Uyghurs", url: 'https://forbeseuropes.uk/sites/alexandralevine/2023/05/01/tiktok-bytedance-suppression-tool-trump-china-uyghurs/?sh=44b95127434c', publisher: 'Forbes', date: '2023-05-01', accessDate: '2026-12-22' },
    { title: '數位部禁止一般民眾用抖音？常見問題澄清', url: 'https://moda.gov.tw/press/clarification/3473', publisher: '數位發展部', accessDate: '2026-12-22' },
    { title: 'Five Chinese apps barred from government use (Taiwan, 2025)', url: 'https://www.cybersecuritydatabase.org/en/documents/tw-high-risk-apps-government-ban-2025/', publisher: 'Cybersecurity Database', accessDate: '2026-12-22' },
    { title: '提醒民眾對於資安高風險App須慎選使用', url: 'https://moda.gov.tw/ACS/press/news/press/18104', publisher: '數位發展部資通安全署', date: '2025-12-03', accessDate: '2026-12-22' },
    { title: 'TikTok業配怎麼合作？揭露設定、禁止品類與授權', url: 'https://star-gaz.com/blog/tiktok-branded-content-guide', publisher: '觀星象創意娛樂', date: '2026-12-03', accessDate: '2026-12-22' },
    { title: '數位部媒體茶敘逐字稿', url: 'https://moda.gov.tw/press/background-information/3439', publisher: '數位發展部', accessDate: '2026-12-22' },
    { title: '霸總慘遭整頓！大陸加強微短劇治理 抖音、紅果短劇等平台被找去開會', url: 'https://www.ctee.com.tw/search/%E6%8A%96%E9%9F%B3', publisher: '工商時報', date: '2026-12-02', accessDate: '2026-12-22' },
    { title: '字節跳動真能一己抗天下嗎？把恆生科技指數拆開看', url: 'https://hao.cnyes.com/post/232819', publisher: '鉅亨號', accessDate: '2026-12-22' },
    { title: '抖音靠模仿起家，卻超越模仿對象的4個因素', url: 'https://www.businessweekly.com.tw/business/blog/3007310', publisher: '商業周刊', accessDate: '2026-12-22' },
  ],
  relatedIds: [],
};
