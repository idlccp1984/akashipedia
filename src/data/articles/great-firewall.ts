import { Article } from '../../types';

export const greatFirewallArticle: Article = {
  id: 'great-firewall',
  title: '防火長城',
  category: '科技/網路審查',
  categories: ['科技/網路審查', '政治/中國政治', '社會/言論自由', '歷史/中國當代史', '科技/資訊安全'],
  date: '2026-12-17',
  icon: '🧱',
  excerpt: '防火長城是中國過濾境外網路內容的審查系統，透過域名污染、位址封鎖、關鍵詞過濾等技術阻斷大量境外網站。',
  infobox: {
    title: '防火長城',
    subtitle: '中國網路審查系統',
    rows: [
      { label: '英文名稱', value: 'Great Firewall' },
      { label: '英文縮寫', value: 'GFW' },
      { label: '適用範圍', value: '中國大陸' },
      { label: '相關工程', value: '金盾工程' },
      { label: '主要技術', value: 'DNS污染、IP封鎖、關鍵詞過濾、SNI過濾' },
      { label: '被封網站數', value: '超過10萬個（GreatFire.org，2024年2月）' },
      { label: '網路自由分數', value: '9分（滿分100分，自由之家2025年）' },
      { label: '關鍵人物', value: '方濱興' },
    ],
  },
  markdown: `**防火長城**是中國政府過濾境外網路內容的審查系統，英文稱為 Great Firewall，縮寫為 GFW。防火長城部署在中國連接全球網際網路的閘道與骨幹網路，檢查跨境流量，阻斷政府列入封鎖名單的境外網站、應用程式與通訊協定。中國境內平台同時執行內容刪除、帳號處置、關鍵詞過濾，境外封鎖與境內審查共同組成中國的網路控制體系。

## 名稱

防火長城一詞結合英文 firewall 與中國長城的意象，1997年已經出現在英文刊物對中國網路管制的報導，南華早報回顧稱該詞源自當年《連線》雜誌的文章，之後成為中國網路審查的通稱[^12]。中國政府不使用防火長城作為正式名稱，官方文件使用網路安全、數據跨境安全等用語，境外媒體、研究者、中國網民則廣泛使用防火長城、牆、被牆、翻牆等說法[^12]。

自由之家指出，防火長城一詞狹義上指自動封鎖境外網站與服務的技術系統，廣義上指中國整套網路審查體制，包含法律、平台責任、實名制、內容刪除與使用者處罰[^3]。[[internet-censorship|網路審查]]在[[china|中國]]由多個部門分工執行，國家互聯網信息辦公室負責內容監管，公安部門負責網路治安，電信主管部門負責接入市場與跨境專線管理[^3]。

## 歷史

### 起源

中國在1994年接入國際網際網路，國務院在1996年發布《中華人民共和國計算機信息網絡國際聯網管理暫行規定》，規定國際聯網必須使用國家公用電信網提供的國際出入口信道，單位與個人不得自行建立或使用其他信道進行國際聯網[^19]。這套信道管制把跨境流量集中到少數閘道，為日後的集中過濾留下制度基礎，違規使用其他信道者可被責令停止聯網、警告、罰款[^19]。

### 金盾工程

金盾工程全名為全國公安工作信息化工程，由公安部主導，1998年啟動，2003年11月開始運作，第一期工程在2006年11月16日通過國家驗收[^12]。金盾工程建設公安通訊網路、人口資訊資料庫、治安管理系統，防火長城的境外內容過濾常被視為金盾工程的組成部分，兩者在學術文獻中經常並列討論[^12]。北京郵電大學前校長方濱興在1998年起擔任相關項目總設計師，1999年進入國家計算機網絡應急技術處理協調中心工作，媒體稱他為防火長城之父[^12]。

### 擴張

2009年新疆烏魯木齊發生七五事件後，[[facebook|Facebook]]、Twitter 在中國大陸被封鎖，[[youtube|YouTube]] 在同年起長期無法直接連線[^7]。[[google|Google]] 在2010年把中文搜尋服務遷往香港，2014年起 Google 搜尋、Gmail 等服務在中國大陸全面被封鎖[^7]。Instagram 在2014年被封鎖，WhatsApp、Telegram 等即時通訊服務在2017年前後相繼遭到阻斷[^3]。

2019年4月起，維基百科全部語言版本在中國大陸被封鎖，開放網路干擾觀測組織 OONI 的量測顯示封鎖同時使用 DNS 注入與 SNI 過濾，連不存在的子域名都遭到攔截[^8]。2023年7月上線的 [[threads|Threads]] 在中國大陸無法直接使用，2024年4月蘋果公司把 WhatsApp、Threads、Telegram、Signal 從中國大陸應用商店下架[^1]。

### 近況

研究團隊 GFW Report 在2025年發表報告，發現河南省自2023年8月起運作省級防火牆，封鎖數量在部分時段達到國家級防火長城的十倍，中央社引述報告稱之為牆中牆[^9]。2025年9月外洩的積至公司內部文件顯示，中國企業把防火長城相關的審查技術輸出到巴基斯坦、緬甸等國，自由之家在2025年報告中記錄了這項發現[^16]。

## 技術

### 域名污染

DNS 污染是防火長城最常用的封鎖手段，設備監聽使用者的域名查詢，搶先回傳偽造的位址，讓瀏覽器連向錯誤的伺服器或無法連線的位址[^4]。Citizen Lab 參與的 GFWatch 計畫在2020年4月至12月量測每日平均4億1,100萬個域名，偵測到超過31萬個遭到 DNS 過濾的域名，其中約4萬1,000個屬於規則誤傷的無害域名[^4]。GFWatch 記錄到3,600多個偽造回應使用的位址，許多位址屬於 Facebook、Dropbox、Twitter 等美國企業，偽造紀錄還污染了 Google、Cloudflare 等公共解析服務的快取[^4]。

### 位址封鎖

IP 封鎖直接丟棄前往特定伺服器位址的流量，目標網站即使更換域名，只要位址不變就無法連線，同一位址上的其他網站會一併受影響[^6]。研究者在2014年量測防火長城的 DNS 注入系統，估計封鎖關鍵詞名單約有1萬5,000組，注入設備主要部署在中國邊界的骨幹網路節點[^6]。防火長城採旁路監聽架構，設備複製經過的流量進行檢查，發現違規內容後注入偽造封包切斷連線，原始流量本身不經過審查設備轉送[^6]。

### 關鍵詞過濾

關鍵詞過濾檢查未加密流量中的文字，網址、搜尋詞、網頁內容出現敏感詞彙時，設備注入 TCP 重置封包中斷連線[^5]。Citizen Lab 在2014年記錄 LINE、KakaoTalk 在中國大陸遭到 DNS 竄改與 HTTP 關鍵詞過濾雙重阻斷，Flickr、OneDrive 同期受到 DNS 竄改影響[^5]。加密連線普及後，防火長城改為檢查 TLS 握手階段明文傳輸的伺服器名稱指示 SNI，依域名決定是否切斷連線，OONI 在維基百科封鎖事件中同時量測到這種手法[^8]。

境內平台執行另一層關鍵詞過濾，Citizen Lab 在2020年1月至2月測試微信，發現516組與新冠疫情相關的關鍵詞組合遭到攔截，訊息在伺服器端被扣下，收訊者不會收到通知[^17]。被攔截的內容包含批評政府的言論、疫情傳言、李文亮的相關討論、官方防疫措施的中性轉述[^17]。

### 協定偵測

防火長城持續升級對新協定的檢查能力，2024年4月7日起，系統開始大規模解密 QUIC 連線的初始封包，讀取其中的伺服器名稱，對照獨立的封鎖名單阻斷連線[^13]。研究團隊指出 QUIC 封鎖名單規模約為 DNS 名單的六成，解密運算在流量高峰時會漏放部分連線，顯示系統存在效能上限[^13]。河南省級防火牆使用 SNI 過濾與 HTTP 主機名稱過濾，規則包含 VPN、proxy、free 等字眼，誤封學術、企業、政府網站的情況頻繁發生[^14]。

## 封鎖對象

GreatFire.org 長期從中國大陸境內測試境外網站的可達性，2024年2月統計被封網站超過10萬個，GFWatch 同期識別出超過20萬個被封域名，兩項數字因量測方法不同而有差距[^2]。GreatFire.org 的熱門網站榜單顯示，全球流量前1,000名的網站中約230個在中國大陸被封鎖，Google、Facebook、YouTube 都在封鎖名單前列[^7]。

被封鎖的對象涵蓋搜尋引擎、社群平台、影音服務、即時通訊、新聞媒體、人權組織網站，紐約時報、英國廣播公司、自由亞洲電台等媒體網站長期無法直接連線[^3]。自由之家2025年報告指出，中國國家互聯網信息辦公室在2025年初宣布平台刪除超過100萬條內容，境內刪除與境外封鎖同時進行[^1]。[[teacher-li|李老師不是你老師]]等境外中文資訊帳號在中國大陸無法直接瀏覽，相關內容靠截圖、轉述在境內平台流傳，轉發者面臨刪帖、封號處置[^1]。

敏感詞彙的封鎖範圍隨政治事件擴大，[[winnie-the-pooh|小熊維尼]]的圖片與名稱在2017年後因影射領導人遭到過濾，[[xi-jinping|習近平]]相關的諧音詞、代稱長期列入平台敏感詞庫[^17]。[[white-paper-protests|白紙運動]]期間，境內平台大量刪除抗議相關貼文，境外社群平台成為事件影像的主要傳播管道，防火長城對境外平台的封鎖限制了境內民眾取得這些影像的途徑[^1]。

## 翻牆

翻牆指使用工具繞過防火長城瀏覽被封網站的行為，最常見的工具是 [[vpn|虛擬私人網路]]，流量先加密送往境外伺服器，再由境外伺服器連向目標網站，防火長城只能看到加密連線而無法讀取內容[^15]。代理伺服器、Shadowsocks、Tor 等工具同樣被用於翻牆，防火長城在2021年開始封鎖 Shadowsocks 的代理連線，研究者認為系統已能識別這類工具產生的隨機流量特徵[^15]。

中國政府對翻牆工具採取技術封鎖、行政管制、刑事處罰三種手段，工業和信息化部在2017年1月發布通知，禁止未經電信主管部門批准自行建立或租用專線、VPN 開展跨境經營活動[^10]。中央社報導，2017年7月中國大陸要求電信業者在2018年2月1日前截斷個人用戶的 VPN 接入，企業專線必須登記備查[^11]。蘋果公司在2017年應中國政府要求，從中國大陸應用商店移除 VPN 應用程式，年底前累計移除674個，執行長庫克公開表示公司寧願不移除，但必須遵守經營所在地的法律[^15]。

個人使用未經批准的 VPN 曾受到行政處罰，自由之家記錄2023年8月一名程式設計師因使用未經批准的 VPN 被罰款200元人民幣，約110萬元人民幣的收入被認定為違法所得而沒收[^2]。[[rubao-culture|辱包文化]]、[[ruters|乳透社]]、[[gfwfrog|牆國蛙哈哈]]等境外中文社群內容的受眾有相當比例身在中國大陸，翻牆是這些內容進入境內的主要管道，工具被封鎖時受眾規模隨之縮減[^15]。

## 法律

《中華人民共和國網絡安全法》在2016年11月7日通過，2017年6月1日施行，第一條明定立法目的包含維護網路空間主權，第五十條授權網信部門通知機構採取技術措施阻斷禁止傳播的資訊[^19]。陸委會的分析指出，網絡安全法把防火長城封鎖境外網站、實名制等行之有年的管控措施寫入法律條文[^19]。[[chinese-communist-party|中國共產黨]]提出的網路主權主張認為，各國有權依本國法律管理境內網路，習近平在2014年起多次公開闡述這項主張[^11]。

## 評價

自由之家在2025年《網路自由》報告給中國9分，滿分100分，列為不自由，報告稱中國與緬甸同為全球網路自由環境最差的國家，中國使用者面對的條件十多年來居全球最差[^1]。自由之家認為，防火長城與平台審查、實名制、使用者處罰結合，使當局能大規模刪除異議討論，2025年8月一次長達一小時的連線中斷疑似源自審查系統設定錯誤[^2]。

無國界記者組織在2021年報告中把防火長城列為中國控制資訊的首要工具，秘書長德洛瓦形容中國的審查模式令人生畏，理由是當局同時握有龐大的財政資源、技術資源[^18]。美國貿易代表署在2016年的貿易障礙報告中指出，中國的網路過濾對外國企業構成嚴重貿易障礙，許多被封網站與社會穩定、國家安全無關，中國外交部回應稱各國應尊重他國自主選擇的網路發展道路[^19]。

中國官方對防火長城的評價集中在主權與安全，國家互聯網信息辦公室把跨境過濾描述為阻斷境外有害資訊、防止境外網路攻擊、管控跨境數據傳輸的安全基礎設施[^19]。南華早報指出，防火長城同時扶植了本土網路產業，百度、騰訊、阿里巴巴等企業在境外競爭者被封鎖的市場中成長，封鎖對中國網路經濟的影響持續受到研究者討論[^12]。`,
  sources: [
    { title: 'NEW REPORT: Persistent Authoritarian Repression and Backsliding in Democracies Drive 15th Consecutive Year of Decline in Global Internet Freedom', url: 'https://freedomhouse.org/article/new-report-persistent-authoritarian-repression-and-backsliding-democracies-drive-15th', publisher: 'Freedom House', date: '2025-11-13', accessDate: '2026-12-17' },
    { title: 'China: Country Profile', url: 'https://freedomhouse.org/country/china', publisher: 'Freedom House', accessDate: '2026-12-17' },
    { title: 'China: Freedom on the Net 2017 Country Report', url: 'https://freedomhouse.org/country/china/freedom-net/2017', publisher: 'Freedom House', accessDate: '2026-12-17' },
    { title: 'GFWatch: A Longitudinal Measurement Platform Built to Monitor China’s DNS Censorship at Scale', url: 'https://citizenlab.ca/research/gfwatch-a-longitudinal-measurement-platform-built-to-monitor-chinas-dns-censorship-at-scale/', publisher: 'The Citizen Lab', accessDate: '2026-12-17' },
    { title: 'Asia Chats: LINE and KakaoTalk Disruptions in China', url: 'https://citizenlab.ca/research/line-kakaotalk-disruptions-china/', publisher: 'The Citizen Lab', accessDate: '2026-12-17' },
    { title: 'Towards a Comprehensive Picture of the Great Firewall’s DNS Censorship', url: 'https://www.usenix.org/system/files/conference/foci14/foci14-anonymous.pdf', publisher: 'USENIX', accessDate: '2026-12-17' },
    { title: 'Top sites in mainland China', url: 'https://en.greatfire.org/top-sites-china', publisher: 'GreatFire.org', accessDate: '2026-12-17' },
    { title: 'China is now blocking all language editions of Wikipedia', url: 'https://ooni.org/post/2019-china-wikipedia-blocking/', publisher: 'Open Observatory of Network Interference', date: '2019-05-04', accessDate: '2026-12-17' },
    { title: '研究報告：河南自建網路防火牆標準更嚴 有如牆中牆', url: 'https://www.cna.com.tw/news/acn/202505270273.aspx', publisher: '中央社', date: '2025-05-27', accessDate: '2026-12-17' },
    { title: '陸擬嚴管VPN 網民憂不能翻牆', url: 'https://www.cna.com.tw:443/news/acn/201701230261.aspx', publisher: '中央社', date: '2017-01-23', accessDate: '2026-12-17' },
    { title: '別想翻牆 傳陸下令未來半年切斷VPN', url: 'https://www.cna.com.tw/news/firstnews/201707110069.aspx', publisher: '中央社', date: '2017-07-11', accessDate: '2026-12-17' },
    { title: 'The story of China’s Great Firewall, the world’s most sophisticated censorship system', url: 'https://www.scmp.com/abacus/who-what/what/article/3089836/story-chinas-great-firewall-worlds-most-sophisticated', publisher: 'South China Morning Post', accessDate: '2026-12-17' },
    { title: 'Exposing and Circumventing SNI-based QUIC Censorship of the Great Firewall of China', url: 'https://par.nsf.gov/servlets/purl/10623743', publisher: 'National Science Foundation', accessDate: '2026-12-17' },
    { title: 'A Wall Behind A Wall: Emerging Regional Censorship in China', url: 'https://par.nsf.gov/servlets/purl/10656498', publisher: 'National Science Foundation', accessDate: '2026-12-17' },
    { title: 'Tunnel Vision: Anti-censorship Tools, End-to-End Encryption, and the Fight for a Free and Open Internet', url: 'https://freedomhouse.org/sites/default/files/2025-07/FH-EUI-Tunnel-Vision-VPN.pdf', publisher: 'Freedom House', date: '2025-06-01', accessDate: '2026-12-17' },
    { title: 'As Authoritarians Invest in Online Censorship, Democracies Must Meet the Challenge', url: 'https://freedomhouse.org/article/authoritarians-invest-online-censorship-democracies-must-meet-challenge', publisher: 'Freedom House', date: '2025-11-13', accessDate: '2026-12-17' },
    { title: 'Q&A: Citizen Lab documents Chinese censorship of coronavirus keywords', url: 'https://cpj.org/2020/03/citizen-lab-chinese-censorship-coronavirus/', publisher: 'Committee to Protect Journalists', date: '2020-03-01', accessDate: '2026-12-17' },
    { title: 'International media watchdog digs into the ‘great leap backwards’ of journalism in China', url: 'https://advox.globalvoices.org/2021/12/10/international-media-watchdog-digs-into-the-great-leap-backwards-of-journalism-in-china/', publisher: 'Global Voices Advox', date: '2021-12-10', accessDate: '2026-12-17' },
    { title: '中國大陸「網絡安全法」簡析暨第三屆世界互聯網大會觀察', url: 'http://ws.mac.gov.tw/001/Upload/OldFile/public/Attachment/71517155368.pdf', publisher: '行政院大陸委員會', accessDate: '2026-12-17' },
  ],
  relatedIds: ['china', 'chinese-communist-party', 'xi-jinping', 'teacher-li', 'white-paper-protests', 'rubao-culture'],
};
