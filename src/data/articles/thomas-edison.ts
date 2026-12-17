import { Article } from '../../types';

export const thomasEdisonArticle: Article = {
  id: 'thomas-edison',
  title: '湯瑪斯·愛迪生',
  category: '人物/發明家',
  categories: ['人物/發明家', '科技/電力', '歷史/近代史', '經濟/工業', '文化/電影'],
  date: '2026-12-17',
  icon: '💡',
  excerpt: '湯瑪斯·愛迪生是美國發明家與企業家，開發留聲機、實用白熾燈與電力系統，取得1,093項美國專利，1931年在西奧蘭治逝世。',
  infobox: {
    title: '湯瑪斯·愛迪生',
    subtitle: 'Thomas Alva Edison',
    rows: [
      { label: '出生', value: '1847年2月11日，美國俄亥俄州米蘭' },
      { label: '逝世', value: '1931年10月18日，美國紐澤西州西奧蘭治' },
      { label: '國籍', value: '美國' },
      { label: '職業', value: '發明家、企業家' },
      { label: '代表發明', value: '留聲機、白熾燈、電力系統、電影設備' },
      { label: '美國專利', value: '1,093項' },
      { label: '實驗室', value: '門洛帕克、西奧蘭治' },
      { label: '配偶', value: '瑪麗·史迪威、米娜·米勒' },
    ],
  },
  markdown: `**湯瑪斯·愛迪生**是美國發明家與企業家，開發留聲機、實用白熾燈、中央發電與配電系統，推動電力照明進入家庭與商業建築。愛迪生建立團隊式工業研究實驗室，取得1,093項美國專利，事業涵蓋電報、電話、錄音、電影與蓄電池。

## 早年

愛迪生1847年2月11日出生於[[united-states|美國]]俄亥俄州米蘭，1854年隨家人遷往密西根州休倫港，正式學校教育時間短暫，母親南希教他閱讀、寫作與算術[^1]。愛迪生年幼時出現嚴重聽力損失，成因說法包括猩紅熱、乳突炎與耳部感染，聽力問題影響他後來的電報工作與發明方向[^2]。

愛迪生1859年離開學校，在底特律與休倫港之間的鐵路上販賣報紙與糖果，期間學習電報技術，1863年成為電報學徒[^2]。愛迪生在多個城市擔任夜班電報員，熟悉電報設備的運作與缺陷，1869年離開電報員工作，專注發明事業[^3]。

## 電報電話

愛迪生1870年至1875年在紐澤西州紐華克工作，為西方聯盟電報公司與競爭對手開發電報產品，改良多工電報與印字電報技術[^3]。愛迪生首項專利是電動投票記錄器，後來把專利重心放在電報、電話與電力設備，專利分布包括電燈與電力389項、留聲機195項、電報150項、蓄電池141項、電話34項[^3]。

愛迪生1876年研究[[alexander-graham-bell|亞歷山大·葛拉漢·貝爾]]電話系統的弱點，採用電池電流與可變電阻原理，1877年底完成碳鈕送話器，聲音推動振膜改變碳粉壓力與電流強度[^4]。愛迪生1885年開發以烘烤無煙煤顆粒為材料的改良碳送話器，基本設計在電話系統中使用至1980年代數位電話普及前[^4]。

## 留聲機

愛迪生1876年在紐澤西州門洛帕克建立實驗室，雇用機械師、化學家與繪圖員，團隊在1877年完成留聲機[^5]。留聲機以手搖轉筒帶動錫箔，連接振膜的金屬針把聲音刻成凹痕，播放時針尖沿凹痕移動，振膜重現聲音，是首台能錄音並播放聲音的機器[^6]。

錫箔留聲機錄音只能播放少數次，愛迪生轉向電燈研究，1880年代末期改用蠟筒並持續改良音質，留聲機才具備商業價值[^7]。史密森尼國家美國歷史博物館收藏約400件早期錄音，紀錄愛迪生、貝爾與柏林納等發明者競逐錄音技術的過程[^7]。

## 電燈系統

愛迪生1878年秋天與門洛帕克團隊投入白熾燈研究，目標是取代煤氣燈的家庭照明，團隊同時開發發電機、電線、開關與保險絲，構成完整電力系統[^5]。1879年10月，碳化棉線燈絲在真空燈泡中發光超過13小時，後來碳化竹絲燈絲壽命超過1,200小時，竹材來自[[japan|日本]]京都附近八幡地區[^8]。

愛迪生不是首位製作白熾燈的人，英國發明家約瑟夫·史旺等人早已製作電燈，愛迪生團隊的成果是壽命夠長、成本可行的實用燈泡與配電系統[^9]。1882年9月4日，愛迪生在紐約珍珠街開設美國首座白熾照明商業中央發電站，以銅線把電力送入周邊建築，開啟城市電力供應時代[^5]。

愛迪生的低壓直流系統傳輸距離有限，喬治·西屋推廣的交流電可透過變壓器升壓遠距離傳輸，[[nikola-tesla|尼古拉·特斯拉]]的交流感應馬達1888年授權西屋使用，交流系統逐漸取得優勢[^10]。愛迪生公司1888年發行小冊子警告高壓交流電危險，工程師哈羅德·布朗在愛迪生實驗室協助下公開以交流電電死動物，電流戰爭成為電力產業競爭的著名事件[^10]。

1889年多家愛迪生電力公司合併為愛迪生通用電氣，1892年與湯姆森休士頓合併成立[[general-electric|通用電氣]]，交流電成為電力系統主流[^3]。

愛迪生電力事業的專利訴訟持續多年，1891年法院判決確認愛迪生電燈專利的優先地位，競爭對手被迫取得授權或退出市場[^3]。珍珠街電站的模式擴散至美國與歐洲城市，倫敦霍爾本高架橋電站1882年啟用，愛迪生公司把發電、配電、計量與收費整合為公用事業經營模式，電力供應從實驗展示轉為日常服務[^14]。

## 電影

愛迪生實驗室在威廉·甘迺迪·勞瑞·迪克森主導實驗下開發活動電影攝影機與活動電影放映機，攝影機記錄連續影像，放映機供單人透過窺孔觀看膠片[^11]。愛迪生1889年申請活動電影攝影機專利，設備以齒輪帶動打孔賽璐珞膠片，1893年建立黑瑪麗亞攝影棚拍攝短片[^11]。

愛迪生公司製作的影片包括1903年《火車大劫案》，早期電影膠片現藏於美國國會圖書館[^11]。愛迪生1913年推出活動電影留聲機，結合電影放映與留聲機播放，嘗試製作有聲電影[^11]。

## 西奧蘭治

愛迪生1887年在紐澤西州西奧蘭治建立大型實驗室，規模約為門洛帕克實驗室的10倍，團隊在當地改良留聲機、開發電影設備與鹼性蓄電池[^12]。愛迪生在西奧蘭治取得約一半專利，實驗室旁的工廠把原型轉為量產商品，銷往世界各地[^12]。

愛迪生1900年起投入蓄電池研究，目標是取代沉重且壽命短的鉛酸電池，團隊經過約10年實驗推出鎳鐵鹼性蓄電池[^13]。電動車衰退後，愛迪生蓄電池轉用於礦業、鐵路與工業設備，部分電池使用壽命長達一代人[^13]。

## 逝世

愛迪生1931年10月18日在西奧蘭治家中逝世，享年84歲，工作至生命晚期[^1]。西奧蘭治實驗室與愛迪生住所格倫蒙特現由美國國家公園管理局保存，1962年設立愛迪生國家歷史遺址，2009年改為湯瑪斯·愛迪生國家歷史公園[^12]。

愛迪生晚年與[[henry-ford|亨利·福特]]保持友誼，福特在密西根州迪爾伯恩的綠野村重建門洛帕克實驗室，1929年舉行電燈發明50週年紀念活動，愛迪生親自出席[^12]。愛迪生實驗室保存的筆記、信件與商業文件數量龐大，羅格斯大學愛迪生文件計畫持續整理出版，成為研究19世紀發明與產業史的重要檔案[^4]。

愛迪生的歷史評價集中於團隊發明模式與商業化能力，門洛帕克與西奧蘭治實驗室把科學研究、工程試作、專利申請與製造銷售結合，成為現代工業研究實驗室的早期範例[^14]。[[bill-gates|比爾·蓋茲]]創辦的[[microsoft|微軟]]與愛迪生公司同屬美國科技產業譜系，兩人事業相隔一個世紀，產品分別改變照明、通訊與個人運算的生活型態[^3]。`,
  sources: [
    { title: 'A Brief Biography of Thomas Edison', url: 'https://www.nps.gov/edis/learn/kidsyouth/a-brief-biography-of-thomas-edison.htm?links=false', publisher: 'U.S. National Park Service', accessDate: '2026-12-17' },
    { title: 'Thomas Edison | Biography, Early Life, Inventions, & Facts', url: 'https://mendel-qa.dev-ext.britannica.com/biography/Thomas-Edison', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-17' },
    { title: 'Thomas Edison: Facts, House & Inventions', url: 'https://www.history.com/articles/thomas-edison', publisher: 'HISTORY', accessDate: '2026-12-17' },
    { title: 'Telephone Transmitter', url: 'https://edison.rutgers.edu/component/content/article/telephone-transmitter?Itemid=101&catid=91', publisher: 'Thomas A. Edison Papers, Rutgers University', accessDate: '2026-12-17' },
    { title: 'Thomas Edison Biography: 1847-1882: Birth to Pearl Street', url: 'https://www.nps.gov/people/thomas-edison-biography-1847-1882-birth-to-pearl-street.htm', publisher: 'U.S. National Park Service', accessDate: '2026-12-17' },
    { title: 'Edison Tin Foil Phonograph', url: 'https://www.si.edu/object/nmah_855475', publisher: 'Smithsonian Institution', accessDate: '2026-12-17' },
    { title: 'Early Sound Recording Collection and Sound Recovery Project', url: 'https://www.si.edu/newsdesk/factsheets/early-sound-recording-collection-and-sound-recovery-project', publisher: 'Smithsonian Institution', date: '2011-12-14', accessDate: '2026-12-17' },
    { title: 'Lighting A Revolution: Script for 19th Century Invention', url: 'https://americanhistory.si.edu/lighting/scripts/s19b.htm', publisher: 'Smithsonian National Museum of American History', accessDate: '2026-12-17' },
    { title: 'Frequently Asked Questions', url: 'https://www.nps.gov/edis/faqs.htm', publisher: 'U.S. National Park Service', accessDate: '2026-12-17' },
    { title: 'Edison and Tesla Current War ushered in the electric age', url: 'https://www.nationalgeographic.com/history/history-magazine/article/edison-tesla-current-war-ushered-electric-age', publisher: 'National Geographic', accessDate: '2026-12-17' },
    { title: 'How Thomas Edison Helped Invent the Motion Picture Industry', url: 'https://www.ge.com/news/reports/cat-videos-from-the-dog-house-how-thomas-edison-helped-invent-the-motion-picture-industry', publisher: 'GE Reports', accessDate: '2026-12-17' },
    { title: 'Accessibility - Thomas Edison National Historical Park', url: 'https://www.nps.gov/edis/planyourvisit/accessibility.htm', publisher: 'U.S. National Park Service', accessDate: '2026-12-17' },
    { title: 'NPS Historical Handbook: Beehives of Invention', url: 'https://npshistory.com/handbooks/historical/edis/ediscg.htm', publisher: 'U.S. National Park Service', accessDate: '2026-12-17' },
    { title: 'The Invention Factory: Thomas Edison Laboratories', url: 'https://www.nps.gov/teachers/classrooms/25edison.htm', publisher: 'U.S. National Park Service', accessDate: '2026-12-17' },
  ],
  relatedIds: ['united-states', 'bill-gates'],
};
