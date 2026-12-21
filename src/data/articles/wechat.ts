import { Article } from '../../types';

export const wechatArticle: Article = {
  id: 'wechat',
  title: '微信',
  category: '科技/網路平台',
  categories: ['科技/網路平台', '經濟/中國企業', '社會/通訊軟體', '商業/行動支付', '媒體/社交平台'],
  date: '2026-12-22',
  icon: '💬',
  excerpt: '微信是騰訊開發的即時通訊平台，2026年第三季微信、WeChat合併月活躍帳戶14.49億個。',
  infobox: {
    title: '微信',
    subtitle: 'WeChat',
    rows: [
      { label: '開發商', value: '騰訊' },
      { label: '產品負責人', value: '張小龍' },
      { label: '推出日期', value: '2011年1月21日' },
      { label: '國際版名稱', value: 'WeChat' },
      { label: '月活躍帳戶', value: '14.49億個（2026年第三季合併）' },
      { label: '主要功能', value: '通訊、朋友圈、支付、小程序、視頻號' },
      { label: '總部', value: '深圳' },
    ],
  },
  markdown: `**微信**是騰訊開發的即時通訊平台，國際版名稱為WeChat，2011年1月21日推出。微信從訊息工具擴張為整合社交、支付、公眾號、小程序、視頻號的綜合平台，2026年第三季微信、WeChat合併月活躍帳戶14.49億個，同比增長2%。

## 歷史

騰訊在2010年10月籌劃微信，由廣州研發中心產品團隊打造，團隊負責人張小龍此前開發Foxmail、QQ郵箱，騰訊總裁馬化騰在產品策劃郵件中確定名稱為微信[^14][^16]。國際管理發展學院案例記載，張小龍在2010年10月寫信給馬化騰，主張行動通訊是存亡問題，馬化騰回覆「馬上就做」，廣州團隊用70天完成第一版，2011年1月21日上線[^14]。

微信早期透過QQ帳號體系導入關係鏈，2011年5月加入語音訊息，使用者快速增長，2011年底使用者超過5,000萬人，2012年3月突破1億人[^15][^16]。朋友圈、公眾號在2012年推出，微信支付在2013年8月推出，平台從通訊工具轉向社交、內容、交易入口[^15]。

2014年春節微信推出虛擬紅包，使用者收發紅包需要綁定銀行卡，800多萬名使用者在假期期間收發4,000多萬個紅包，帶動微信支付綁卡量大增[^16]。Y Combinator案例記載，紅包功能源自騰訊內部春節派發紅包的傳統，第一版由20人團隊用3週開發，2014年除夕至次日下午超過500萬名使用者使用[^15]。

小程序在2017年1月推出，使用者掃描二維碼即可開啟無需安裝的輕量應用，涵蓋打車、點餐、外賣、遊戲、工具等服務[^12]。視頻號在2020年推出，是微信內的短影音、直播平台，2026年第三季視頻號使用時長增長超過20%[^2]。

## 功能

微信基礎功能包括文字、語音、圖片訊息，群聊，語音、視訊通話，朋友圈動態分享。騰訊在品牌保護報告中把微信定義為社交通訊服務，超過10億名使用者透過微信與朋友連接、分享動態，公開功能包括視頻號、小程序、公眾號[^13]。

公眾號供創作者、企業向訂閱者發布內容，小程序連接使用者、商家、服務提供者，視頻號供公開分享影音、直播，微信支付處理轉帳、掃碼付款[^12][^13]。騰訊引述研究報告指出，微信生態在一年內創造4,618萬個就業、收入機會，公眾號、小程序、視頻號、微信支付、企業微信均有貢獻[^12]。

企業微信是騰訊的企業通訊產品，與微信互通，企業可透過企業微信連接微信使用者，提供客服、行銷服務，2022年企業微信活躍使用者1.8億人，註冊企業、組織超過1,000萬家[^11]。

## 生態

微信生態與[[douyin|抖音]]、[[kuaishou|快手]]、[[bilibili|嗶哩嗶哩]]的差異在關係鏈：微信以熟人社交為核心，內容傳播依賴朋友圈、群組轉發，視頻號推薦流量是近年新增的公開分發管道[^5]。商家在視頻號直播、公眾號文章、小程序商店、微信群之間流轉同一批顧客，支付在微信支付完成閉環[^5][^7]。

東南亞商家透過微信小程序觸及中國消費者，微信小店不收佣金、訂閱費，商家把商品、客服、付款放在同一應用內完成[^12]。騰訊指出，微信是商家公眾號、小程序、群聊的統一入口，私域流量經營是品牌使用微信生態的主要方式[^12]。

公民實驗室研究顯示，微信私聊圖片受到即時自動審查，系統以雜湊索引比對已封鎖圖片，未命中圖片再經文字辨識、視覺相似度檢查，群聊、朋友圈審查嚴於一對一聊天[^10]。研究指出，使用者不會收到過濾通知，非中國註冊帳號傳送的內容也可能被用於擴充審查資料庫[^10]。

微信使用者在[[zhihu|知乎]]、[[xiaohongshu|小紅書]]討論朋友圈可見範圍、群組管理、視頻號推薦等產品變化，平台調整常引發使用者對社交壓力、隱私邊界的討論[^8]。

## 營運

騰訊2026年第三季總收入2,073.36億元人民幣，同比增長8%，獲利636.12億元，增長0.8%，微信、WeChat合併月活躍帳戶14.49億個，QQ行動端月活躍帳戶5.33億個[^1]。工商時報報導，騰訊第三季自由現金流為負691億元，主因是高額算力採購預付款，人工智慧研發開支拖累短期盈利[^1]。

騰訊2026年第二季總收入2,048億元人民幣，同比增長11%，微信、WeChat合併月活躍帳戶14.39億個，同比增長2%[^3]。2026年第一季合併月活躍帳戶14.32億個，騰訊2025年全年收入7,517.66億元人民幣[^4]。

微信人工智慧助手「小微」在2026年第三季日活躍用戶達3,000萬人，處於灰度測試擴大階段，騰訊管理層在電話會表示微信月活躍用戶同比、環比均增長，視頻號時長增長超過20%，行銷服務收入同比增長19%[^2]。

視頻號電商交易總額在2025年約4,330億元人民幣，增長74.6%，數字來自中國產業媒體彙編，騰訊未公布視頻號交易總額，2026年第三方分析師估計直播電商可接近1.2兆元[^5]。36氪報導，騰訊未披露微信小店交易規模，外部說法不一，業界普遍認為微信小店規模在千億級別，低於主要電商平台的萬億級別[^7]。

小程序整體月活躍在2026年10月為10.16億人，同比增長0.5%，微信小程序月活躍9.68億人，騰訊官方口徑小程序促成交易總額超過8兆元人民幣[^6]。同一報告指出，小程序大盤增速接近零，成長來自短劇、人工智慧工具、生活服務等深度使用場景[^6]。

## 審查

多倫多大學公民實驗室在2020年研究發現，非中國註冊帳號之間傳送的文件、圖片也會受到內容監測，政治敏感檔案被用於訓練、擴充微信在中國的政治審查系統，騰訊隱私文件未清楚說明這項機制[^8]。公民實驗室此前研究顯示，中國大陸手機號註冊帳號受到審查，審查不通知使用者，關鍵詞清單隨時事動態更新[^8]。

公民實驗室在2026年12月公布研究，以色列間諜軟體公司Candiru利用微信安卓版漏洞建立零點擊監控能力，透過好友請求觸發，騰訊在2026年10月實施伺服器端防護，發布修復版本，騰訊聲明影響有限、已全面修復[^9]。研究未證實有多少裝置遭入侵、資料遭竊，目標電話號碼涉及以色列、芬蘭、[[china|中國]]、葉門[^9]。

## 台灣

[[taiwan|台灣]]國家安全局在2025年7月公布抽檢結果，微信在15項資安檢測指標中有10項違規，小紅書15項全數違規，微博、[[douyin|抖音]]13項違規，國安局建議民眾避免下載有疑慮的中國製應用程式[^17]。國安局指出，抽檢的5款應用程式均將封包資料回傳中國境內伺服器，中國《網路安全法》、《國家情報法》可要求企業把使用者資料提供給國安、公安、情報部門[^17]。

微信在台灣主要用於與中國大陸親友、業務往來對象聯繫，台灣本地通訊市場以LINE為主。陸委會在2026年1月發布宣導，點名[[xiaohongshu|小紅書]]、微博、抖音、微信、百度雲盤5款應用程式資安風險高，呼籲民眾檢視隱私政策、權限要求[^17]。`,
  sources: [
    { title: 'AI燒錢 騰訊Q3現金流轉負', url: 'https://www.ctee.com.tw/news/20261119700177-439901', publisher: '工商時報', date: '2026-11-19', accessDate: '2026-12-22' },
    { title: '騰訊控股2026年第三季度業績電話會議', url: 'https://q.futunn.com/feed/117637310185476', publisher: '牛牛圈', accessDate: '2026-12-22' },
    { title: '騰訊公布二零二六年第二季財報', url: 'https://sunrisemedium.com/pressrelease/6621', publisher: 'Sunrise 旭時報', accessDate: '2026-12-22' },
    { title: 'Tencent Statistics 2026: Revenue, Users, Games and AI Spending', url: 'https://axis-intelligence.com/tencent-statistics/', publisher: 'Axis Intelligence', accessDate: '2026-12-22' },
    { title: 'WeChat Channels E-commerce 2026: Toward Billion in GMV', url: 'https://marketingtochina.com/wechat-channels-ecommerce-2026/', publisher: 'Marketing China', accessDate: '2026-12-22' },
    { title: '小程序行业动态调研报告-2026-11', url: 'https://www.hanmei365.cn/blog/miniprogram-industry-report-2026-11', publisher: '寒梅科技', accessDate: '2026-12-22' },
    { title: '慢生物微信小店开始提速', url: 'https://www.36kr.com/p/3293705490680073', publisher: '36氪', accessDate: '2026-12-22' },
    { title: 'We Chat, They Watch: How International Users Unwittingly Build up WeChat’s Chinese Censorship Apparatus', url: 'http://www.retrosearch.org/browse?url=https://citizenlab.ca/2020/05/we-chat-they-watch/', publisher: 'Citizen Lab', date: '2020-05', accessDate: '2026-12-22' },
    { title: 'Citizen Lab Links Candiru to WeChat Android Exploit', url: 'https://insight.tmcnet.com/insight/citizen-lab-links-candiru-to-wechat-android-exploit-1350ce', publisher: 'TMC Insight', accessDate: '2026-12-22' },
    { title: 'Report: WeChat censors images in private chats in real-time', url: 'https://www.aiaaic.org/aiaaic-repository/ai-algorithmic-and-automation-incidents/report-wechat-censors-images-in-private-chats-in-real-time', publisher: 'AIAAIC', accessDate: '2026-12-22' },
    { title: 'Tencent’s WeCom Sees User Growth Amid Capabilities Integration with Other Tencent Platforms', url: 'https://www.tencent.com/zh-cn/articles/2201273.html', publisher: '騰訊', accessDate: '2026-12-22' },
    { title: 'How Weixin Creates New Jobs and Extra Income Opportunities', url: 'https://www.tencent.com/zh-cn/articles/2201439.html', publisher: '騰訊', accessDate: '2026-12-22' },
    { title: 'Weixin Brand Protection Report 2025 Updates & Analysis', url: 'https://static.www.tencent.com/attachments/reports/Tencent-BPP-Report-2025.pdf', publisher: '騰訊', accessDate: '2026-12-22' },
    { title: 'The Panic That Built WeChat’s $700 Billion Super-App', url: 'https://www.imd.org/future-readiness-indicator/home/the-panic-that-built-wechat', publisher: 'IMD', accessDate: '2026-12-22' },
    { title: 'How WeChat grew to be the #1 app in the world', url: 'https://www.ycombinator.com/library/3t-how-wechat-grew-to-be-the-1-app-in-the-world', publisher: 'Y Combinator', accessDate: '2026-12-22' },
    { title: 'How WeChat became China’s everyday app', url: 'https://u.osu.edu/mclc/2018/08/20/how-wechat-became-chinas-everyday-app/', publisher: 'Ohio State University MCLC Resource Center', date: '2018-08-20', accessDate: '2026-12-22' },
    { title: '小紅書抖音等中製APP資安風險高 國安局：臉部資訊可能遭建檔', url: 'https://www.cna.com.tw/news/aipl/202507020051.aspx', publisher: '中央社', date: '2025-07-02', accessDate: '2026-12-22' },
  ],
  relatedIds: [],
};
