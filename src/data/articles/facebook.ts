import { Article } from '../../types';

export const facebookArticle: Article = {
  id: 'facebook',
  title: 'Facebook',
  category: '科技/社群媒體',
  categories: ['科技/社群媒體', '科技/網際網路', '經濟/科技公司', '文化/網路文化'],
  date: '2026-12-17',
  icon: '👍',
  excerpt: 'Facebook是Meta Platforms營運的社群網路服務，2004年2月4日在哈佛大學上線，月活躍用戶約30億。',
  infobox: {
    title: 'Facebook',
    rows: [
      { label: '營運者', value: 'Meta Platforms' },
      { label: '上線日期', value: '2004年2月4日' },
      { label: '創辦人', value: '馬克·祖克柏等人' },
      { label: '總部', value: '美國加州門洛公園' },
      { label: '台灣廣告觸及', value: '1,730萬（2025年下半年）' },
    ],
  },
  markdown: `**Facebook**是[[meta-platforms|Meta Platforms]]營運的社群網路服務，2004年2月4日上線，使用者建立個人檔案後與朋友連結，發布貼文、照片和影片。

## 歷史

Facebook由哈佛大學學生馬克·祖克柏、愛德華多·薩維林、達斯汀·莫斯科維茨和克里斯·休斯在2004年創辦。[^1]網站最初名為TheFacebook.com，2004年2月上線，開放哈佛大學學生註冊，名稱來自學校印製的學生照片名冊。[^1][^2]2004年底，註冊使用者達到100萬人。[^2]

服務範圍在2005年擴大到[[united-states|美國]]其他大學、高中和海外大學學生，2006年9月開放13歲以上持有電子郵件地址的人註冊。[^1]2007年，[[microsoft|微軟]]以2.4億美元買下Facebook 1.6%股權，公司估值約150億美元。[^2]

2012年5月18日，Facebook在那斯達克上市，股票代號FB，公開發行價每股38美元，募資約160億美元。[^3][^4]上市首日收盤價38.23美元，交易過程出現那斯達克系統故障，訂單處理延遲。[^3][^4]

## 功能

Facebook的核心功能包含個人檔案、好友名單、動態消息、社團、粉絲專頁、活動和Marketplace市集。[^1]使用者發布文字、照片、影片和連結，動態消息以演算法排序追蹤帳號和推薦內容，短影音Reels在2022年推廣到全球。[^11]

Messenger原本是Facebook站內訊息功能，2011年推出獨立應用程式，2014年起部分地區使用者須安裝Messenger才能在手機傳訊。[^1]Facebook廣告系統讓商家依年齡、地區和興趣投放廣告，廣告收入占Meta總營收絕大部分。[^13]

## 用戶

Facebook月活躍用戶在2012年10月突破10億，2023年12月約30.7億。[^2]2025年第3季，Facebook日活躍用戶約21.7億，Meta應用程式家族每日使用者合計約35億。[^11]

[[taiwan|台灣]]廣告觸及人數在2025年下半年為1,730萬，相當於總人口74.9%，數字來自Meta廣告工具，屬於廣告可觸及人數，不是月活躍用戶。[^12]同一份統計把Facebook列為台灣觸及人數第二高的社群平台，僅次於[[youtube|YouTube]]。[^14]

## 併購

2012年4月9日，Facebook宣布以約10億美元現金和股票收購[[instagram|Instagram]]，當時Instagram約有3,000萬使用者和13名員工。[^5]2014年2月，Facebook以約190億美元收購WhatsApp，WhatsApp當時月活躍用戶超過4.5億。[^6]

2014年3月25日，Facebook宣布以約20億美元收購虛擬實境公司Oculus VR，取得Oculus Rift頭戴裝置團隊。[^6][^7]這筆交易成為Meta日後Reality Labs部門的起點。[^7]

## 爭議

2018年3月，英國政治顧問公司劍橋分析被揭露取得多達8,700萬名Facebook使用者的個人資料，資料經由第三方心理測驗應用程式收集，包含安裝者朋友的資料。[^8][^9]祖克柏在2018年4月出席美國國會聽證會，說明資料外流經過。[^9]

2019年7月24日，美國聯邦貿易委員會宣布Facebook支付50億美元罰款和解隱私調查，金額創下該委員會隱私案件紀錄。[^8][^9]和解條件包含設立董事會隱私委員會、20年隱私計畫監督和執行長個人合規證明。[^8]

2021年10月28日，Facebook公司更名為Meta Platforms，Facebook服務名稱維持不變。[^10]2025年1月，Meta宣布結束美國第三方事實查核計畫，改採社群筆記制度，祖克柏把決定說明為回到言論自由的根源。[^2]`,
  sources: [
    { title: 'Facebook | Overview, History, Controversies, & Facts', url: 'https://www.britannica.com/money/Facebook', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-17' },
    { title: 'Facebook: At a Glance', url: 'https://www.britannica.com/money/Facebook-At-a-Glance-2235989', publisher: 'Encyclopaedia Britannica', date: '2023-11-07', accessDate: '2026-12-17' },
    { title: 'Facebook Debuts Today on NASDAQ', url: 'https://www.nasdaq.com/articles/facebook-debuts-today-on-nasdaq-analyst-blog-2012-05-18', publisher: 'Nasdaq', date: '2012-05-18', accessDate: '2026-12-17' },
    { title: 'Facebook (Meta) IPO Details: When and What Happened', url: 'https://www.investopedia.com/ask/answers/111015/when-did-facebook-go-public.asp', publisher: 'Investopedia', accessDate: '2026-12-17' },
    { title: 'Instagram goes from $0 to $1 bn in two years', url: 'https://www.business-standard.com/amp/article/technology/instagram-goes-from-0-to-1-bn-in-two-years-112041100026_1.html', publisher: 'Business Standard', date: '2012-04-11', accessDate: '2026-12-17' },
    { title: 'Facebook Joins [[google|Google]] In The Hunt For The Future', url: 'https://techcrunch.com/2014/03/27/facebook-joins-google-in-the-hunt-for-the-future/', publisher: 'TechCrunch', date: '2014-03-27', accessDate: '2026-12-17' },
    { title: 'Facebook buys Oculus VR for $2 billion', url: 'https://www.techradar.com/news/portable-devices/other-devices/facebook-buys-oculus-vr-for-2-billion-1237102', publisher: 'TechRadar', date: '2014-03-25', accessDate: '2026-12-17' },
    { title: "FTC's $5 Billion Penalty Against Facebook", url: 'https://www.cliffordchance.com/content/dam/cliffordchance/briefings/2019/08/ftcs-5-billion-penalty-against-facebook-momentum-builds-for-increased-us-regulatory-focus-on-data-privacy.pdf', publisher: 'Clifford Chance', date: '2019-08', accessDate: '2026-12-17' },
    { title: 'Facebook to pay $5bn fine, but will privacy prevail?', url: 'https://www.aljazeera.com/economy/2019/7/24/facebook-to-pay-5bn-fine-but-will-privacy-prevail', publisher: 'Al Jazeera', date: '2019-07-24', accessDate: '2026-12-17' },
    { title: 'The Facebook Company Is Now Meta', url: 'https://about.fb.com/news/2021/10/facebook-company-is-now-meta/', publisher: 'Meta Newsroom', date: '2021-10-28', accessDate: '2026-12-17' },
    { title: 'Meta Q3 2025 Prepared Remarks', url: 'https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Prepared-Remarks.pdf', publisher: 'Meta Platforms', date: '2025-10-29', accessDate: '2026-12-17' },
    { title: 'Digital 2026: Taiwan', url: 'https://datareportal.com/reports/digital-2026-taiwan', publisher: 'DataReportal', accessDate: '2026-12-17' },
    { title: 'Meta Reports Fourth Quarter and Full Year 2025 Results', url: 'https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/default.aspx', publisher: 'Meta Platforms', date: '2026-01-28', accessDate: '2026-12-17' },
    { title: 'Taiwan keeps Xiaohongshu blocked over fraud fears', url: 'https://www.straitstimes.com/asia/east-asia/taiwan-says-chinese-app-xiaohongshu-to-remain-blocked-over-fraud', publisher: 'The Straits Times', accessDate: '2026-12-17' },
  ],
  relatedIds: ['meta-platforms', 'instagram', 'threads'],
};
