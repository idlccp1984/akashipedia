import { Article } from '../../types';

export const tencentArticle: Article = {
  id: 'tencent',
  title: '騰訊',
  aliases: ['Tencent', '騰訊控股', 'Tencent Holdings'],
  category: '科技/網路企業',
  categories: ['經濟/中國企業', '科技/遊戲', '媒體/社交平台'],
  date: '2026-12-25',
  icon: '🐧',
  excerpt: '騰訊是總部設於深圳的網際網路與科技控股公司，1998年由馬化騰等五人創立，旗下有微信、QQ與大型遊戲業務。2024年其收入為人民幣6,603億元，微信與WeChat合併月活躍帳戶達13.85億個。',
  infobox: {
    title: '騰訊',
    subtitle: '網際網路與科技控股公司',
    rows: [
      { label: '英文名稱', value: 'Tencent Holdings Limited' },
      { label: '成立時間', value: '1998年' },
      { label: '總部', value: '中國廣東省深圳市' },
      { label: '創辦人', value: '馬化騰、張志東、許晨曄、陳一丹、曾李青' },
      { label: '董事會主席', value: '馬化騰（兼執行長）' },
      { label: '上市地點', value: '香港交易所（代號700）' },
      { label: '主要產品', value: '微信、QQ、騰訊遊戲、騰訊雲' },
      { label: '2024年收入', value: '人民幣6,603億元' },
    ],
  },
  markdown: `**騰訊**（Tencent）是總部設於[[china|中國]]深圳的網際網路與科技控股公司，1998年由馬化騰與另外四名創辦人成立，以[[wechat|微信]]、QQ與遊戲業務最為人知，業務也涵蓋金融科技、廣告、雲端服務與影音娛樂[^1]。上市主體騰訊控股有限公司在開曼群島註冊，2004年6月16日在香港交易所掛牌，股票代號700[^2]。騰訊公布2024年收入為人民幣6,603億元，年增8%，股東應佔溢利為人民幣1,941億元[^3][^4]。

## 歷史

騰訊成立翌年推出免費即時通訊軟體OICQ，後來改名為QQ；QQ第一年累積約100萬名使用者，公司則到2001年才開始獲利[^1]。2004年上市後，騰訊逐步由通訊軟體擴展至遊戲、社群、影音與支付，並以投資取得多家海內外公司的股權[^1][^2]。微信後來成為其最具代表性的行動產品，中國大陸版稱為「微信」，國際版稱為WeChat，兩者採不同的服務條款與隱私政策[^1]。2023年9月，騰訊推出自研基礎模型「混元」，開放中國企業透過騰訊雲測試與開發應用；公司稱其參數逾1,000億個、預訓練資料逾2兆個詞元，路透社當時指出相關效能說法未經獨立驗證[^12]。

## 業務：微信、QQ與遊戲

騰訊2024年底公布，微信與WeChat合併月活躍帳戶為13.85億個，QQ行動裝置月活躍帳戶為5.24億個[^3]。微信除訊息與通話外，也整合朋友圈、支付、遊戲與其他生活服務；QQ則保留社群與娛樂功能，吉祥物為企鵝[^1]。遊戲是另一項核心收入來源：騰訊2024年中國大陸市場遊戲收入為人民幣1,397億元，國際市場遊戲收入為人民幣580億元，兩者合計約占全年收入三成[^3]。其自研與發行產品包括[[honor-of-kings|王者榮耀]]，以及面向海外市場的[[arena-of-valor|傳說對決]]；騰訊也經營騰訊音樂、騰訊影片等內容服務，並提供商業支付與雲端服務[^1][^3]。以2024年營收結構來看，包含遊戲與社群網路的增值服務收入為人民幣3,192億元，金融科技及企業服務收入為人民幣2,120億元，網路廣告收入為人民幣1,214億元，顯示其收入並非單靠遊戲，而是由通訊平台的流量、內容訂閱、支付與廣告共同支撐[^3]。

## 投資與股權

騰訊長期以控股與少數股權並行的方式布局遊戲產業。2016年，騰訊同意以約86億美元取得芬蘭遊戲公司Supercell約84%的股權，當時已全資持有《英雄聯盟》開發商Riot Games，並投資Epic Games等公司[^5]。在中國大陸，騰訊曾持有京東、美團與[[bilibili|嗶哩嗶哩]]等平台的股份[^6][^7]。2021年12月，騰訊宣布把價值約164億美元的大部分京東股份以股息形式分派給股東，持股由約17%降至2.3%；公司表示京東已能自行融資，是調整持股的適當時機，京東則表示雙方業務合作不變[^6]。2022年11月，騰訊再宣布分派大部分美團股份，持股預計由17%降至約2%[^7]。分析師認為，中國大陸加強科技業監管是其縮減投資組合的背景之一，騰訊管理層則強調投資已取得回報，並把資源轉向核心業務[^7]。

## 爭議與監管

未成年人遊戲是騰訊面對的主要監管議題之一。中國大陸國家新聞出版署2021年規定，未滿18歲者只能在星期五、週末與法定假日的晚間8時至9時玩網路遊戲；主管機關以防止沉迷與保護身心健康為由，騰訊則表示自2017年起已探索未成年人保護措施，並會嚴格遵守與落實新要求，分析師同時指出新限制可能衝擊遊戲收入[^9]。在反壟斷方面，國家市場監督管理總局2021年認定騰訊收購中國音樂集團後掌握逾八成獨家音樂版權資源，要求其放棄獨家授權並罰款人民幣50萬元；騰訊與騰訊音樂回應將遵守裁決與監管要求[^8]。

隱私與內容審查也引發爭議。多倫多大學公民實驗室2020年的技術實驗指出，非中國大陸註冊帳戶之間傳送的文件與圖片也會受到內容監測，敏感檔案可能被用於建立中國大陸帳戶的審查資料庫；報告認為騰訊的公開政策與資料查詢回覆未清楚說明這種做法[^10]。另一方面，騰訊對外區分微信與WeChat的服務條款與隱私政策，國際版與中國大陸版並非完全相同的制度安排[^1]。2025年1月，美國國防部把騰訊列入所謂「中國軍事公司」名單，稱其與中國軍方有關；騰訊回應列入名單「明顯是錯誤」，強調自己不是軍事公司或供應商，並表示將尋求更正，中國駐美大使館則反對美方做法。該名單本身不直接實施禁令，但可能影響企業聲譽與美國機構的往來評估[^11]。`,
  sources: [
    {
      title: 'Tencent（大英百科全書，2026-10-16更新）',
      url: 'https://www.britannica.com/money/Tencent',
      publisher: '大英百科全書',
      date: '2026-10-16',
      accessDate: '2026-12-25',
    },
    {
      title: '騰訊控股有限公司香港公開發售及國際配售公告（香港交易所，2004-06-07）',
      url: 'https://www.hkexnews.hk/listedco/listconews/sehk/2004/0607/ltn20040607055.pdf',
      publisher: '香港交易所',
      date: '2004-06-07',
      accessDate: '2026-12-25',
    },
    {
      title: '騰訊公布2024年全年及第四季業績（騰訊控股，2025-03-19）',
      url: 'https://static.www.tencent.com/uploads/2025/03/19/81cb1f36bec218d27d6e0b24eec012b6.pdf',
      publisher: '騰訊控股',
      date: '2025-03-19',
      accessDate: '2026-12-25',
    },
    {
      title: 'China’s Tencent says Q4 profits up 90%（馬尼拉時報／法新社，2025-03-20）',
      url: 'https://beta.manilatimes.net/2025/03/20/business/foreign-business/chinas-tencent-says-q4-profits-up-90/2076364',
      publisher: '馬尼拉時報',
      date: '2025-03-20',
      accessDate: '2026-12-25',
    },
    {
      title: 'Tencent confirms deal to buy majority stake in Supercell from SoftBank for $8.6B（TechCrunch，2016-06-21）',
      url: 'https://techcrunch.com/2016/06/21/tencent-confirms-deal-to-buy-majority-stake-in-supercell-from-softbank-for-8-6b/',
      publisher: 'TechCrunch',
      date: '2016-06-21',
      accessDate: '2026-12-25',
    },
    {
      title: 'Tencent hands shareholders $16.4 billion windfall in the form of JD.com stake（經濟時報零售版／路透社，2021-12-24）',
      url: 'https://retail.economictimes.indiatimes.com/news/industry/tencent-hands-shareholders-16-4-bln-windfall-in-the-form-of-jd-com-stake/88471630',
      publisher: '經濟時報',
      date: '2021-12-24',
      accessDate: '2026-12-25',
    },
    {
      title: 'Tencent to distribute US$20b Meituan stake as dividends（商業時報／彭博社，2022-11-16）',
      url: 'https://www.businesstimes.com.sg/startups-tech/startups/mobile-spotlight/tencent-distribute-us20b-meituan-stake-dividends-posts-q2',
      publisher: '商業時報',
      date: '2022-11-16',
      accessDate: '2026-12-25',
    },
    {
      title: 'China regulator bars Tencent from exclusive rights in online music（印度教徒報／路透社，2021-07-26）',
      url: 'https://www.thehindu.com/sci-tech/technology/china-regulator-bars-tencent-from-exclusive-rights-in-online-music/article35533617.ece',
      publisher: '印度教徒報',
      date: '2021-07-26',
      accessDate: '2026-12-25',
    },
    {
      title: 'China forbids minors from gaming more than three hours per week（半島電視台／彭博社，2021-08-30）',
      url: 'https://www.aljazeera.com/economy/2021/8/30/china-forbids-minors-from-gaming-more-than-3-hours-per-week',
      publisher: '半島電視台',
      date: '2021-08-30',
      accessDate: '2026-12-25',
    },
    {
      title: 'We Chat, They Watch（多倫多大學公民實驗室，2020-05-07）',
      url: 'https://citizenlab.ca/research/we-chat-they-watch/',
      publisher: '多倫多大學公民實驗室',
      date: '2020-05-07',
      accessDate: '2026-12-25',
    },
    {
      title: 'US Adds Tencent, CATL to List of Chinese Firms Allegedly Aiding Beijing’s Military（日本新聞／路透社，2025-01-07）',
      url: 'https://japannews.yomiuri.co.jp/news-services/reuters/20250107-231848/',
      publisher: '日本新聞',
      date: '2025-01-07',
      accessDate: '2026-12-25',
    },
    {
      title: 'China’s Tencent debuts large language AI model, says open for enterprise use（Rappler／路透社，2023-09-07）',
      url: 'https://www.rappler.com/technology/china-tencent-debuts-large-language-ai-model-open-enterprise-use/',
      publisher: 'Rappler',
      date: '2023-09-07',
      accessDate: '2026-12-25',
    },
  ],
  externalLinks: [
    {
      title: '騰訊官方網站',
      url: 'https://www.tencent.com/who-we-are/',
    },
  ],
  relatedIds: ['wechat', 'china', 'arena-of-valor', 'honor-of-kings', 'bilibili'],
};
