import { Article } from '../../types';

export const tiktokArticle: Article = {
  id: 'tiktok',
  title: 'TikTok',
  aliases: ['抖音國際版', '國際版抖音'],
  category: '科技/社群平台',
  categories: ['文化/網路文化', '科技/人工智慧', '政治/兩岸關係'],
  date: '2026-12-25',
  icon: '🎵',
  excerpt: 'TikTok是字節跳動面向中國以外市場的短影音社群平台，以演算法推薦的「為你推薦」動態消息聞名，2021年公司公布全球月活躍用戶逾10億。',
  infobox: {
    title: 'TikTok（抖音國際版）',
    subtitle: '短影音社群平台',
    rows: [
      { label: '推向國際', value: '2017年起，2018年與musical.ly合併' },
      { label: '母公司', value: '字節跳動（ByteDance）' },
      { label: '中國對應產品', value: '抖音', articleId: 'douyin' },
      { label: '全球總部', value: '洛杉磯與新加坡' },
      { label: '月活躍用戶', value: '逾10億（2021年公司公布）' },
      { label: '美國營運', value: '2026年起由TikTok USDS合資公司營運' },
      { label: '台灣狀態', value: '公部門限制使用，民間未全面禁止' },
    ],
  },
  markdown: `**TikTok**是[[china|中國]]科技公司字節跳動（ByteDance）面向中國以外市場的短影音社群平台，台灣常稱「抖音國際版」。使用者可拍攝、發布、觀看與分享短影音，並透過留言、追蹤與直播互動；平台與中國市場的[[douyin|抖音]]介面相近，但帳號、內容與推薦系統分開運作[^1]。TikTok在2021年公布全球月活躍用戶逾10億，成為[[youtube|YouTube]]、[[threads|Threads]]等平台相繼推出短影音功能時的主要競爭對象之一[^2]。

## 歷史與字節跳動

字節跳動2012年在北京創立，以演算法推薦新聞的今日頭條起家，2016年在中國推出抖音，把推薦系統套用到全螢幕直式短影音[^1]。2017年，字節跳動收購以對嘴與音樂短片走紅的musical.ly，2018年8月將兩者合併並統一使用TikTok名稱，把musical.ly在美國與歐洲的年輕用戶帶入新平台[^1]。TikTok Ltd.總部設於洛杉磯與新加坡，母公司字節跳動的主要營運與領導層則位於中國，這一股權與治理結構日後成為各國監管爭議的核心[^1]。

## 功能與演算法

TikTok的核心是「為你推薦」（For You）動態消息。公司說明，推薦系統綜合使用者互動（按讚、分享、留言、追蹤與自製內容）、影片資訊（說明文字、聲音與主題標籤）以及裝置與帳號設定（語言、國家與裝置類型）等因素排序影片；看完一支較長影片等強訊號的權重，高於觀看者與創作者同國等弱訊號，公司並稱追蹤者人數本身不是直接排序因素[^3]。這使新帳號與素人創作者有機會被大量陌生觀眾看見，也催生舞蹈挑戰、熱門歌曲與迷因的快速擴散，[[virtual-youtuber|虛擬YouTuber]]等創作者亦把TikTok用作宣傳與直播引流管道。批評者則指出，高度個人化的推薦可能形成資訊同溫層與成癮性使用，相關風險已成為歐盟調查的對象[^5]。

## 全球擴張

合併musical.ly後，TikTok在東南亞、美國、歐洲與拉丁美洲快速成長，2021年9月公司宣布全球每月有逾10億人使用該平台[^2]。短影音格式改變了音樂宣傳、新聞呈現與電商行銷的方式，傳統社群與影音平台紛紛推出類似的全螢幕直式動態消息。對創作者而言，TikTok降低了被看見的門檻：不需先累積訂閱者，一支影片也可能因完播率與分享數被推薦給大量陌生觀眾，許多歌手、喜劇演員與知識型創作者因此先在平台走紅，再把流量導向其他平台或實體活動[^2][^3]。對一般使用者而言，平台同時是娛樂、搜尋與新聞入口，年輕族群常以關鍵字搜尋餐廳、產品心得與時事解說，取代傳統搜尋引擎的部分功能。這種「以興趣而非社交關係為中心」的分發方式，正是TikTok與以追蹤關係為主的社群平台最大的差異，也是其推薦演算法備受關注與爭議的原因[^3]。與此同時，平台的中國母公司背景使其在多國面臨資料安全與內容審查的質疑，擴張與監管壓力幾乎同步升高[^1]。

## 各國監管與美國法案

印度政府2020年6月以主權、安全與資料外傳疑慮為由，封鎖包括TikTok在內的59款中國相關應用程式，TikTok自此退出印度市場[^4]。歐盟執委會2024年依《數位服務法》對TikTok展開正式調查，範圍涵蓋兒少保護、廣告透明、研究者資料存取，以及演算法可能造成的行為成癮與「兔子洞效應」[^5]。

美國的爭議最為激烈。國會2024年通過《保護美國人免受外國敵手控制應用程式侵害法》，將字節跳動與TikTok明文列為「外國敵手控制的應用程式」，要求完成合格剝離，否則應用程式商店與網路代管服務不得在美國分發、維護或更新該程式[^6]。支持立法者主張，中國法律可能迫使字節跳動交出美國用戶資料，或透過演算法影響輿論；TikTok與字節跳動則否認曾與中國政府分享美國用戶資料，並指出其美國用戶流量自2022年起已全數導向甲骨文（Oracle）雲端基礎設施，另設美國資料安全部門管理[^1][^8]。TikTok與部分創作者以言論自由為由提告，美國最高法院2025年1月17日判決該法不違反憲法第一修正案，理由是國會對資料蒐集的國安疑慮有充分依據，且剝離要求並非針對特定言論內容[^7]。其後經行政命令延後執法與談判，TikTok USDS合資公司於2026年1月成立，負責美國用戶資料、演算法與內容審核，甲骨文、銀湖資本與MGX各持股15%，字節跳動保留19.9%股權[^9]。批評者仍質疑此安排是否完全切斷母公司影響，支持者則認為多數美方持股與資料在地化已回應國安疑慮[^9]。

## 台灣使用與討論

台灣民眾使用的是國際版TikTok。國家通訊傳播委員會（NCC）2025年通訊傳播市場報告顯示，47.5%受訪者曾觀看TikTok內容，高於2019年的18.7%；16至25歲族群的觀看比例更由24%升至72.5%，全體受訪者中23.8%擁有TikTok帳號[^12]。政府自2019年行政院公布「各機關對危害國家資通安全產品限制使用原則」起，限制公部門資通設備與場域使用被列為危害國家資通安全產品的軟體，TikTok與抖音均在限制之列；一般民眾與公務人員私人裝置不在該原則的限制範圍內[^10]。2024年起，數位發展部依《詐欺犯罪危害防制條例》把TikTok納入網路廣告平台業者納管，要求提報在台法律代表並落實防詐義務[^11]。

台灣的討論大致分為兩端。監察院2025年的調查報告批評政府對TikTok等平台的國安風險治理與兒少保護過於消極，點名個資蒐集、兒少使用與認知作戰疑慮，要求行政院檢討改進[^13]；部分學者主張若平台構成資安或國安威脅，台灣應比照美國加強管制，即使成效有限也應採取法律對策[^14]。另一方則提醒，全面禁止民間使用涉及言論自由與比例原則，且須有法律授權與技術可行性評估，宜以平台課責、年齡驗證與透明度規範為優先。TikTok方面則強調其與抖音為不同產品、資料中心設於海外，並配合台灣防詐納管提報法律代表[^1][^11]。截至2025年底，台灣維持公部門限制使用、民間未全面禁止下載的狀態，平台治理與言論自由之間的界線，相關爭議仍在持續討論之中。`,
  sources: [
    { title: 'TikTok: Frequently Asked Questions and Issues for Congress（美國國會研究服務處，2024-04-09）', url: 'https://www.congress.gov/crs-product/R48023', publisher: '美國國會研究服務處', date: '2024-04-09', accessDate: '2026-12-25' },
    { title: 'Thanks a billion!（TikTok新聞中心，2021-09-27）', url: 'https://newsroom.tiktok.com/a-billion-users-on-tiktok?lang=en-ZA', publisher: 'TikTok新聞中心', date: '2021-09-27', accessDate: '2026-12-25' },
    { title: 'How TikTok recommends videos #ForYou（TikTok新聞中心，2020-06-18）', url: 'https://newsroom.tiktok.com/how-tiktok-recommends-videos-for-you?ref=siliconnoon.com&lang=en', publisher: 'TikTok新聞中心', date: '2020-06-18', accessDate: '2026-12-25' },
    { title: 'Government bans 59 apps including China-based TikTok, WeChat（The Hindu，2020-06-29）', url: 'https://www.thehindu.com/news/national/govt-bans-59-apps-including-tiktok-wechat/article31947445.ece/amp/', publisher: 'The Hindu', date: '2020-06-29', accessDate: '2026-12-25' },
    { title: 'Commission opens formal proceedings against TikTok under the Digital Services Act（歐盟執委會，2024-02-19）', url: 'https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_24_926/IP_24_926_EN.pdf', publisher: '歐盟執委會', date: '2024-02-19', accessDate: '2026-12-25' },
    { title: 'Text - H.R.7521 - Protecting Americans from Foreign Adversary Controlled Applications Act（美國國會，2024-03-14）', url: 'https://www.congress.gov/bill/118th-congress/house-bill/7521/text', publisher: '美國國會', date: '2024-03-14', accessDate: '2026-12-25' },
    { title: 'TikTok Inc. v. Garland, 604 U.S. 56（美國最高法院，2025-01-17）', url: 'https://www.supremecourt.gov/opinions/24pdf/24-656_ca7d.pdf', publisher: '美國最高法院', date: '2025-01-17', accessDate: '2026-12-25' },
    { title: 'Delivering on our US data governance（TikTok新聞中心，2022-06-17）', url: 'https://newsroom.tiktok.com/delivering-on-our-us-data-governance?lang=en', publisher: 'TikTok新聞中心', date: '2022-06-17', accessDate: '2026-12-25' },
    { title: 'Announcement from the new TikTok USDS Joint Venture LLC（TikTok新聞中心，2026-01-22）', url: 'https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc?lang=en', publisher: 'TikTok新聞中心', date: '2026-01-22', accessDate: '2026-12-25' },
    { title: '各機關對危害國家資通安全產品限制使用原則（數位發展部主管法規，2019-04-18公布）', url: 'https://law.moda.gov.tw/LawContent.aspx?id=FL091047', publisher: '數位發展部', date: '2019-04-18', accessDate: '2026-12-25' },
    { title: '數發部打詐納管TikTok等4業者 限期提報法律代表（中央社，2024-09-16）', url: 'https://www.cna.com.tw/news/afe/202409160234.aspx', publisher: '中央社', date: '2024-09-16', accessDate: '2026-12-25' },
    { title: 'Nearly half of Taiwan population has watched TikTok: NCC report（中央社，2026-01-04，僑務委員會轉載）', url: 'https://www.ocac.gov.tw/OCAC/SubSites/Pages/Detail.aspx?site=d2b36b1b-b2b4-41f5-a4cb-051369861da9&nodeid=2022&pid=82616962', publisher: '中央社', date: '2026-01-04', accessDate: '2026-12-25' },
    { title: '政府對TikTok等社群平臺之國安風險治理及兒少保護消極懈怠，監察院敦促行政院檢討改進（監察院，2025-08-12）', url: 'https://www.cy.gov.tw/News_Content.aspx?n=796&s=34633', publisher: '監察院', date: '2025-08-12', accessDate: '2026-12-25' },
    { title: "Taiwan should follow US' lead on TikTok: academic（Taipei Times，2024-12-15）", url: 'https://www.taipeitimes.com/News/taiwan/archives/2024/12/15/2003828535', publisher: 'Taipei Times', date: '2024-12-15', accessDate: '2026-12-25' },
  ],
  relatedIds: ['douyin', 'china', 'youtube', 'threads', 'virtual-youtuber'],
};
