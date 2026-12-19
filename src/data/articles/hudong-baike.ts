import { Article } from '../../types';

export const hudongBaikeArticle: Article = {
  id: 'hudong-baike',
  title: '大眾百科',
  category: '網路/網路百科全書',
  categories: ['網路/網路百科全書', '科技/網路社群', '文化/英文出版', '教育/參考工具', '社會/知識生產'],
  date: '2026-12-20',
  icon: '🏛️',
  excerpt: '大眾百科是英文網路百科全書Citizendium的中文譯名，由拉里·桑格創辦，採實名編輯與專家審核制度；中文網站互動百科是另一百科，現為字節跳動旗下的抖音百科與快懂百科。',
  infobox: {
    title: '大眾百科',
    subtitle: 'Citizendium',
    rows: [
      { label: '英文名稱', value: 'Citizendium' },
      { label: '創辦人', value: '拉里·桑格' },
      { label: '公開日期', value: '2007年3月25日' },
      { label: '主要語言', value: '英文' },
      { label: '網站', value: 'citizendium.org' },
      { label: '編輯制度', value: '實名註冊，專家審核批准' },
      { label: '條目數量', value: '約16,451篇（2024年）' },
      { label: '批准條目', value: '146篇（2024年）' },
      { label: '目前狀態', value: '低度活躍，網站仍在線' },
      { label: '易混名稱', value: '互動百科現為抖音百科、快懂百科' },
    ],
  },
  markdown: `**大眾百科**是英文網路百科全書Citizendium的中文譯名，由維基百科共同創辦人拉里·桑格創辦，2007年3月25日公開上線。大眾百科要求貢獻者以經核實的真實姓名編輯，學科專家負責審核批准條目。中文網路百科全書互動百科是另一網站，現由字節跳動營運，應用程式內稱抖音百科，電腦網頁端稱快懂百科。

## 名稱

Citizendium由citizen與compendium組合而成，中文譯名包括大眾百科、公民匯編、公民紀要，專案本身沒有官方中文名稱[^1]。大眾百科與互動百科名稱相近，兩者創辦人、語言、營運者、編輯制度均不相同，查閱資料時須分開處理[^1][^5]。[[wikipedia|維基百科]]、[[baidu-baike|百度百科]]、[[grokipedia|Grokipedia]]、[[conservapedia|保守百科]]、[[uncyclopedia|偽基百科]]同屬[[internet|網際網路]]百科全書，各站收錄標準差異明顯[^1]。

## 歷史

### 創立

桑格在2006年9月15日柏林Wizards of OS 4會議宣布Citizendium構想，專案同年10月進入試驗階段，2007年3月25日正式公開[^1]。《Computerworld》在公開前報導，試驗期已有180名專家編輯、800名作者參與，累計撰寫約1,000篇條目[^2]。桑格向《Computerworld》表示，試驗成果顯示社群有機會修正Web 2.0常受批評的濫用問題[^2]。

大眾百科早期曾考慮複製英文維基百科條目作為起點，公開前改為以原創條目為主，容許在標示來源的條件下使用其他維基內容[^1]。桑格在2010年9月22日卸任總編輯，專案章程同月通過，治理轉由民選理事會、管理編輯負責[^1]。

### 衰退

大眾百科活躍貢獻者在2008年第一季後逐步減少，Archive Team把該站列為瀕危保存對象，記錄2020年剩餘用戶曾討論關站、經費可能耗盡的情況[^4]。站方首頁2024年統計列出16,451篇條目，其中可引用條目146篇、發展中條目7,369篇、存根條目7,678篇[^3]。2025年9月站方公告伺服器搬遷停機安排，同時承認新用戶申請處理進度落後，顯示網站仍有人維護，編輯規模維持低檔[^3]。

## 制度

大眾百科要求作者以真實姓名註冊，站方核實身分後才開通帳號，專家編輯須提出資格證明[^1]。一般作者可以撰寫、修訂條目，具備學科資格的編輯負責審核，批准版本經同儕審查後鎖定，後續修改先寫入草稿版本[^1]。桑格主張，具備專業知識且獲社會機制認可的人取得特殊角色後，能為協作專案增加價值[^1]。

大眾百科採中立觀點政策，治理文件規定理事會、編輯、作者的權責，專家權限集中在條目批准與學科爭議裁決[^1]。實名制提高參與門檻，專家審核形成產量瓶頸，兩項設計使條目總量遠低於開放匿名編輯的大型百科[^2][^4]。批評者認為審核速度跟不上知識更新，支持者認為批准版本穩定性較高，兩種評價都指向同一制度取捨[^4]。

## 互動百科

### 起源

互動百科由潘海東在2005年於[[china|中國]]北京創辦，早期使用hoodong.com域名，後改用hudong.com與baike.com[^5][^6]。互動百科開發中文維基軟體HDWiki，2009年9月公司宣布條目323萬篇、文字34.7億字、圖片300萬張、貢獻用戶100萬人[^5]。吉米·威爾斯在2009年訪問北京辦公室，互動百科把2007年註冊的「維基百科」中文商標捐贈維基媒體基金會[^5]。

威爾斯向《中國日報》表示，互動百科屬商業營運，維基百科屬非營利慈善專案，兩者不構成直接競爭關係[^7]。《Network World》報導，HDWiki曾用於約10,000個中文網站與企業內部系統，互動百科收入主要來自廣告與付費支援服務[^6]。多倫多大學公民實驗室在2013年比較中文維基百科、互動百科、百度百科，指出兩家中國百科的訪客與條目量遠高於中文維基百科，內容缺口判讀受政府、企業、用戶多層把關影響[^8]。

### 收購

字節跳動在2019年8月投資810萬元人民幣取得互動百科22.2%股權，成為最大股東，目的在補強今日頭條搜尋的百科內容[^11]。KrAsia報導，字節跳動同月27日買下其餘77.78%股權，完成全資收購[^12]。Pandaily報導，收購完成後字節跳動持有100%股權，創辦團隊與原投資人退出，嚴授出任公司法人代表[^13]。《工商時報》把收購解讀為字節跳動挑戰百度搜尋與百度百科的布局，百科內容成為搜尋競爭的基礎設施[^16]。

### 現名

互動百科在2020年4月30日改稱頭條百科，2021年3月9日電腦網頁端改稱快懂百科，字節跳動在2022年另行推出識典百科[^14]。2024年1月4日識典百科與頭條百科整合，統一品牌為抖音百科，內容進入抖音與今日頭條搜尋結果[^14]。2024年9月26日電腦網頁端恢復快懂百科名稱，應用程式內維持抖音百科名稱，同一內容庫出現兩個對外品牌[^14]。截至2026年12月，互動百科名稱主要保留在營運公司北京互動百科網路技術有限公司名稱中，讀者接觸的產品名是抖音百科與快懂百科[^13][^14]。

## 爭議

中央電視台2017年3·15晚會揭露，繳付4,800元人民幣開通「百科詞條認領」後，可創建先前遭凍結的虛構藥材詞條並發布宣傳內容[^9]。香港01報導，晚會點名互動百科成為虛假廣告放大器，北京執法機構隨即調查，公司當晚承諾全面排查詞條、整改審核流程、重新審核客戶資質[^10]。

2025年5月，北京市海淀區人民法院認定抖音百科抓取百度百科60餘萬條詞條、偽造用戶資訊上傳內容，構成不正當競爭，判賠經濟損失500萬元人民幣與合理開支300萬元人民幣[^15]。騰訊新聞報導，法院認定百科平台對詞條的收集、儲存、編排、管理形成獨立於用戶的競爭性權益，抓取行為產生實質替代效果[^15]。

## 影響

大眾百科證明實名與專家審核可以產出經批准的穩定版本，低參與量同時限制覆蓋範圍，專案成為開放協作與專家把關兩種模式對照的案例[^1][^4]。互動百科的歷程呈現另一路徑，商業百科靠規模與搜尋分發擴張，收購後併入短影音與新聞產品，品牌隨平台策略多次更換[^11][^14]。兩站放在同一條目對照，差異集中在治理、語言、商業模式與現況，名稱相似不代表組織關係[^1][^5]。`,
  sources: [
    { title: 'Citizendium', url: 'https://old.citizendium.org/wiki/index.php?title=Citizendium&oldid=161680', publisher: 'Citizendium', accessDate: '2026-12-20' },
    { title: 'Citizendium launches online encyclopedia', url: 'https://www.computerworld.com/article/1650247/citizendium-launches-online-encyclopedia.html', publisher: 'Computerworld', date: '2007-03-26', accessDate: '2026-12-20' },
    { title: 'Welcome to Citizendium', url: 'https://citizendium.org/wiki/index.php?title=Welcome_to_Citizendium&diff=996391&oldid=984580', publisher: 'Citizendium', accessDate: '2026-12-20' },
    { title: 'Citizendium', url: 'https://wiki.archiveteam.org/index.php/Citizendium', publisher: 'Archive Team', accessDate: '2026-12-20' },
    { title: "Wikimedia Foundation Receives Donation of Wikipedia's Chinese trademark from Hudong.com", url: 'https://en.prnasia.com/releases/global/Wikipedia_Receives_Donation_from_Hudong_com-23539.shtml', publisher: 'PR Newswire Asia', date: '2009-09-23', accessDate: '2026-12-20' },
    { title: "‘Chinese Wikipedia’ offers social networking too", url: 'https://www.networkworld.com/article/781914/data-center-chinese-wikipedia-offers-social-networking-too.html', publisher: 'Network World', accessDate: '2026-12-20' },
    { title: "I don't see Hudong as a competitor: Wiki founder", url: 'http://europe.chinadaily.com.cn/life/2011-02/24/content_12097265.htm', publisher: 'China Daily', date: '2011-02-24', accessDate: '2026-12-20' },
    { title: 'Identifying censorship via a comparison of Wikipedia with Hudong and Baidu Baike', url: 'https://citizenlab.ca/research/a-large-scale-comparison-of-wikipedia-china-with-hudong-and-baidu-baike/', publisher: 'The Citizen Lab', date: '2013-08-28', accessDate: '2026-12-20' },
    { title: '2017年3·15晚會', url: 'https://big5.cctv.com/gate/big5/315.cctv.com/special/2017/index.shtml', publisher: '央視網', accessDate: '2026-12-20' },
    { title: '央視3．15晚會公布「消費黑榜」　Nike、無印、互動百科等被點名', url: 'https://www.hk01.com/%E4%B8%AD%E5%9C%8B/78160/%E5%A4%AE%E8%A6%963-15%E6%99%9A%E6%9C%83%E5%85%AC%E5%B8%83-%E6%B6%88%E8%B2%BB%E9%BB%91%E6%A6%9C-nike-%E7%84%A1%E5%8D%B0-%E4%BA%92%E5%8B%95%E7%99%BE%E7%A7%91%E7%AD%89%E8%A2%AB%E9%BB%9E%E5%90%8D', publisher: '香港01', accessDate: '2026-12-20' },
    { title: 'Bytedance takes on Baidu with investment in Wikipedia-like Hudong Baike', url: 'https://technode.com/2019/08/20/bytedance-takes-on-baidu-with-investment-in-wikipedia-like-hudong-baike/', publisher: 'TechNode', date: '2019-08-20', accessDate: '2026-12-20' },
    { title: 'ByteDance buys local wikipedia Baike.com in escalating rivalry with Baidu', url: 'https://kr-asia.com/bytedance-buys-local-wikipedia-baike-com-in-escalating-rivalry-with-baidu', publisher: 'KrAsia', accessDate: '2026-12-20' },
    { title: 'Acquisition of Baike.com Puts ByteDance on par With Rival Baidu', url: 'https://pandaily.com/acquisition-of-baike-com-puts-bytedance-on-par-with-rival-baidu', publisher: 'Pandaily', date: '2019-09-09', accessDate: '2026-12-20' },
    { title: '不顯眼的「抖音百科」', url: 'https://news.qq.com/rain/a/20240510A06RAX00', publisher: '騰訊新聞', date: '2024-05-10', accessDate: '2026-12-20' },
    { title: '抖音百科「抓取」百度百科60餘萬詞條，被判賠償800萬', url: 'https://news.qq.com/rain/a/20250523A08W9M00', publisher: '騰訊新聞', date: '2025-05-23', accessDate: '2026-12-20' },
    { title: '大陸｜網路交戰 改比內涵', url: 'https://www.ctee.com.tw/news/20190825700001-430706', publisher: '工商時報', date: '2019-08-25', accessDate: '2026-12-20' },
  ],
  relatedIds: ['baidu-baike', 'wikipedia', 'china', 'internet', 'grokipedia', 'conservapedia', 'uncyclopedia'],
};
