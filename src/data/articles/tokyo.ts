import { Article } from '../../types';

export const tokyoArticle: Article = {
  id: 'tokyo',
  title: '東京',
  category: '地理/城市',
  categories: ['地理/城市', '地理/日本地理', '政治/日本政治', '歷史/日本史', '經濟/日本經濟', '交通/鐵路'],
  date: '2026-12-19',
  icon: '🗼',
  excerpt: '東京是日本首都，東京都2026年11月1日推計人口14,292,733人，面積2,199.94平方公里，轄23個特別區、26市、5町、8村。',
  infobox: {
    title: '東京',
    subtitle: '東京都',
    rows: [
      { label: '國家', value: '日本' },
      { label: '都知事', value: '小池百合子' },
      { label: '面積', value: '2,199.94平方公里' },
      { label: '人口', value: '14,292,733人（2026年11月1日推計）' },
      { label: '區部人口', value: '9,986,219人（2026年11月1日推計）' },
      { label: '行政區', value: '23特別區、26市、5町、8村' },
      { label: '都內生產', value: '125兆日圓（2023年度名目）' },
      { label: '機場', value: '羽田機場、成田國際機場' },
      { label: '地標', value: '東京晴空塔、皇居、東京鐵塔' },
    ],
  },
  markdown: `**東京**是日本的首都，行政區劃上指東京都。東京都面積2,199.94平方公里，2026年11月1日推計人口14,292,733人，轄23個特別區、26市、5町、8村。東京舊名江戶，1868年改名東京，1943年東京府合併東京市成為東京都。東京是日本政治中心，皇居、國會、中央政府機關集中於區部，經濟規模占日本國內生產總值約兩成。

## 地理

東京都位於[[japan|日本]]列島中部、關東地方南部，東以江戶川接千葉縣，西接山梨縣山地，南以多摩川接神奈川縣，北接埼玉縣[^3]。東京都面積約2,199.94平方公里，區部面積627.51平方公里，市部面積783.95平方公里，島部面積計入總面積[^5]。都域東西狹長，東部臨[[tokyo-bay|東京灣]]，西部進入[[tama|多摩]]丘陵山地，南方太平洋上有[[izu-islands|伊豆諸島]]、[[ogasawara-islands|小笠原諸島]][^3]。

東京圈由東京都、神奈川縣、埼玉縣、千葉縣組成，2025年國勢調查人口36,986,000人，占日本人口30.1%[^2]。首都圈範圍更大，包含東京都周邊七縣，通勤圈跨越都縣邊界，住宅區沿鐵路線向外延伸[^3]。

## 氣候

東京氣候溫和，氣象廳1991年至2020年平年值顯示，東京站年平均氣溫15.8度，1月平均5.4度，8月平均26.9度[^6]。東京年降水量平年值1,598.2毫米，秋季颱風季降水集中，冬季晴天日數多，夏季高溫潮濕[^6]。

## 歷史

### 江戶

東京舊名[[edo|江戶]]，德川家康1603年在江戶設立幕府，江戶成為日本政治、文化中心，18世紀中葉人口超過100萬[^3]。天皇當時居住京都，京都保有正式首都地位，江戶承擔幕府統治功能，武士、町人、商人聚居城下町[^3]。1657年明曆大火造成10萬人以上死亡，江戶重建後街道、水路、防火空地重新規劃[^3]。

### 明治

[[meiji-restoration|明治維新]]在1868年結束德川幕府統治，天皇移居江戶，江戶改名東京，東京成為日本首都[^3]。1872年新橋至橫濱鐵路通車，日本第一條鐵路連接東京港區新橋、橫濱，1889年東京市成立，轄15區[^3]。[[imperial-palace|皇居]]位於舊江戶城跡，1868年江戶城改為皇居，1888年至1948年稱宮城，之後稱皇居[^7]。

### 現代

1923年9月關東大地震重創東京，死亡失蹤者超過14萬人，30萬戶住宅損毀，市中心大火燒毀大片街區[^3]。1927年淺草至上野地下鐵通車，是日本第一條地下鐵路線，1931年羽田東京機場完成，1941年東京港開港[^3]。

1943年東京府合併東京市，成立東京都，1945年3月10日東京大空襲造成重大傷亡，1945年10月東京都人口降至349萬人[^3]。1947年新憲法、地方自治法施行，安井誠一郎當選首任民選都知事，同年8月23特別區制度開始[^3]。

1962年東京都人口突破1,000萬人，1964年[[tokyo-olympics|東京奧運]]舉行，[[shinkansen|新幹線]]通車，首都高速公路開通，城市基礎建設快速擴張[^3]。2019年東京都人口突破1,400萬人，2021年東京2020奧運延後一年舉行，賽事採無觀眾方式進行[^3]。

## 政治

東京都是廣域地方自治體，轄23特別區、26市、5町、8村，特別區承擔居民身邊事務，都政府負責供水、污水、消防等統一服務[^4]。小池百合子2024年7月第三度當選東京都知事，得票率42.8%，該次選舉共有56人參選，選民登記人數1,153萬3,132人[^8]。

皇居東御苑位於舊江戶城本丸、二之丸、三之丸跡地，1968年10月1日起向公眾開放，面積21萬平方公尺[^7]。國會、首相官邸、中央省廳集中千代田區永田町、霞關一帶，丸之內、大手町形成辦公商務區，[[shinjuku|新宿]]設有東京都廳舍[^3]。

## 人口

東京都2026年11月1日推計人口14,292,733人，男性6,993,712人，女性7,299,021人，世帶數7,664,457戶[^1]。同一時點區部人口9,986,219人，市部4,232,448人，郡部52,528人，島部21,538人，區部占全都人口約七成[^1]。

2025年10月1日國勢調查速報顯示，東京都人口14,246,000人，居日本47都道府縣第一，東京圈人口36,986,000人[^2]。東京都推計人口以2025年國勢調查確報值為基準，逐月加計住民基本台帳人口增減，2026年11月比前月增加3,866人，比前年同月增加47,275人[^1]。

## 經濟

東京都2023年度都內總生產名目125兆日圓，占日本全國21.0%，比2022年度120兆3,000億日圓增加4兆7,000億日圓[^9]。金融、保險、專業服務、住宿餐飲服務成長帶動2023年度名目總生產增加，實質經濟成長率0.5%[^9]。

東京證券交易所、銀行總部、大型企業總部集中區部，丸之內、日本橋、[[shibuya|澀谷]]、新宿形成商務商業中心，臨海部台場、豐洲有會展、市場、住宅開發[^9]。

## 交通

### 鐵路

東京站2024年度一日平均乘車人員434,564人，居JR東日本各站第三，乘車人員只計算上車旅客，不含下車旅客[^10]。東京站連接山手線、京濱東北線、中央線、東海道線，站內設有[[shinkansen|新幹線]]月台，通往東北、上越、北陸方向[^10]。

東京地下鐵營運9路線、180站，營業里程195.0公里，路線包括銀座線、丸之內線、日比谷線、東西線、千代田線、有樂町線、半藏門線、南北線、副都心線[^12]。都營地下鐵營運淺草線、三田線、新宿線、大江戶線4路線，營業里程109.0公里、106站，2024年度一日平均約264萬人利用[^11]。

### 機場

羽田機場2024年國內國際合計旅客8,570萬人，一日平均約23萬4,000人，居日本機場第一[^13]。成田國際機場位於千葉縣成田市，2024年旅客39,807,651人，國際線旅客32,205,839人，國內線旅客7,601,812人[^14]。羽田機場鄰近都心，成田機場承擔長程國際航線，兩座機場以鐵路、巴士連接東京站、新宿、澀谷等轉乘點[^13]。

## 文化

東京1964年奧運是亞洲首次奧運，5,133名選手來自93國，參加20種運動163個項目[^15]。東京2020奧運原定2020年舉行，受新冠疫情影響延至2021年，成為奧運史上首次延期舉行的夏季奧運[^16]。滑板、運動攀登、衝浪、空手道在東京2020奧運首次列入正式項目，賽事多數場館禁止觀眾入場[^16]。

東京晴空塔位於墨田區押上，高634公尺，2012年開業，是世界最高自立式電波塔，展望台設於350公尺、450公尺高度[^17]。淺草、上野、秋葉原、原宿、池袋形成不同商業文化街區，博物館、劇場、出版社、動畫公司集中都內，節慶活動全年分布各區[^17]。`,
  sources: [
    { title: '「東京都の人口（推計）」（令和8年11月1日現在）', url: 'https://www.metro.tokyo.lg.jp/information/press/2026/11/2026113009', publisher: '東京都', accessDate: '2026-12-19' },
    { title: 'Statistics Bureau Home Page/News Bulletin June 25, 2026', url: 'https://www.stat.go.jp/english/info/news/20260625.htm', publisher: '總務省統計局', accessDate: '2026-12-19' },
    { title: 'Tokyo’s History, Geography, and Population', url: 'https://www.english.metro.tokyo.lg.jp/w/000-101-007591', publisher: '東京都', accessDate: '2026-12-19' },
    { title: 'The Structure of the Tokyo Metropolitan Government (TMG)', url: 'https://www.english.metro.tokyo.lg.jp/w/000-101-008006', publisher: '東京都', accessDate: '2026-12-19' },
    { title: 'くらしと統計2025 区市町村統計表', url: 'https://www.toukei.metro.tokyo.lg.jp/kurasi/2025/ku25-23.htm', publisher: '東京都總務局統計部', accessDate: '2026-12-19' },
    { title: 'Japan Meteorological Agency tables of Climatological Normals (1991–2020)', url: 'https://www.data.jma.go.jp/stats/en/normal/normal.html', publisher: '日本氣象廳', accessDate: '2026-12-19' },
    { title: 'The Imperial Palace', url: 'https://www.kunaicho.go.jp/en/learn/institution/shisetsu/kokyo.html', publisher: '宮內廳', accessDate: '2026-12-19' },
    { title: '東京都知事選舉小池百合子3連任 蓮舫意外排第3', url: 'https://www.cna.com.tw/news/aopl/202407080002.aspx', publisher: '中央通訊社', date: '2024-07-08', accessDate: '2026-12-19' },
    { title: '都民経済計算（都内総生産等）－令和5年度年報－', url: 'https://www.metro.tokyo.lg.jp/information/press/2026/03/2026032607', publisher: '東京都', accessDate: '2026-12-19' },
    { title: '各駅の乗車人員 2024年度 ベスト100', url: 'https://www.jreast.co.jp/company/data/passenger', publisher: 'JR東日本', accessDate: '2026-12-19' },
    { title: '都営地下鉄', url: 'https://www.kotsu.metro.tokyo.jp/about/service/subway.html', publisher: '東京都交通局', accessDate: '2026-12-19' },
    { title: '営業状況', url: 'http://www.tokyometro.jp/corporate/enterprise/passenger_rail/transportation/lines/index.html', publisher: '東京地下鐵', accessDate: '2026-12-19' },
    { title: 'Full Recovery in Number of International Passengers at Japanese Airports in 2024', url: 'https://www.nippon.com/en/articles/print/19075', publisher: 'nippon.com', accessDate: '2026-12-19' },
    { title: '成田空港運用状況 2024年', url: 'https://www.narita-airport.jp/files/d9c239714866e8d41ec456a6cfd0cc974fa4ead49464b84f8c24dba47811c58e', publisher: '成田國際機場株式會社', accessDate: '2026-12-19' },
    { title: 'Remembering Tokyo 1964', url: 'https://www.olympics.com/en/news/remembering-tokyo-1964', publisher: '國際奧林匹克委員會', accessDate: '2026-12-19' },
    { title: 'Tokyo and its role in Olympic history: Key milestones and facts', url: 'https://www.olympics.com/en/news/tokyo-olympic-history-key-milestones-facts', publisher: '國際奧林匹克委員會', accessDate: '2026-12-19' },
    { title: 'Outline', url: 'https://en.tokyo-skytree.jp/about/outline/', publisher: 'TOKYO SKYTREE', accessDate: '2026-12-19' },
  ],
  relatedIds: ['japan', 'edo', 'meiji-restoration', 'imperial-palace', 'shinkansen', 'tokyo-olympics', 'beijing', 'seoul', 'taipei'],
};
