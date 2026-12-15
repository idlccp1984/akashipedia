import { Article } from '../../types';

export const audreyTangArticle: Article = {
  id: 'audrey-tang',
  title: '唐鳳',
  category: '社會與公民/數位民主與公民科技',
  categories: ['人物/政治人物'],
  date: '2026-12-14',
  icon: '💻',
  excerpt:
    '臺灣自由軟體程式設計師與公民科技參與者，曾任行政院政務委員及中華民國首任數位發展部部長，長期推動開放政府、g0v 零時政府協作與多元宇宙數位公共建設。',
  infobox: {
    title: '唐鳳',
    subtitle: '公民科技參與者、前數位發展部部長',
    rows: [
      { label: '中文名', value: '唐鳳' },
      { label: '英文名', value: 'Audrey Tang' },
      { label: '出生日期', value: '1981 年 4 月 18 日' },
      { label: '出生地', value: '臺北市' },
      { label: '主要公職', value: '首任數位發展部部長（2022－2024）' },
      { label: '先前職務', value: '行政院政務委員（2016－2022）' },
      { label: '代表社群', value: 'g0v 零時政府、多元宇宙（Plurality）' },
    ],
  },
  markdown: `**唐鳳**（英語：Audrey Tang，1981 年 4 月 18 日－），生於臺北市，臺灣自由軟體程式設計師、公民科技推動者與前內閣成員，曾於 2016 年至 2022 年擔任行政院政務委員，並於 2022 年 8 月至 2024 年 5 月出任首任中華民國數位發展部（moda）部長[^1]。

## 自由軟體與公民科技歷程

唐鳳早年活躍於國際 Perl 與 Haskell 等開源程式語言社群，1990 年代末至 2000 年代積極參與中文自由軟體翻譯與協作工具開發。

2012 年底起，唐鳳參與臺灣民間公民科技社群 **g0v 零時政府**，協助推動政府預算視覺化、萌典（開源華語／台語／客語辭典）及線上審議平台 vTaiwan／Pol.is 等開放資料實驗，強調以開源碼與透明協作降低公眾與政府間的資訊不對稱[^3]。

## 政務委員與數位防疫協作

2016 年 10 月 1 日，唐鳳獲延攬入閣擔任行政院數位政務委員，提出「開放政府、社會創新、青年參與」三項工作原則，並將所有公開訪談與會議逐字稿上傳供公眾檢視[^2]。

2020 年 COVID-19 疫情期間，行政院與健保署釋出即時庫存資料 API，結合民間 g0v 工程師團隊開發的「口罩供需資訊平台」與實名制查詢介面，成為公私協力數位治理的國際代表案例[^2][^3]。

## 數位發展部首任部長（2022－2024）

2022 年 8 月 27 日數位發展部正式掛牌成立，唐鳳出任首任部長，直至 2024 年 5 月 20 日隨內閣總辭卸任[^1][^2]。任內推動強化海纜、低軌衛星與非同步軌道衛星等關鍵通訊韌性應變測試（與 [[whole-of-society-defense|全社會防衛韌性]] 資通安全面向接軌），並參與建立政府短網址、資料交換基礎架構（T-Road）及數位簽章法制更新[^1]。

## 國際倡議與多元宇宙（Plurality）

卸任部會首長後，唐鳳持續與經濟學家 Glen Weyl 等人共同推廣「多元宇宙」（*Plurality*）理念，主張在人工智慧與社群極化時代，透過民主審議科技促進跨立場尋求最大公約數，而非放大極端演算法對立。
`,
  sources: [
    {
      title: '中華民國數位發展部（moda）官方網站',
      url: 'https://moda.gov.tw/',
    },
    {
      title: '行政院全球資訊網－數位發展部成立與數位治理新聞資料',
      url: 'https://www.ey.gov.tw/',
    },
    {
      title: 'g0v 零時政府公民科技社群官方入口',
      url: 'https://g0v.tw/',
    },
  ],
  externalLinks: [
    {
      title: 'Plurality: Technology for Collaborative Democracy 線上開源書',
      url: 'https://www.plurality.net/',
    },
  ],
  relatedIds: ['whole-of-society-defense', 'doublethink-lab'],
};
