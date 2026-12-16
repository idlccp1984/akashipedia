import { Article } from '../../types';

export const threadsArticle: Article = {
  id: 'threads',
  title: 'Threads',
  category: '科技/社群媒體',
  categories: ['科技/社群媒體', '科技/網際網路', '文化/網路文化', '政治/政治傳播'],
  date: '2026-12-17',
  icon: '🧵',
  excerpt: 'Threads是Meta Platforms營運的文字型社群媒體服務，2023年7月5日上線，使用者以Instagram帳號登入，2026年6月月活躍用戶達5億。',
  infobox: {
    title: 'Threads',
    rows: [
      { label: '營運者', value: 'Meta Platforms' },
      { label: '上線日期', value: '2023年7月5日' },
      { label: '帳號', value: 'Instagram帳號登入' },
      { label: '貼文字數', value: '500字' },
      { label: '月活躍用戶', value: '5億（2026年6月）' },
      { label: '台灣暱稱', value: '脆' },
    ],
  },
  markdown: `**Threads**是Meta Platforms營運的文字型社群媒體服務，2023年7月5日上線，使用者以Instagram帳號登入發表短文，台灣使用者常以諧音稱它為「脆」。

## 歷史

Threads由[[instagram|Instagram]]團隊開發，定位為分享文字動態和參與公開對話的應用程式。[^1]2023年7月5日北美東部時間晚間7時，Threads在100多個國家和地區上線，提供iOS和Android版本。[^1][^2]上線初期未開放歐洲聯盟地區，[[meta-platforms|Meta]]當時以法規尚未明確說明延後原因。[^2]

註冊人數在上線後快速增加。Meta執行長馬克·祖克柏公布，上線7小時註冊人數達1,000萬。[^3]2023年7月10日，祖克柏宣布註冊人數在5天內突破1億。[^4]Instagram負責人亞當·莫塞里同日確認這項數字。[^5]

活躍程度在2023年7月下旬明顯下滑。市場情報公司Sensor Tower估計，日活躍用戶由上線後高峰約4,400萬降至7月31日約800萬，跌幅82%。[^6]同一份估計顯示，使用者每日平均停留時間由7月初19分鐘降至8月1日2.9分鐘。[^6]

2023年12月14日，Threads在歐洲聯盟上線，距離首波上線約5個月。[^7]歐盟使用者可以建立連結Instagram帳號的Threads個人檔案，也可以不建立檔案瀏覽、分享和檢舉內容，發文和互動仍須登入Instagram。[^7]

## 功能

Threads貼文上限500字，可以附連結、照片和長度5分鐘以內的影片。[^1]使用者以Instagram帳號登入，帳號名稱和追蹤關係可以沿用Instagram既有設定。[^2]貼文可以回覆、轉發和按讚，動態牆混合追蹤帳號的貼文和演算法推薦內容。[^8]

Threads支援開放社群網路協定ActivityPub。2024年3月21日，Meta開放部分國家的18歲以上公開檔案使用者選擇把貼文分享到聯邦宇宙，其他ActivityPub伺服器的使用者可以追蹤這些檔案，並對貼文按讚、回覆和轉發。[^9]分享功能預設關閉，使用者須主動開啟。[^9]

2026年6月，Meta把社群功能結束測試階段，推出社群中心和社群圖示。[^10]同次更新推出Your Algo功能，讓使用者私下設定希望在動態牆看到更多或更少的對話主題，先在[[united-states|美國]]、加拿大、英國、澳洲和紐西蘭推出。[^10]

## 用戶

2025年8月12日，莫塞里宣布Threads月活躍用戶超過4億，高於2025年4月下旬祖克柏公布的3.5億以上。[^11]2026年6月16日，Meta宣布Threads月活躍用戶達5億，距離上線將滿3年。[^10][^12]

[[taiwan|台灣]]使用者人數沒有Meta公布的官方數字。第三方估算的台灣每月活躍使用者約350萬人，2024年5月每週活躍使用者估算約188萬人。[^13]網路上流傳的台灣9,486萬名使用者說法，把全球人數和台灣流量占比相乘得出，台灣事實查核中心查證後認定計算方式錯誤。[^13]

## 台灣

Threads在台灣的第二次成長出現在2024年總統大選期間。2023年11月起，[[democratic-progressive-party|民主進步黨]]支持者開始聚集到Threads討論政治，選後多數人留在平台，其他政治人物陸續重新啟用帳號發文。[^14]2024年1月到3月，Threads幾乎每天都是台灣App Store和[[google|Google]] Play社群類下載榜第一名。[^14]

莫塞里2024年3月表示，Threads在多個國家表現良好，在台灣的表現特別突出。[^14]政治大學政治科學論叢2025年刊出的研究記錄，民進黨政治人物在2024年大選後集體進駐Threads，發文風格轉向幽默和自嘲，試圖拉近和年輕選民的距離。[^15]

## 商業化

Threads上線初期沒有廣告。2025年1月，Meta在美國和[[japan|日本]]開始測試廣告，2025年4月開放全球廣告主投放。[^16]2026年1月21日，Meta宣布廣告擴展到全球所有使用者，隔週起逐步實施，全面上線需要數個月，初期廣告投放量維持低水準。[^16]廣告格式包含圖片、影片和輪播廣告，廣告主透過Meta的Advantage+或手動廣告活動加入Threads版位。[^16]
`,
  sources: [
    { title: 'Introducing Threads: A New Way to Share with Text', url: 'https://www.webwire.com/ViewPressRel.asp?aId=307640', publisher: 'Meta', date: '2023-07-06', accessDate: '2026-12-17' },
    { title: "Threads, Meta's Twitter competitor, is now live", url: 'https://techcrunch.com/2023/07/05/threads-metas-twitter-competitor-is-now-live/', publisher: 'TechCrunch', date: '2023-07-05', accessDate: '2026-12-17' },
    { title: '10 million sign up for Meta\'s Twitter rival app, Threads', url: 'https://www.knkx.org/2023-07-05/10-million-sign-up-for-metas-twitter-rival-app-threads', publisher: 'KNKX', date: '2023-07-06', accessDate: '2026-12-17' },
    { title: "Meta's Twitter Rival Threads Surges to 100 Million Users Faster than [[chatgpt|ChatGPT]]", url: 'https://japannews.yomiuri.co.jp/news-services/reuters/20230711-121922/', publisher: '路透社', date: '2023-07-11', accessDate: '2026-12-17' },
    { title: "Instagram's Threads app reaches 100 million users within just five days", url: 'https://techcrunch.com/2023/07/10/instagrams-threads-app-reaches-100-million-users-in-just-five-days/', publisher: 'TechCrunch', date: '2023-07-10', accessDate: '2026-12-17' },
    { title: 'Threads Has Lost More Than 80% of Its Daily Active Users', url: 'https://gizmodo.com/threads-has-lost-more-than-80-of-daily-active-users-1850707329', publisher: 'Gizmodo', date: '2023-08-04', accessDate: '2026-12-17' },
    { title: 'Meta rolls out Twitter rival Threads in the EU', url: 'https://techxplore.com/news/2023-12-meta-twitter-rival-threads-eu.html', publisher: '法新社', date: '2023-12-14', accessDate: '2026-12-17' },
    { title: 'Meta launches Twitter rival Threads in 100 countries', url: 'https://yourstory.com/2023/07/meta-launches-twitter-rival-threads-100-countries', publisher: 'YourStory', date: '2023-07-06', accessDate: '2026-12-17' },
    { title: 'Threads has entered the fediverse', url: 'https://engineering.fb.com/2024/03/21/networking-traffic/threads-has-entered-the-fediverse/', publisher: 'Meta工程部落格', date: '2024-03-21', accessDate: '2026-12-17' },
    { title: 'New Features to Celebrate 500 Million Monthly Users on Threads', url: 'https://about.fb.com/news/2026/06/meta-launching-new-features-500-million-monthly-threads-users/amp/', publisher: 'Meta', date: '2026-06-16', accessDate: '2026-12-17' },
    { title: 'Threads hits 400 million monthly users', url: 'https://d11.thedailystar.net/tech-startup/news/threads-hits-400-million-monthly-users-3961741', publisher: 'The Daily Star', date: '2025-08-13', accessDate: '2026-12-17' },
    { title: "Meta's Threads reaches 500 million monthly users, rolls out new features", url: 'https://www.reuters.com/business/media-telecom/metas-threads-reaches-500-million-monthly-users-rolls-out-new-features-2026-06-16/', publisher: '路透社', date: '2026-06-16', accessDate: '2026-12-17' },
    { title: 'Threads在台灣有多少使用者？別被9486萬嚇到', url: 'https://uptogo.com.tw/%e7%a7%91%e6%8a%80/threads%e5%9c%a8%e5%8f%b0%e7%81%a3%e6%9c%89%e5%a4%9a%e5%b0%91%e4%bd%bf%e7%94%a8%e8%80%85/', publisher: 'UpToGo', date: '2026-12-05', accessDate: '2026-12-17' },
    { title: 'Why Threads is suddenly popular in Taiwan', url: 'https://www.technologyreview.com/2024/04/02/1090518/threads-taiwan-election-politics-popular/amp/', publisher: 'MIT Technology Review', date: '2024-04-02', accessDate: '2026-12-17' },
    { title: '新興社群媒體之政治迷因化：以2024年臺灣總統大選後民進黨在Threads的案例研究', url: 'https://politics.ntu.edu.tw/psr/wp-content/uploads/2025/08/02-2-新興社群媒體之政治迷因化：以-2024-年臺灣總統大選後民進黨在-Threads-的案例研究.pdf', author: '廖凱弘', publisher: '政治科學論叢', date: '2025-06-01', accessDate: '2026-12-17' },
    { title: 'Threads rolls out ads to all users worldwide', url: 'https://techcrunch.com/2026/01/21/threads-rolls-out-ads-to-all-users-worldwide/', publisher: 'TechCrunch', date: '2026-01-21', accessDate: '2026-12-17' },
  ],
  relatedIds: [],
};
