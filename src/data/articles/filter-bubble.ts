import { Article } from '../../types';

export const filterBubbleArticle: Article = {
  id: 'filter-bubble',
  title: '過濾氣泡',
  category: '科技/網際網路',
  categories: ['科技/網際網路', '社會/媒體研究', '政治/民主政治', '科技/演算法', '社會/網路文化'],
  date: '2026-12-20',
  icon: '🫧',
  excerpt: '過濾氣泡是Eli Pariser在2011年提出的概念，指個人化演算法替每位用戶構築專屬資訊環境；實證研究對氣泡的存在程度與極化效果結論分歧。',
  infobox: {
    title: '過濾氣泡',
    subtitle: 'Filter Bubble',
    rows: [
      { label: '英文名稱', value: 'Filter Bubble' },
      { label: '提出者', value: 'Eli Pariser' },
      { label: '提出年份', value: '2011年' },
      { label: '代表著作', value: '《The Filter Bubble》' },
      { label: '相關概念', value: '同溫層、資訊繭房、選擇性接觸' },
      { label: '主要場域', value: '搜尋引擎、社群媒體、推薦系統' },
      { label: '學界狀態', value: '實證結論分歧' },
    ],
  },
  markdown: `**過濾氣泡**是描述個人化資訊環境的概念，指搜尋引擎、社群媒體、推薦系統依用戶行為篩選內容，使每位用戶看到的資訊彼此不同。美國網路運動者Eli Pariser在2011年出版《The Filter Bubble: What the Internet Is Hiding from You》，同年在TED演講推廣這個詞。學界實證研究對過濾氣泡的存在程度、政治極化效果結論分歧。

## 起源

Pariser在書中以2010年墨西哥灣漏油事件為例，兩位背景相近的朋友搜尋「BP」，看到的結果截然不同，他把差異歸因於[[google|Google]]的個人化排序[^1]。Pariser在2011年3月TED演講定義過濾氣泡為「你住在裡面的個人專屬資訊宇宙」，用戶不決定什麼進入氣泡，也看不到被刪掉的內容[^2]。TED官網演講簡介指出，網路公司依個人口味調整服務，用戶可能困在氣泡中，接觸不到挑戰或拓寬世界觀的資訊，Pariser認為這對用戶、民主都不利[^2]。

Pariser自述察覺過程來自[[facebook|Facebook]]動態消息，他刻意追蹤保守派朋友，某天發現保守派貼文消失，平台未經詢問就把這些內容編輯掉[^3]。書評指出，《The Filter Bubble》定位為消費者倡議作品，不是嚴格學術著作，材料來自Google工程師、人機互動學者、隱私倡議者、法律專家的訪談[^4]。

## 機制

過濾氣泡的機制包含行為訊號收集、個人化排序、回饋迴圈三部分。Pariser指出Google用57種訊號調整搜尋結果，包括裝置、位置、搜尋紀錄、瀏覽器、點擊頻率，兩位用戶輸入同一查詢，結果可能完全不同[^3]。用戶傾向點擊符合既有觀點的內容，系統從點擊學習並推送更多同類內容，環境反過來強化原有偏好[^1]。

學者Zuiderveen Borgesius等人區分兩種個人化：自我選擇個人化由用戶主動挑選內容來源，預先選擇個人化由[[algorithm|演算法]]替用戶挑選，用戶未必察覺[^5]。過濾氣泡通常指後者，[[echo-chamber|同溫層]]則強調用戶主動與同好互動、重複強化信念，兩個概念常被一起討論[^1]。

法學者Cass Sunstein從2001年《Republic.com》起提出同溫層、Daily Me概念，主張個人化資訊消費削弱公民共享的資訊基礎，2017年《#Republic》把論點更新到社群媒體時代[^6]。傳播學者Axel Bruns回顧指出，同溫層概念建立在Nicholas Negroponte 1990年代中期的Daily Me構想上，Sunstein採取悲觀解讀，擔心社會碎片化[^7]。

## 實證

### 支持證據

Flaxman、Goel、Rao在2016年分析5萬名美國活躍網路新聞讀者的瀏覽紀錄，發現社群網路、搜尋引擎與用戶間意識形態距離增加有關，意見類文章的隔離程度高於描述性新聞[^8]。同一研究同時發現，社群、搜尋管道也增加用戶接觸較不偏好立場內容的機會，多數新聞消費仍來自直接造訪主流媒體首頁，整體效果幅度不大[^8]。

Nyhan等人2023年在《Nature》發表2020年美國全體活躍成年Facebook用戶數據，同溫層來源內容占用戶所見多數，中位數用戶50.4%內容來自立場相近來源，跨立場來源占14.7%[^9]。研究同時指出，政治、新聞內容只占整體接觸一小部分，中位數分別為6.9%、6.7%，極端同溫層並不普遍[^9]。

### 反駁證據

Bakshy、Messing、Adamic在2015年《Science》研究1,010萬名美國Facebook用戶，發現平均23%的朋友持相反政治立場，朋友分享的硬新聞29.5%跨越意識形態界線，動態消息呈現的跨立場比例為28.5%[^10]。研究結論指出，朋友組成、用戶點擊選擇對接觸多樣性的影響大於動態消息排序演算法，演算法只小幅降低跨立場接觸[^10]。

Gentzkow、Shapiro在2011年測量意識形態隔離，發現網路新聞消費隔離程度絕對值偏低，高於多數線下新聞消費，顯著低於鄰居、同事、家人等面對面互動，且沒有證據顯示網路逐年更隔離[^11]。

Zuiderveen Borgesius等人在2016年綜述實證文獻，結論是當時幾乎沒有實證證據支持對過濾氣泡的強烈憂慮，個人化技術進步、個人化新聞成為主要資訊來源時，民主問題才可能浮現[^5]。Bruns在2019年回顧指出，搜尋、社群媒體用戶的媒體飲食偏向中間派，多樣性高於非用戶，過濾氣泡、同溫層缺乏實證支持，概念流行反而轉移學界注意力[^1]。

Dubois、Blank在2018年調查2,000名英國成年網路用戶，發現政治興趣高、媒體飲食多樣的人傾向避開同溫層，只有約8%人口同時政治興趣低、媒體多樣性低，屬於高風險群體[^12]。兩位作者主張，單一媒體研究、狹窄定義測量忽略多媒體環境，結論容易高估同溫層威脅[^12]。

### 實驗證據

Nyhan等人在2020年美國總統大選期間進行田野實驗，23,377名Facebook用戶接觸同溫層內容的比例被降低約三分之一，跨立場接觸增加、不文明語言減少，八項預先註冊態度指標沒有可測量變化，包括情感極化、意識形態極端程度、候選人評價、錯誤主張信念[^9]。作者結論指出，同溫層接觸普遍存在，降低其比例沒有同步降低信念、態度極化[^9]。

## 治理

歐盟《數位服務法》第38條規定，超大型線上平台、超大型搜尋引擎使用推薦系統時，每個推薦系統至少提供一個不以用戶側寫為基礎的選項[^13]。第27條要求平台以淺白語言說明推薦系統主要參數，並提供用戶修改參數的功能[^14]。法規不要求全面停止個人化，義務重點在透明度、用戶選擇權[^13][^14]。

[[threads|Threads]]、[[youtube|YouTube]]等平台的推薦動態消息屬於個人化排序場域，用戶主動追蹤、搜尋、點擊行為同時影響所見內容，平台排序、用戶選擇的相對作用是實證爭議核心[^10]。[[artificial-intelligence|人工智慧]]推薦系統普及後，個人化程度提高，Zuiderveen Borgesius等人2016年提醒的條件逐步接近，學界持續以行為數據、田野實驗檢驗氣泡效應[^5][^9]。

## 評價

Pariser主張過濾氣泡不可見、非用戶選擇、每人獨有，三個特性使它不同於傳統編輯篩選[^3]。Bruns主張過濾氣泡、同溫層是定義模糊的隱喻，流行源自2016年英國脫歐公投、美國總統大選後的道德恐慌，概念把政治極化歸咎於平台技術，遮蔽更根本的社會、政治分歧[^7]。Flaxman等人主張證據支持辯論雙方，社群、搜尋同時提高隔離、增加跨立場接觸，效果幅度有限[^8]。

學界共識較接近三點：個人化排序確實改變每位用戶在[[social-media|社群媒體]]所見內容；同溫層接觸在社群平台普遍存在；降低同溫層接觸未在大型實驗中改變態度極化[^9][^10]。過濾氣泡作為描述個人化資訊環境的詞彙持續流行，作為極化成因的解釋力仍受實證挑戰[^1][^5]。`,
  sources: [
    { title: 'Filter bubble', author: 'Axel Bruns', url: 'https://pdfs.semanticscholar.org/2a82/be0a18b5742794f3c5785719e1f709639110.pdf', publisher: 'Internet Policy Review', date: '2019-11-29', accessDate: '2026-12-20' },
    { title: 'Beware online filter bubbles', author: 'Eli Pariser', url: 'https://www.ted.com/talks/eli_pariser_beware_online_filter_bubbles?flush=1795820299', publisher: 'TED', date: '2011-05-02', accessDate: '2026-12-20' },
    { title: 'Is your filter bubble transparent?', url: 'https://opensource.com/life/11/7/your-filter-bubble-transparent?sc_cid=70160000000IDmjAAG', publisher: 'Opensource.com', accessDate: '2026-12-20' },
    { title: 'Review: The Filter Bubble: What the Internet is Hiding from You by Eli Pariser', author: 'Mark Gregory Samuels', url: 'https://escholarship.org/content/qt8w7105jp/qt8w7105jp.pdf?t', publisher: 'InterActions: UCLA Journal of Education and Information Studies', date: '2012', accessDate: '2026-12-20' },
    { title: 'Should we worry about filter bubbles?', author: 'Frederik J. Zuiderveen Borgesius等人', url: 'https://doi.org/10.14763%2F2016.1.401', publisher: 'Internet Policy Review', date: '2016-03-31', accessDate: '2026-12-20' },
    { title: 'Cass R. Sunstein (2017), #Republic: Divided Democracy in the Age of Social Media', url: 'https://warwick.ac.uk/archive/iatl/sandbox/reinvention-copy/issues/volume11issue2/allen-and-kaapa/', publisher: 'Reinvention: an International Journal of Undergraduate Research', date: '2018', accessDate: '2026-12-20' },
    { title: 'Echo chambers? Filter bubbles? The misleading metaphors that obscure the real problem', author: 'Axel Bruns', url: 'https://www.researchgate.net/publication/353806230_Echo_chambers_Filter_bubbles_The_misleading_metaphors_that_obscure_the_real_problem', publisher: 'Routledge', accessDate: '2026-12-20' },
    { title: 'Filter Bubbles, Echo Chambers, and Online News Consumption', author: 'Seth Flaxman、Sharad Goel、Justin M. Rao', url: 'https://5harad.com/papers/bubbles.pdf', publisher: 'Public Opinion Quarterly', date: '2016', accessDate: '2026-12-20' },
    { title: 'Like-minded sources on Facebook are prevalent but not polarizing', author: 'Brendan Nyhan等人', url: 'https://link.springer.com/content/pdf/10.1038/s41586-023-06297-w.pdf', publisher: 'Nature', date: '2023-07-27', accessDate: '2026-12-20' },
    { title: 'Exposure to Diverse Information on Facebook', url: 'https://research.facebook.com/blog/2015/5/exposure-to-diverse-information-on-facebook-2/', publisher: 'Meta Research', date: '2015-05', accessDate: '2026-12-20' },
    { title: 'Ideological Segregation Online and Offline', author: 'Matthew Gentzkow、Jesse M. Shapiro', url: 'https://EconPapers.repec.org/RePEc:oup:qjecon:v:126:y:2011:i:4:p:1799-1839', publisher: 'The Quarterly Journal of Economics', date: '2011', accessDate: '2026-12-20' },
    { title: 'The echo chamber is overstated: the moderating effect of political interest and diverse media', author: 'Elizabeth Dubois、Grant Blank', url: 'https://www.tandfonline.com/doi/abs/10.1080/1369118X.2018.1428656', publisher: 'Information, Communication & Society', date: '2018-01-29', accessDate: '2026-12-20' },
    { title: 'Digital Services Act | Article 38 - Recommender systems', url: 'https://www.digitalacts.eu/regulation/digital-service-act/article/38/recommender-systems', publisher: 'Digital Acts', accessDate: '2026-12-20' },
    { title: 'Self-determination through explanation: transparency requirements for recommender systems set by the Digital Services Act', author: 'Matteo Fabbri', url: 'https://dl.acm.org/doi/fullHtml/10.1145/3600211.3604717', publisher: 'ACM', date: '2023', accessDate: '2026-12-20' },
  ],
  relatedIds: ['threads', 'youtube'],
};
