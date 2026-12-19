import { Article } from '../../types';

export const taiwanAiLabsArticle: Article = {
  id: 'taiwan-ai-labs',
  title: '台灣人工智慧實驗室',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/軟體', '組織/研究機構', '醫療/智慧醫療', '社會/資訊安全'],
  date: '2026-12-20',
  icon: '🧪',
  excerpt: '台灣人工智慧實驗室是杜奕瑾於2017年創辦的人工智慧研究機構，推動聯邦學習、可信任人工智慧、繁體中文大語言模型FedGPT、雅婷逐字稿與智慧醫療應用。',
  infobox: {
    title: '台灣人工智慧實驗室',
    subtitle: 'Taiwan AI Labs',
    rows: [
      { label: '英文名稱', value: 'Taiwan AI Labs' },
      { label: '創辦人', value: '杜奕瑾' },
      { label: '成立年份', value: '2017年' },
      { label: '總部地點', value: '台北市' },
      { label: '研發據點', value: '台北、高雄' },
      { label: '法人名稱', value: '財團法人台灣人工智慧發展基金會' },
      { label: '主要產品', value: 'FedGPT、雅婷逐字稿、DeepMets、Infodemic' },
      { label: '官方網站', value: 'ailabs.tw' },
    ],
  },
  markdown: `**台灣人工智慧實驗室**是台灣的人工智慧研究機構，英文名稱為Taiwan AI Labs，由杜奕瑾於2017年創辦。實驗室以可信任人工智慧與聯邦學習為核心主張，研發繁體中文大語言模型FedGPT、語音辨識服務雅婷逐字稿、腦轉移瘤影像分析系統DeepMets與資訊操弄監測平台Infodemic，應用範圍涵蓋智慧醫療、金融防詐、公部門服務與選舉資訊觀測。

## 歷史

[[ethan-tu|杜奕瑾]]於1995年就讀國立台灣大學資訊工程學系二年級時，在宿舍以一台486個人電腦架設[[ptt|PTT]]，擔任創站首任站長[^6]。杜奕瑾於2003年前往美國國家衛生研究院人類基因研究所，從事基因序列與癌症自動化檢測研究，2006年加入[[microsoft|微軟]]，其後負責Cortana跨平台人工智慧助理相關研發[^6][^7]。

杜奕瑾辭去微軟職務後返台，2017年4月27日與行政院政務委員唐鳳、科技部長陳良基共同出席台灣人工智慧實驗室啟動記者會，宣示「台灣AI元年，從此刻開始」[^1]。中央社報導指出，實驗室啟動時成員約10人，預計一年內招募至20人，徵求語音、影像、語言、雲端服務與應用程式人才[^1]。杜奕瑾當時表示，實驗室未領取政府經費、不是政府附屬組織，定位為參與平台，專案成熟後再推廣至商業模式合作[^1]。

招募啟動後第一個星期收到1,000多封履歷，20名成員在兩個星期內招募完成[^3]。2018年1月團隊已有30人，專注醫療、智慧城市、人機介面三個領域[^2]。杜奕瑾表示，[[taiwan|台灣]]適合發展[[artificial-intelligence|人工智慧]]，政府政策與產業資金是發展條件[^2]。

2020年疫情期間，實驗室運用演算法模擬病毒蛋白質，從既有健保藥物篩選潛力藥物，探索舊藥新用[^8]。

## 組織

官網說明，實驗室運用開放演算法、原始碼與聯邦學習發展可信任成果，投入智慧醫療、人機介面與生成式人工智慧[^4]。策略夥伴包括台灣醫學影像公司與雅婷智慧公司，後者專注企業級平台FedGPT[^4]。網路家庭年報記載，杜奕瑾現任財團法人台灣人工智慧發展基金會董事長[^20]。

實驗室於[[taipei|台北]]設有總部，2026年11月25日在[[kaohsiung|高雄]]亞灣研發總部舉行主權人工智慧應用商城發表會，經濟部長龔明鑫、高雄市長陳其邁與四家醫學中心代表出席[^16]。

## 理念

杜奕瑾表示，實驗室是全世界第一個強調演算法透明性的團隊，主張以人為本、保障人權隱私的可信任人工智慧[^5]。他指出演算法可能學習資料蒐集與標註造成的偏見，實驗室因此倡議聯邦式學習，尊重資料所有權[^5]。

[[federated-learning|聯邦學習]]讓多個機構在不分享原始資料的條件下共同訓練模型，資料留在原機構，模型參數進行彙整[^13]。杜奕瑾在2025年台灣人工智慧產業年會表示，台灣企業的關鍵包括打造能源永續的生成式人工智慧、跟隨先進法規布局市場、打造國家級聯邦式生成式人工智慧以守護企業機敏資料[^13]。

## 產品

### 雅婷逐字稿

[[yating-transcriber|雅婷逐字稿]]是語音轉文字服務，針對台灣華語口音、台語與中英夾雜情境開發，提供網頁版與iOS應用程式，可即時錄音轉文字或上傳檔案[^18]。辨識語言包括中文、台語、中台混合、中英台混合、英文、日文與粵語，逐字稿標示發話人與時間戳記[^18]。

### FedGPT

[[fedgpt|FedGPT]]是落地式[[large-language-model|大語言模型]]技術，官網記載實驗室於2024年1月26日推出，訓練資料超過6,000億個繁體中文詞元[^4]。FedGPT回答依據內部知識庫或聯邦學習聯盟驗證，包含AutoKB、AutoCopilot、AutoML與Guardian四個元件[^13][^12]。

實驗室與群聯電子於2025年3月合作FedGPT一體機，採純地端部署，訓練涵蓋1,000億繁體中文語料與150億醫療語料[^14]。落地案例包括花蓮慈濟醫院、台新金控「台新腦」與東華大學校務助理NDHU-GPT[^14]。2024年12月，FedGPT等方案進入政府共同供應契約電子採購系統[^11]。

### FedStore

實驗室於2026年11月25日啟用FedStore聯合應用商城，將四大醫學中心跨院驗證成果產品化，模式為資料不出院、模型跨院合作，應用擴展至金融與中小企業[^16]。相關人工智慧醫材已取得食品藥物管理署認證[^16]。

## 醫療

DeepMets是實驗室與台北榮民總醫院共同研發的腦轉移瘤影像分析系統，2022年9月取得食品藥物管理署醫療器材軟體認證[^10]。訓練使用23家醫學中心超過3,000筆影像，資料不離開醫院，圈註29顆腫瘤可在一分鐘內完成，對4毫米腫瘤偵測靈敏度達85%[^10]。

台灣微軟與實驗室簽署合作備忘錄，計畫將實驗室的人工智慧產品與聯邦學習平台Harmonia導入微軟Azure混合雲，協助醫療院所數位轉型[^9]。微軟新聞中心指出，實驗室當時已有全台80%醫學中心作為聯邦學習平台夥伴，產品包括胸腔X光、全腦磁振造影、急重症與器官外形辨識等臨床輔助系統[^9]。

## 金融

台北富邦銀行領航八家銀行自2024年展開「鷹眼識詐」聯合學習計畫，透過實驗室平台共同訓練防詐模型，運用逾2,600萬筆交易資料與超過50種詐騙標註特徵[^19]。三立新聞2026年8月報導指出，第二階段驗證顯示合作金庫警示帳戶精確率增加67%，凱基銀行、彰化銀行、第一銀行精確率提升39%，各銀行不交換原始資料，透過參數共享學習詐欺樣態[^19]。

## 資訊

Infodemic是網路監測工具，揭露資訊操弄與協同行動[^17]。實驗室2024年1月17日發布總統大選網路訊息操作報告，記錄一萬四千多個協同帳號參與四萬八千多個議題戰場，估計觸及至少300萬民眾[^17]。新聞平台[[miin|迷音]]讓使用者透過人工智慧理解全面觀點與訊息操作可能[^17]。

2026年11月30日，實驗室與德國在台協會發表九合一選舉短影音觀測成果，研究監測五大平台超過2億則貼文，發現20,976個帳號形成1,091個協同行為社群，每14支短影片有一支涉及協同造假行為[^15]。

2026年12月4日，實驗室報告分析匿名爆料網站「藍色天空1010」，指出90%的貼文集中於選前最後三天，協同非真實行為占比21.29%[^21]。實驗室表示該案無中共官媒帳號參與，屬於高度在地化的選戰操作[^21]。

## 現況

2026年6月，實驗室與美國DS Federal深化合作，將聯邦式技術導入美國政府與國防應用，該平台2025年通過美國國防部Tradewinds評估取得Awardable資格，串聯全球超過20家醫院，支援超過80項聯邦模型協作計畫[^22]。實驗室在東南亞與泰國醫材夥伴合作，並與菲律賓醫學中心推動跨國腦瘤模型驗證[^16]。`,
  sources: [
    { title: 'PTT創辦人杜奕瑾辭微軟職務 創AI實驗室', url: 'https://www.cna.com.tw/news/firstnews/201704270345.aspx', publisher: '中央通訊社', date: '2017-04-27', accessDate: '2026-12-20' },
    { title: '杜奕瑾：台廠軟體工程師偏僵化 與血汗有關', url: 'https://www.cna.com.tw/news/afe/201801230289.aspx', publisher: '中央通訊社', date: '2018-01-23', accessDate: '2026-12-20' },
    { title: 'PTT之父杜奕瑾創AI實驗室 先推兩大應用', url: 'https://www.cna.com.tw/news/firstnews/201706270184.aspx', publisher: '中央通訊社', date: '2017-06-27', accessDate: '2026-12-20' },
    { title: 'About – Taiwan AILabs', url: 'https://www.ailabs.tw/about/', publisher: '台灣人工智慧實驗室', accessDate: '2026-12-20' },
    { title: '兩面刃！AI演算法偏見恐衝擊言論自由', url: 'https://www.rti.org.tw/news?uid=3&pid=51375', publisher: '中央廣播電臺', accessDate: '2026-12-20' },
    { title: '《大老闆故事》把握黃金十年 PTT之父杜奕瑾築AI夢', url: 'https://news.tvbs.com.tw/politics/1000155', publisher: 'TVBS新聞網', accessDate: '2026-12-20' },
    { title: '106年智慧系統與晶片產業發展策略會議開幕致詞與專題講演', url: 'https://digi.nstc.gov.tw/File/D6F28E6F833D840F?A=C', publisher: '國家科學及技術委員會', date: '2017-07-10', accessDate: '2026-12-20' },
    { title: '人工智慧抗疫 杜奕瑾的AI夢', url: 'https://news.cts.com.tw/cts/general/202003/202003291995289.html', publisher: '華視新聞網', date: '2020-03-29', accessDate: '2026-12-20' },
    { title: '微軟攜手台灣人工智慧實驗室 策動智慧醫療新未來', url: 'https://news.microsoft.com/zh-tw/microsoft-ai-labs/', publisher: '微軟新聞中心', accessDate: '2026-12-20' },
    { title: '台灣人工智慧實驗室與奇異醫療結盟 創腦轉移瘤分析AI模型加速辨識', url: 'https://www.nownews.com/news/6097001', publisher: 'NOWnews今日新聞', accessDate: '2026-12-20' },
    { title: 'Trusted AI Solutions for Secure Data: Taiwan AI Labs Offerings Join Government Inter-Entity Supply Contract E-Procurement System', url: 'https://www.ailabs.tw/news-room/trusted-ai-solutions-for-secure-data-taiwan-ai-labs-offerings-join-government-inter-entity-supply-contract-e-procurement-system-2/', publisher: '台灣人工智慧實驗室', date: '2024-12-02', accessDate: '2026-12-20' },
    { title: '打造台灣味AI！HPE攜手台灣人工智慧實驗室推落地安全生成式AI解方', url: 'https://www.bnext.com.tw/article/80951/hpe202410', publisher: '數位時代', date: '2024-10-21', accessDate: '2026-12-20' },
    { title: '2025 AI新賽局！台灣企業如何搶佔先機？杜奕瑾：有3大關鍵', url: 'https://www.inside.com.tw/article/37385-2025-ai-ethan-tu-taiwan-companies-strategies', publisher: 'INSIDE', accessDate: '2026-12-20' },
    { title: '台灣人工智慧實驗室與群聯電子強強聯手，提供台灣多模態、多專家FedGPT一體機解決方案', url: 'https://www.ailabs.tw/zh/tw_press/%e5%8f%b0%e7%81%a3%e4%ba%ba%e5%b7%a5%e6%99%ba%e6%85%a7%e5%af%a6%e9%a9%97%e5%ae%a4%e8%88%87%e7%be%a4%e8%81%af%e9%9b%bb%e5%ad%90%e5%bc%b7%e5%bc%b7%e8%81%af%e6%89%8b/', publisher: '台灣人工智慧實驗室', date: '2025-03-27', accessDate: '2026-12-20' },
    { title: '資訊操弄變島內輿論路徑曝 研究：選前月月有協同帳號帶風向', url: 'https://www.rti.org.tw/news?uid=3&pid=1054708', publisher: '中央廣播電臺', date: '2026-11-30', accessDate: '2026-12-20' },
    { title: '台灣主權AI軟體進軍全球 FedStore應用商城高雄啟航', url: 'https://yating.tw/zh-hant/news/Fedstorenews', publisher: '雅婷智慧', date: '2026-11-25', accessDate: '2026-12-20' },
    { title: 'tw_press 第4頁', url: 'https://www.ailabs.tw/zh/category/tw_press/page/4/', publisher: '台灣人工智慧實驗室', accessDate: '2026-12-20' },
    { title: '雅婷逐字稿 介紹、功能、價格與優缺點評測', url: 'https://www.theai.tw/tools/yating', publisher: 'TheAI學院', accessDate: '2026-12-20' },
    { title: '以AI對抗AI！北富銀組金融業防詐聯盟 鷹眼模型精準度飆升67%', url: 'https://inews.setn.com/news/1885270', publisher: '三立新聞網', date: '2026-08-07', accessDate: '2026-12-20' },
    { title: '網路家庭國際資訊股份有限公司113年度年報', url: 'https://corp.pchome.tw/wp-content/uploads/2025/08/113PChome%E5%B9%B4%E5%A0%B1_Final.pdf', publisher: '網路家庭國際資訊股份有限公司', accessDate: '2026-12-20' },
    { title: '人工智慧實驗室報告 揭「藍色天空」選前抹黑手法', url: 'https://www.cna.com.tw/news/aipl/202612040268.aspx', publisher: '中央通訊社', date: '2026-12-04', accessDate: '2026-12-20' },
    { title: '台灣研發主權AI技術架構首度納美國防供應鏈 Taiwan AI Labs宣佈喜訊', url: 'https://newtalk.tw/news/view/2026-06-10/1040523', publisher: 'Newtalk新聞', date: '2026-06-10', accessDate: '2026-12-20' },
  ],
  relatedIds: ['ptt', 'miin', 'artificial-intelligence', 'taiwan', 'ethan-tu', 'fedgpt', 'federated-learning'],
};
