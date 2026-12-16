import { Article } from '../../types';

export const kaohsiungArticle: Article = {
  id: 'kaohsiung',
  title: '高雄市',
  category: '地理/城市',
  categories: ['地理/城市', '政治/直轄市', '地理/南臺灣', '經濟/港口城市'],
  date: '2026-12-16',
  icon: '⚓',
  excerpt: '高雄市是位於臺灣西南部的直轄市，面積為臺灣各市最大，人口約270萬，擁有臺灣第一大港高雄港。',
  infobox: {
    title: '高雄市',
    rows: [
      { label: '舊稱', value: '打狗、Takao' },
      { label: '別稱', value: '港都' },
      { label: '面積', value: '2,951.85平方公里' },
      { label: '人口', value: '約270萬人（2026年）' },
      { label: '行政區', value: '38區' },
      { label: '市長', value: '陳其邁' },
      { label: '改制直轄市', value: '1979年7月1日' },
      { label: '縣市合併', value: '2010年12月25日' },
    ],
  },
  markdown: `**高雄市**是位於臺灣西南部的直轄市，轄域面積2,951.85平方公里，是臺灣面積最大的市，人口約270萬人，為臺灣人口第三大城市。全市轄有38個區，包含3個原住民區，市政府位於苓雅區和鳳山區。

## 地理

高雄市西臨[[taiwan-strait|臺灣海峽]]，轄域東北延伸至中央山脈和玉山主峰一帶，西半部為沖積平原，東半部為山區[^1]。市區地勢平坦，鼓山區的壽山標高355公尺，左營區東側的半屏山標高233公尺，兩座山由珊瑚礁隆起形成[^2]。

高屏溪是高雄市最大的河流，流域面積為臺灣各河川最大，出海口位於林園區，是高雄市和屏東縣的主要邊界[^1]。愛河長約12公里，流經市區後注入高雄港第一港口，是市區最主要的河川[^2]。

高雄市大部分區域屬於熱帶乾濕季氣候，全年溫暖，降雨集中在夏季，冬季為旱季[^1]。旗津位於市區西南側，隔高雄港水道和前鎮區相對，原本是沙洲半島，第二港口開闢後和紅毛港分割[^2]。

## 歷史

高雄舊稱「打狗」，名稱來源和馬卡道族語言有關，[[japan|日本]]人類學家伊能嘉矩考證，防禦海盜的刺竹林在馬卡道族語言中稱為「Takau」[^1]。日治時期因「打狗」的臺灣話讀音和日語漢字「高雄」讀音相同，1920年設置高雄州時改用「高雄」一名[^1]。

1683年清廷設置鳳山縣，是高雄設治的開始[^1]。1924年高雄街改制為高雄市，1945年分設高雄縣和高雄市，1979年7月1日高雄市改制為直轄市[^1]。

1979年12月10日，黨外人士在高雄舉辦集會遊行，晚間爆發警民衝突，事後當局逮捕上百名黨外人士，事件稱為美麗島事件，又稱高雄事件[^3][^4]。2010年12月25日，高雄市和高雄縣合併改制為直轄市，形成現今轄域[^1]。

## 經濟

高雄港是臺灣第一大港，2024年貨櫃裝卸量為922.8萬TEU，2025年為888.5萬TEU[^5][^6]。港區產業包含製造、鋼鐵、煉油、貨運和造船，[[china-steel|中國鋼鐵]]、[[cpc|台灣中油]]等大型工業設施分布在臨海工業區[^1]。

[[semiconductor|半導體]]產業近年進駐北高雄，楠梓園區原為高雄煉油廠土地，[[tsmc|台積電]]在此興建先進製程晶圓廠，P1廠已量產2奈米晶片[^7][^8]。橋頭科學園區聚焦半導體、航太、智慧機械和智慧生醫產業，預估年產值1,800億元[^7]。

演唱會活動成為高雄觀光產業的一部分，2024年全市舉辦157場演唱會，吸引171萬人次，創造57億元觀光產值[^9][^10]。世運主場館可容納4.5萬人以上，2023年至2024年舉辦18場演唱會[^11]。

## 交通

高雄捷運紅線和橘線於2008年通車，環狀輕軌於2024年全線通車，2026年截至12月2日輕軌累計運量達1,335萬人次，超越2025年全年紀錄[^12]。高雄國際機場位於小港區，是臺灣第二大國際機場[^1]。

高雄港貨物吞吐量2024年為1億443萬公噸，2025年為9,865萬公噸[^13]。臺灣港務公司統計顯示，高雄港貨櫃裝卸量自2020年起低於1,000萬TEU，審計部要求港務公司檢討改善[^5]。

## 文化

駁二藝術特區位於鹽埕區港邊倉庫群，是南臺灣實驗創作場所和工藝創意發展中心[^1]。高雄市立美術館、內惟藝術中心、國立科學工藝博物館和高雄市立歷史博物館分布在市區各處[^1]。

美濃區保留客家聚落文化，左營、鳳山、岡山分布眷村聚落，飲食和音樂呈現多元族群面貌[^1]。大港開唱等大型戶外音樂祭每年在港邊舉行，2024年吸引約30萬人次入場[^9]。
`,
  sources: [
    { title: '高雄市', url: 'https://www.kcg.gov.tw/', publisher: '高雄市政府', accessDate: '2026-12-16' },
    { title: '高雄市轄區災害防救現況與災害特性概述', url: 'https://research.kcg.gov.tw/upload/RelFile/ResearchOld/OldFile/241008111620.pdf', publisher: '高雄市政府', accessDate: '2026-12-16' },
    { title: '美麗島事件小檔案', url: 'https://www.cna.com.tw/tag/11345/', publisher: '中央社', accessDate: '2026-12-16' },
    { title: '深探美麗島(三)／美麗島事件的逮捕與偵訊', url: 'https://www.rti.org.tw/news?uid=3&pid=108165&typeId=2', author: '陳儀深', publisher: '中央廣播電臺', accessDate: '2026-12-16' },
    { title: '高雄港貨櫃吞吐量持續跌破千萬TEU 港務公司這樣說', url: 'https://news.ltn.com.tw/news/life/breakingnews/5532834', author: '洪定宏', publisher: '自由時報', accessDate: '2026-12-16' },
    { title: 'Container Throughput-Port of Kaohsiung', url: 'https://kh.twport.com.tw/en/statistics/ChartContainer?a=999', publisher: '臺灣港務股份有限公司高雄港務分公司', accessDate: '2026-12-16' },
    { title: '台積落腳 高雄半導體S廊帶成形', url: 'https://www.ctee.com.tw/news/20261115700037-430501', publisher: '工商時報', accessDate: '2026-12-16' },
    { title: '台積電高雄廠工安釀4死 全台新建廠鋼構作業自主停工', url: 'https://www.cna.com.tw/news/asoc/202610210060.aspx', publisher: '中央社', date: '2026-10-21', accessDate: '2026-12-16' },
    { title: '高雄演唱會經濟創57億產值 提升城市整體形象', url: 'https://www.cna.com.tw/news/ahel/202504200031.aspx', publisher: '中央社', date: '2025-04-20', accessDate: '2026-12-16' },
    { title: '高雄演場會經濟效益調查 香港粉絲刷卡消費增38%最高', url: 'https://www.cna.com.tw/news/afe/202508280225.aspx', publisher: '中央社', date: '2025-08-28', accessDate: '2026-12-16' },
    { title: '遭指拚演唱會致世運主場館虧錢 高市府：創觀光產值', url: 'https://www.cna.com.tw/news/aloc/202508200258.aspx', publisher: '中央社', date: '2025-08-20', accessDate: '2026-12-16' },
    { title: '高雄輕軌運量破1335萬人次 提前刷新年度紀錄', url: 'https://www.ctee.com.tw/news/20261205700608-431401', publisher: '工商時報', accessDate: '2026-12-16' },
    { title: 'Cargo Throughput-Port of Kaohsiung', url: 'https://kh.twport.com.tw/en/statistics/ChartThroughput?a=1000', publisher: '臺灣港務股份有限公司高雄港務分公司', accessDate: '2026-12-16' },
    { title: '臺灣地區各國際商港貨櫃裝卸量', url: 'https://www.motc.gov.tw/uploaddowndoc?file=month/25140.pdf&filedisplay=25140.pdf&flag=doc', publisher: '交通部', accessDate: '2026-12-16' },
  ],
  relatedIds: [],
};
