import { Article } from '../../types';

export const appleArticle: Article = {
  id: 'apple',
  title: '蘋果公司',
  category: '企業/科技公司',
  categories: ['企業/科技公司', '科技/消費電子', '科技/軟體服務', '美國/矽谷企業'],
  date: '2026-12-17',
  icon: '🍎',
  excerpt: '蘋果公司是總部設於加州庫比蒂諾的美國科技公司，以 iPhone、Mac 和訂閱服務構成硬體、作業系統、應用程式商店互相綁定的產品體系。',
  infobox: {
    title: '蘋果公司',
    rows: [
      { label: '英文名', value: 'Apple Inc.' },
      { label: '創立', value: '1976年4月1日，美國加州洛斯阿爾托斯' },
      { label: '創辦人', value: '史蒂夫·賈伯斯、史蒂夫·沃茲尼亞克、羅納德·韋恩' },
      { label: '總部', value: '美國加州庫比蒂諾' },
      { label: '執行長', value: 'John Ternus（2026年9月1日起）' },
      { label: '執行董事長', value: '提姆·庫克（2026年9月1日起）' },
      { label: '主要產品', value: 'iPhone、Mac、iPad、Apple Watch、AirPods' },
      { label: '主要服務', value: 'App Store、iCloud、Apple Music、Apple TV、Apple Pay' },
      { label: '營收', value: '2026會計年度約4,790億美元' },
      { label: '上市', value: '那斯達克證券交易所，代號 AAPL' },
    ],
  },
  markdown: `**蘋果公司**是美國科技公司，核心競爭力不在單一裝置，而在硬體、作業系統、晶片、應用程式商店、訂閱服務由同一家公司控制的封閉整合模式。蘋果公司1976年以個人電腦起家，2007年靠 iPhone 把營收重心轉向行動裝置，2020年代再靠服務收入墊高利潤率。封閉整合帶來定價權和使用者黏著度，同一套控制手段也成為反壟斷訴訟、歐盟數位市場法裁罰、開發者抽成爭議的共同源頭。

## 歷史

### 創立

1976年4月1日，[[steve-jobs|史蒂夫·賈伯斯]]、史蒂夫·沃茲尼亞克、羅納德·韋恩簽署合夥文件，成立 Apple Computer Company，營運地點在賈伯斯父母位於加州洛斯阿爾托斯的住家[^1]。第一項產品 Apple I 是沃茲尼亞克設計的組裝電路板，買家需自行配備鍵盤、螢幕、電源供應器、機殼[^1]。韋恩持有10%股權，創立約12天後以800美元把股權賣回賈伯斯、沃茲尼亞克，退出合夥[^1]。

1977年4月16日，Apple II 登場，彩色圖形、整合式鍵盤把個人電腦市場從業餘愛好者擴大到家庭、學校、小型企業[^1][^2]。公司同年改組為股份有限公司，1980年公開上市，募資規模在當時[[united-states|美國]]新股市場名列前茅[^2]。早期成功建立蘋果公司的品牌資產：產品面向非工程背景使用者，操作介面本身就是賣點[^2]。

### Macintosh

1983年1月19日，蘋果公司推出 Lisa，售價9,995美元，是首款配備圖形使用者介面、滑鼠的消費級個人電腦，價格過高導致銷量低迷[^1]。1984年1月24日，[[mac|Macintosh]] 上市，售價2,495美元，約為 Lisa 的四分之一，圖形介面、滑鼠進入大眾市場[^1]。Macintosh 的介面設計源頭包含全錄帕羅奧圖研究中心的圖形介面研究，蘋果公司把實驗室概念改造成可量產、可銷售的產品[^2]。

賈伯斯1985年在經營權鬥爭後離開蘋果公司，創辦 NeXT 電腦公司[^2]。1990年代中期，蘋果公司產品線膨脹、作業系統授權策略混亂、市場占有率流失，公司接近破產邊緣[^2]。1997年，蘋果公司收購 NeXT，賈伯斯重返公司掌權，NeXT 的軟體技術後來成為 Mac OS X 的基礎，2001年3月24日 Mac OS X 10.0 正式推出[^1][^2]。

### iMac

賈伯斯回歸後大幅刪減產品線，1998年推出 iMac，一體成型機殼、半透明彩色外殼、取消軟碟機，設計成為產品差異化的主要手段[^2]。iMac 的商業意義在於證明蘋果公司能在個人電腦市場以設計、整合體驗維持溢價，不必加入規格價格戰[^2]。同一時期蘋果公司開設直營零售店，2001年首批 Apple Store 開幕，銷售通路、售後服務、品牌展示收回公司直接控制[^1]。

### iPod

2001年1月，iTunes 音樂軟體推出；2001年10月，第一代 [[ipod|iPod]] 上市，5GB 硬碟容量、售價399美元，主打把1,000首歌放進口袋[^1]。2003年，iTunes Music Store 開張，單曲售價99美分，五大唱片公司授權曲庫上架，合法下載取代盜版檔案分享成為主流音樂消費方式[^1][^2]。iPod、iTunes 的組合把蘋果公司從電腦廠商轉型為消費電子、數位內容分銷公司，為 iPhone 的生態系模式預演了硬體加商店的結構[^2]。

### iPhone

2007年1月9日，賈伯斯在 Macworld 大會發表 [[iphone|iPhone]]，定位為寬螢幕觸控 iPod、行動電話、網際網路通訊裝置三合一，4GB 型號售價499美元、8GB 型號售價599美元[^1]。同場大會上，公司名稱由 Apple Computer, Inc. 改為 Apple Inc.，拿掉 Computer 一詞，反映營收重心離開個人電腦[^2]。iPhone 於2007年6月29日開賣，多點觸控介面取消實體鍵盤，智慧型手機的設計範式從此定型[^1]。

2008年，App Store 開張，第三方開發者透過單一受控管道向 iPhone 使用者販售應用程式，蘋果公司抽取交易金額的一部分[^1]。2010年，[[ipad|iPad]] 上市，開創平板電腦市場區隔[^2]。應用程式商店把 iPhone 從通訊裝置變成平台：使用者買的裝置越多、裝的應用程式越多，轉換到其他作業系統的成本越高[^10]。

### 交接

2011年8月24日，賈伯斯因健康因素辭去執行長職務，轉任董事長，營運長提姆·庫克接任執行長[^13]。2011年10月5日，賈伯斯因胰臟神經內分泌腫瘤併發症逝世，享年56歲[^13]。庫克任內蘋果公司陸續推出 Apple Watch（2015年）、AirPods（2016年），產品線從運算裝置擴展到穿戴裝置、無線耳機，服務收入占比持續上升[^2]。

2026年4月20日，蘋果公司宣布庫克轉任執行董事長，硬體工程資深副總裁 John Ternus 自2026年9月1日起接任執行長，董事會一致通過該項人事安排[^6]。庫克1998年加入蘋果公司，2011年接任執行長，任期15年；Ternus 長期負責硬體工程團隊[^6]。領導交接由內部升任完成，董事會主席 Arthur Levinson 同日轉任首席獨立董事[^6]。

## 產品

### iPhone

iPhone 是蘋果公司最大的營收來源，2025會計年度淨銷售額2,095.86億美元，占公司總營收約50%[^3]。iPhone 採年度更新節奏，機型分為標準版、Pro 版等價格帶，作業系統 iOS 只授權自家裝置使用，不開放其他手機廠商搭載[^10]。美國司法部2024年起訴書指出，iPhone 在美國高階智慧型手機市場占有率超過70%，整體美國智慧型手機市場占有率超過65%[^10]。

### Mac

Mac 產品線包含 MacBook Air、MacBook Pro、iMac、Mac mini、Mac Studio、Mac Pro，2025會計年度淨銷售額337.08億美元[^3]。2020年11月10日，蘋果公司推出首批搭載自研 M1 晶片的 MacBook Air、13吋 MacBook Pro、Mac mini，結束 Mac 使用英特爾處理器的15年歷史[^7]。M1 是蘋果公司首款專為 Mac 設計的系統單晶片，官方宣稱中央處理器速度提升至3.5倍、電池續航力提升至2倍[^7]。自研晶片讓蘋果公司同時控制硬體、作業系統、晶片設計，產品更新節奏不再受英特爾製程延誤牽制[^7]。

### iPad

iPad 2025會計年度淨銷售額280.23億美元，定位介於 iPhone、Mac 之間，作業系統 iPadOS 自 iOS 分支獨立發展[^3]。穿戴裝置、家居產品、配件類別2025會計年度淨銷售額356.86億美元，包含 Apple Watch、AirPods、HomePod、配件產品[^3]。上述類別的戰略功能是擴大裝置安裝基數：每多一台裝置，使用者購買服務、留在生態系內的機率同步提高[^8]。

## 服務

蘋果公司服務類別包含 App Store、廣告、AppleCare 保固、iCloud 雲端儲存、Apple Music、Apple TV、Apple Pay 支付等項目[^3][^8]。2025會計年度服務淨銷售額1,091.58億美元，年成長14%，占總營收約26%，毛利率約75%，遠高於硬體產品約37%的毛利率[^3]。服務收入的結構性優勢在於不隨硬體出貨量波動：裝置賣出後，訂閱、抽成、廣告收入按月或按交易持續流入[^3]。

App Store 標準抽成率為數位商品、服務交易金額的30%，年收入100萬美元以下的小型開發者適用15%優惠費率，自動續訂訂閱在使用者付費滿一年後抽成降為15%[^15]。蘋果公司2026年1月公布，App Store 每週平均使用者超過8.5億人，開發者自2008年以來累計收入超過5,500億美元[^8]。2024年 App Store 生態系促成的開發者帳單、銷售總額達1.3兆美元，蘋果公司表示其中超過90%金額直接流向開發者、不經抽成[^8]。

## 財務

2025會計年度（截至2025年9月27日）蘋果公司總淨銷售額4,161.61億美元，年成長6%，淨利1,120.10億美元[^3][^4]。2026會計年度（截至2026年9月26日）總營收約4,790億美元，第四季單季營收1,145億美元，年成長12%，iPhone、服務雙雙創下該季紀錄[^5]。蘋果公司會計年度以9月最後一個星期六為截止日，財報數字和日曆年統計口徑不同[^3]。

市值門檻方面，蘋果公司2018年8月2日成為首家市值突破1兆美元的美國上市公司，2020年8月19日突破2兆美元，2022年1月3日盤中觸及3兆美元，2025年10月28日突破4兆美元[^12]。2026年7月28日，蘋果公司市值盤中首次突破5兆美元，成為繼[[nvidia|輝達]]之後第二家達到該門檻的公司[^12]。市值規模使蘋果公司股價波動直接牽動美國主要指數基金、退休金帳戶的報酬表現[^12]。

## 供應鏈

蘋果公司不自建大規模組裝廠，iPhone 等產品由鴻海、和碩、緯創等代工廠組裝，晶片由[[tsmc|台積電]]代工製造，顯示器、相機模組、電池來自跨國供應商網絡[^14]。組裝產能長期集中在[[china|中國]]，2022年11月鴻海鄭州廠因防疫封控、薪資承諾爭議爆發勞工抗議，iPhone 14 Pro 系列出貨延誤，集中生產的風險具體化為營收損失[^16]。

2017年起，蘋果公司推動印度組裝 iPhone，鴻海、和碩、塔塔集團陸續在印度設廠，印度製 iPhone 從供應本地市場轉為出口美國市場的主力來源[^14]。越南承接 iPad、Apple Watch、AirPods、Mac 部分組裝產能，形成印度負責 iPhone、越南負責其他產品的分工格局[^14]。產能分散降低單一國家封控、關稅衝擊的暴露程度，關鍵零組件仍大量在中國生產，分散程度有其上限[^14]。

勞工條件是供應鏈的長期爭議點，中國勞工觀察等團體歷年調查指出代工廠存在超時加班、派遣工比例超標、工資結構依賴加班費等問題[^16]。蘋果公司以供應商行為準則、年度稽核、公開報告回應批評，批評者主張稽核模式處理的是合規問題，產品週期造成的訂單波動、代工廠微薄利潤才是工時壓力的源頭[^16]。

## 爭議

### 反壟斷

2024年3月21日，美國司法部聯合16個州檢察長起訴蘋果公司，指控公司以合約限制、封鎖關鍵介面維持 iPhone 壟斷地位，違反休曼法第2條[^10]。起訴書主張蘋果公司限制超級應用程式、雲端串流遊戲、跨平台訊息、第三方智慧手錶、數位錢包等產品的功能，目的在提高使用者轉換平台的成本[^10]。司法部時任部長 Merrick Garland 在記者會上表示，蘋果公司維持壟斷靠的不是讓自家產品更好，而是讓其他產品變差[^10]。

Epic Games 2020年因在 Fortnite 內導入直接付款管道遭 App Store 下架，隨即起訴蘋果公司抽成制度違反反壟斷法[^17]。2021年法院駁回 Epic 大部分反壟斷主張，僅命令蘋果公司允許開發者連結外部付款選項；2025年4月法院認定蘋果公司藐視禁制令，對外部連結交易收取27%佣金的做法違法，禁止蘋果公司對外部購買抽成[^17]。

### 歐盟監管

歐盟數位市場法2024年3月起對蘋果公司等守門人企業生效，要求開放第三方應用程式商店、替代付款系統、開發者向使用者告知外部優惠的權利[^9][^17]。2025年4月23日，歐盟執委會認定蘋果公司違反反引導義務，處以5億歐元罰款，命令移除技術、商業限制，蘋果公司須在60天內完成改善[^9]。歐盟使用者自此可在 iPhone 上安裝替代應用程式市集，iOS 封閉分銷模式在歐盟境內被法規強制打開缺口[^17]。

### 稅務

2016年，歐盟執委會認定愛爾蘭1991年、2007年給予蘋果公司子公司的稅務裁定構成非法國家補助，命令愛爾蘭追討約130億歐元稅款[^11]。2020年歐盟普通法院撤銷執委會決定，2024年9月10日歐盟法院推翻普通法院判決，確認2016年決定有效，愛爾蘭須向蘋果公司追討該筆稅款[^11]。蘋果公司為此在2024會計年度第四季提列約100億美元一次性所得稅費用，案件自此定讞[^11]。

## 評價

《大英百科全書》的公司史條目把蘋果公司的轉折點歸納為三個產品世代：Macintosh 確立圖形介面、iPod 加 iTunes 改寫音樂分銷、iPhone 加 App Store 建立行動平台[^2]。電腦歷史博物館的時間軸敘事強調同一條主線：蘋果公司反覆把實驗室技術轉化為大眾產品，每次轉型都伴隨營收結構的根本改變[^1]。

批評面集中在控制權分配。美國司法部起訴書主張，封閉整合的收益由蘋果公司獨占，成本由開發者、競爭者、消費者承擔，抽成、介面封鎖、預設服務綁定都是同一策略的工具[^10]。蘋果公司在服務業務公開說明中反駁，App Store 生態系促成的交易總額中超過90%未經抽成，平台價值主要流向開發者[^8]。兩種敘事的差距，正是各國監管機關、法院持續審理的核心問題[^9][^10]。
`,
  sources: [
    { title: 'Apple Timeline', url: 'https://computerhistory.org/apple-timeline/', publisher: 'Computer History Museum', accessDate: '2026-12-17' },
    { title: 'History of Apple Inc. and its products', url: 'https://www.britannica.com/summary/Apple-Inc', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-17' },
    { title: 'Apple Inc. Form 10-K for the Fiscal Year Ended September 27, 2025', url: 'https://www.lobbyregister.bundestag.de/media/29/ed/712431/FY25-Statement.pdf', publisher: 'Apple Inc.', date: '2025-10-31', accessDate: '2026-12-17' },
    { title: 'Apple reports fourth quarter results', url: 'https://www.apple.com/newsroom/2025/10/apple-reports-fourth-quarter-results', publisher: 'Apple Newsroom', date: '2025-10-30', accessDate: '2026-12-17' },
    { title: 'Apple reports fourth quarter results', url: 'https://www.apple.com/ee/newsroom/2026/11/apple-reports-fourth-quarter-results/', publisher: 'Apple Newsroom', date: '2026-11-02', accessDate: '2026-12-17' },
    { title: 'Tim Cook to become Apple Executive Chairman, John Ternus to become Apple CEO', url: 'https://www.apple.com/newsroom/2026/04/tim-cook-to-become-apple-executive-chairman-john-ternus-to-become-apple-ceo/', publisher: 'Apple Newsroom', date: '2026-04-20', accessDate: '2026-12-17' },
    { title: 'Introducing the next generation of Mac', url: 'https://www.apple.com/newsroom/2020/11/introducing-the-next-generation-of-mac', publisher: 'Apple Newsroom', date: '2020-11-10', accessDate: '2026-12-17' },
    { title: '2025 marked a record-breaking year for Apple services', url: 'https://www.apple.com/newsroom/2026/01/2025-marked-a-record-breaking-year-for-apple-services', publisher: 'Apple Newsroom', date: '2026-01', accessDate: '2026-12-17' },
    { title: 'Commission finds Apple and [[meta-platforms|Meta]] in breach of the Digital Markets Act', url: 'https://digital-markets-act.ec.europa.eu/commission-finds-apple-and-meta-breach-digital-markets-act-2025-04-23_en', publisher: 'European Commission', date: '2025-04-23', accessDate: '2026-12-17' },
    { title: 'Justice Department Sues Apple for Monopolizing Smartphone Markets', url: 'https://www.justice.gov/archives/opa/gallery/justice-department-sues-apple-monopolizing-smartphone-markets', publisher: 'U.S. Department of Justice', date: '2024-03-21', accessDate: '2026-12-17' },
    { title: 'Tax rulings: the Court of Justice sets aside the judgment of the General Court concerning tax rulings issued by Ireland in favour of Apple', url: 'https://curia.europa.eu/site/upload/docs/application/pdf/2024-09/cp240133en.pdf', publisher: 'Court of Justice of the European Union', date: '2024-09-10', accessDate: '2026-12-17' },
    { title: 'Apple just hit $5 trillion market cap for first time', url: 'https://9to5mac.com/2026/07/28/apple-just-hit-5-trillion-market-cap-for-first-time/', publisher: '9to5Mac', date: '2026-07-28', accessDate: '2026-12-17' },
    { title: 'Steve Jobs Fast Facts', url: 'https://www.cnn.com/us/steve-jobs-fast-facts?cid=external-feeds_iluminar_meta', publisher: 'CNN', accessDate: '2026-12-17' },
    { title: 'New Levies on India add Stress to Apple Tightrope', url: 'https://www.eetimes.com/new-levies-on-india-add-stress-to-apple-tightrope/', publisher: 'EE Times', accessDate: '2026-12-17' },
    { title: 'How App Store fees work (and how to pay less)', url: 'https://www.revenuecat.com/blog/engineering/app-store-fees', publisher: 'RevenueCat', accessDate: '2026-12-17' },
    { title: "Behind China's Economic Miracle: Low Wages, Labour Exploitation and Corporate Profits", url: 'https://janataweekly.org/articles/behind-chinas-economic-miracle-low-wages-labour-exploitation-and-corporate-profits-2-articles', publisher: 'Janata Weekly', accessDate: '2026-12-17' },
    { title: 'App store antitrust explained: the Digital Markets Act, Epic v. Apple and alternative app stores', url: 'https://www.howindustrieswork.com/software-saas/relationships/competition-authorities-app-stores', publisher: 'How Does This Industry Work', accessDate: '2026-12-17' },
  ],
  relatedIds: [],
};
