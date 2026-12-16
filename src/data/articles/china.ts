import { Article } from '../../types';

export const chinaArticle: Article = {
  id: 'china',
  title: '中國',
  category: '地理/國家',
  categories: ['地理/國家', '政治/東亞政治', '歷史/東亞史', '經濟/世界經濟', '文化/中華文化', '社會/人口'],
  date: '2026-12-17',
  icon: '🐼',
  excerpt: '中國是位於東亞的國家，正式名稱為中華人民共和國，首都為北京，2025年末人口14億489萬人，2025年國內生產總值140兆1,879億元人民幣。',
  infobox: {
    title: '中國',
    subtitle: '中華人民共和國',
    rows: [
      { label: '正式名稱', value: '中華人民共和國' },
      { label: '首都', value: '北京' },
      { label: '國家主席', value: '習近平' },
      { label: '國務院總理', value: '李強' },
      { label: '國家通用語言文字', value: '普通話、規範漢字' },
      { label: '面積', value: '約960萬平方公里' },
      { label: '人口', value: '14億489萬人（2025年末）' },
      { label: '國內生產總值', value: '140兆1,879億元人民幣（2025年）' },
      { label: '貨幣', value: '人民幣' },
      { label: '時區', value: 'UTC+8（北京時間）' },
      { label: '建國日期', value: '1949年10月1日' },
    ],
  },
  markdown: `**中國**是位於東亞的國家，正式名稱為中華人民共和國，首都為北京。中國陸地面積約960萬平方公里，2025年末人口為14億489萬人，人口規模居世界第二。中國由中國共產黨領導，政治制度以人民代表大會制度為核心，經濟規模居世界第二。

## 地理

中國位於亞洲東部、太平洋西岸，陸地總面積約960萬平方公里，海域總面積約473萬平方公里，陸地邊界長約2.2萬公里，大陸海岸線長約1.8萬公里[^1]。中國陸地鄰國有14個，包括北韓、俄羅斯、蒙古、哈薩克、吉爾吉斯、塔吉克、阿富汗、巴基斯坦、印度、尼泊爾、不丹、緬甸、寮國、越南[^2]。大英百科全書列出的中國總面積為9,572,900平方公里，面積數字因陸地、水域計算範圍不同而有差異[^2]。

中國地形西高東低，西部有青藏高原、塔里木盆地、戈壁沙漠，東部有華北平原、長江中下游平原、東北平原[^2]。長江全長約6,300公里，是中國最長的河流，黃河全長約5,464公里，兩條河流都發源於青藏高原[^2]。位於中國、尼泊爾邊界的珠穆朗瑪峰海拔8,848.86公尺，是世界最高峰[^2]。

中國氣候類型多樣，南部屬熱帶、亞熱帶氣候，中部屬溫帶氣候，北部屬寒溫帶氣候，西北內陸屬乾旱、半乾旱氣候[^2]。東部地區受東亞季風影響，夏季高溫多雨，冬季寒冷乾燥，降雨量由東南沿海向西北內陸遞減[^2]。

## 歷史

### 古代

商朝留下了中國最早的成熟文字紀錄甲骨文，周朝在公元前11世紀取代商朝，統治延續到公元前3世紀[^3]。秦國在公元前221年統一六國，秦始皇建立中央集權的帝國制度，漢朝在公元前206年建立，統治延續到公元220年[^3]。

隋朝在581年重新統一中國，唐朝在618年至907年統治中國，宋朝在960年建立，1279年被蒙古人建立的元朝取代[^3]。明朝在1368年至1644年統治中國，清朝由滿族人建立，1644年入主北京，統治延續到1912年[^3]。

### 近代

清朝在19世紀面對列強入侵、內部叛亂，國力衰弱，1911年辛亥革命爆發，清朝在1912年滅亡，中華民國成立，孫中山就任臨時大總統[^3]。中華民國時期經歷軍閥割據、國共合作破裂、[[japan|日本]]侵華戰爭，1945年日本投降後，中國共產黨領導的軍隊、[[kuomintang|中國國民黨]]領導的政府之間爆發全面內戰[^3]。

### 現代

中國共產黨在內戰中獲勝，毛澤東在1949年10月1日在北京宣布中華人民共和國成立，中華民國政府退往[[taiwan|台灣]][^3]。中華人民共和國成立後推行土地改革、工業化建設，經歷大躍進、文化大革命等政治運動[^5]。

中國共產黨第十一屆中央委員會第三次全體會議在1978年12月18日至22日舉行，會議決定把黨、國家工作中心轉移到經濟建設，實行改革開放[^5]。改革開放後中國設立經濟特區、引進外資、發展市場經濟，經濟保持長期高速成長[^5]。

中國在1997年7月1日恢復對香港行使主權，設立香港特別行政區，1999年12月20日恢復對澳門行使主權，設立澳門特別行政區[^14]。中國在2001年12月11日成為世界貿易組織第143個會員，加入談判歷時15年[^10]。

## 政治

《中華人民共和國憲法》規定，中華人民共和國是工人階級領導、以工農聯盟為基礎的人民民主專政的社會主義國家，中國共產黨領導是中國特色社會主義最本質的特徵[^4]。全國人民代表大會是最高國家權力機關，行使立法權、監督權，每屆任期五年，每年舉行一次會議[^4]。

國務院是最高國家權力機關的執行機關、最高國家行政機關，由總理領導，對全國人民代表大會負責[^4]。習近平擔任中國共產黨中央委員會總書記、國家主席、中央軍事委員會主席，李強擔任國務院總理[^17]。

## 行政區劃

中國官方劃分34個省級行政區，包括23個省、5個自治區、4個直轄市、2個特別行政區，北京是首都[^1]。23個省包括官方主張的台灣省，實際管轄的省級行政區為22個省、5個自治區、4個直轄市、2個特別行政區，合計33個[^16]。5個自治區是內蒙古自治區、廣西壯族自治區、西藏自治區、寧夏回族自治區、新疆維吾爾自治區，4個直轄市是北京、天津、上海、重慶[^16]。

香港特別行政區、澳門特別行政區依照基本法享有高度自治權，保留原有經濟制度、法律制度，中央人民政府負責外交、國防事務[^14]。

## 外交

聯合國大會在1971年10月25日通過第2758號決議，承認中華人民共和國政府代表是中國在聯合國的唯一合法代表，中華人民共和國是聯合國安全理事會五個常任理事國之一[^15]。

## 經濟

中國2025年國內生產總值為140兆1,879億元人民幣，成長5.0%，人均國內生產總值為99,665元人民幣[^6]。世界銀行以美元計算的中國2025年國內生產總值約19.5兆美元，人均約13,862美元，經濟規模居世界第二，僅次於[[united-states|美國]][^7]。

中國2025年第一產業增加值占國內生產總值6.7%，第二產業占35.6%，第三產業占57.7%[^6]。中國2025年高技術產品出口5兆2,500億元人民幣，電動車、鋰電池、太陽能板出口成長27.1%[^11]。

中國2025年貨物進出口總值45兆4,700億元人民幣，出口26兆9,900億元，進口18兆4,800億元[^11]。中國2024年商品出口3.6兆美元，占全球商品出口14.6%，居世界第一[^18]。

## 人口

中國2025年末人口14億489萬人，比2024年末減少339萬人，城鎮常住人口9億5,380萬人，城鎮化率約67.9%[^6]。中國2025年出生人口792萬人，死亡人口1,131萬人，人口自然成長率為-2.41‰[^6]。統計範圍包括31個省、自治區、直轄市、現役軍人，不包括香港特別行政區、澳門特別行政區、台灣居民、居住在中國的外籍人員[^6]。

2020年第七次全國人口普查顯示，漢族人口12億8,631萬人，占91.11%，各少數民族人口1億2,547萬人，占8.89%[^8]。中國官方承認56個民族，漢族之外有55個少數民族，人口較多的少數民族包括壯族、維吾爾族、回族、苗族、滿族[^8]。

聯合國經濟和社會事務部在2023年4月估計，印度人口在2023年4月達到14億2,577萬人，超過中國，成為世界人口最多的國家，中國退居第二[^9]。

## 文化

### 語言

《中華人民共和國國家通用語言文字法》規定，普通話、規範漢字是國家法定全國通用的語言文字，國家機關、學校、廣播電視以普通話、規範漢字為基本用語用字[^13]。中國各地通行多種漢語方言，包括粵語、吳語、閩語、客家話、湘語、贛語，少數民族地區通行藏語、維吾爾語、蒙古語、壯語等語言[^13]。

### 遺產

聯合國教育、科學及文化組織世界遺產名錄收錄中國61處遺產，包括42處文化遺產、15處自然遺產、4處複合遺產，2026年新增景德鎮手工製瓷業遺址[^12]。中國世界遺產包括長城、北京故宮、秦始皇陵兵馬俑、莫高窟、布達拉宮、杭州西湖、大運河、絲綢之路長安天山廊道路網[^12]。

中國傳統文化以儒家思想為重要根基，道家、佛教思想長期影響社會生活，春節、清明節、端午節、中秋節是重要傳統節日[^3]。`,
  sources: [
    { title: '中國概況', url: 'https://se.china-embassy.gov.cn/sbgk/zggk_123214/', publisher: '中華人民共和國駐瑞典大使館', accessDate: '2026-12-17' },
    { title: 'China', url: 'https://www.britannica.com/place/China', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-17' },
    { title: 'China Summary', url: 'https://www.britannica.com/summary/China', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-17' },
    { title: '中華人民共和國憲法', url: 'http://big5.www.gov.cn/gate/big5/www.gov.cn/guoqing/2018-03/22/content_5276318.htm', publisher: '中國政府網', date: '2018-03-22', accessDate: '2026-12-17' },
    { title: '中華人民共和國大事記（1949年10月－2019年9月）', url: 'http://big5.www.gov.cn/gate/big5/www.gov.cn/xinwen/2019-09/27/content_5434223.htm', publisher: '中國政府網', date: '2019-09-27', accessDate: '2026-12-17' },
    { title: '中華人民共和國2025年國民經濟和社會發展統計公報', url: 'http://big5.www.gov.cn/gate/big5/www.gov.cn/lianbo/202602/content_7059980.htm', publisher: '國家統計局', date: '2026-02-28', accessDate: '2026-12-17' },
    { title: 'GDP (current US$) - China', url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=CN', publisher: 'World Bank', accessDate: '2026-12-17' },
    { title: 'Communiqué of the Seventh National Population Census (No. 2)', url: 'https://www.stats.gov.cn/english/PressRelease/202105/t20210510_1817187.html', publisher: 'National Bureau of Statistics of China', date: '2021-05-11', accessDate: '2026-12-17' },
    { title: 'UN DESA Policy Brief No. 153: India overtakes China as the world’s most populous country', url: 'https://desapublications.un.org/policy-briefs/un-desa-policy-brief-no-153-india-overtakes-china-worlds-most-populous-country', publisher: 'United Nations Department of Economic and Social Affairs', date: '2023-04-24', accessDate: '2026-12-17' },
    { title: 'Accessions: China', url: 'https://www.wto.org/english/thewto_e/acc_e/a1_chine_e.htm', publisher: 'World Trade Organization', accessDate: '2026-12-17' },
    { title: 'SCIO briefing on China’s import and export in 2025', url: 'http://english.scio.gov.cn/pressroom/node_9018308.html', publisher: 'State Council Information Office of China', date: '2026-01-14', accessDate: '2026-12-17' },
    { title: 'China - UNESCO World Heritage Convention', url: 'https://whc.unesco.org/en/statesparties/cn', publisher: 'UNESCO', accessDate: '2026-12-17' },
    { title: '中華人民共和國國家通用語言文字法', url: 'http://www.moe.gov.cn/jyb_sjzl/sjzl_zcfg/zcfg_jyfl/202606/t20260605_1438880.html', publisher: '中華人民共和國教育部', accessDate: '2026-12-17' },
    { title: 'Hong Kong and Macao', url: 'http://www.china.org.cn/english/features/China2005/141960.htm', publisher: 'China Internet Information Center', accessDate: '2026-12-17' },
    { title: 'Where can I find information on the 1971 resolution regarding the representation of China at the UN?', url: 'https://ask.un.org/faq/320138', publisher: 'United Nations', accessDate: '2026-12-17' },
    { title: '我國的行政區劃', url: 'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/pshe/national-geography/national-geography-resource-portal/Info_Sheet_01-administrative_division-chi.pdf', publisher: '香港教育局', accessDate: '2026-12-17' },
    { title: '中共中央國務院舉行春節團拜會 習近平發表講話', url: 'http://big5.www.gov.cn/gate/big5/www.gov.cn/yaowen/liebiao/202602/content_7057993.htm', publisher: '中國政府網', date: '2026-02-14', accessDate: '2026-12-17' },
    { title: 'Statistical Bulletin: World Merchandise Trade 2024', url: 'https://service.mof.gov.tw/public/Data/statistic/bulletin/114/2025_07_WTO.pdf', publisher: '中華民國財政部統計處', date: '2025-04-17', accessDate: '2026-12-17' },
  ],
  relatedIds: [],
};
