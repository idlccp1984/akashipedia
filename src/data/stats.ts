import { StatItem, DidYouKnowItem } from '../types';

export const statsData: StatItem[] = [
  { value: '36,197', label: '台灣面積（平方公里）', articleId: 'taiwan', category: '地理', detail: '本島南北長394公里，東西最寬144公里。' },
  { value: '23,412,899', label: '台灣人口（2024年6月）', articleId: 'taiwan', category: '人口' },
  { value: '1,309', label: 'Taiwan.md收錄條目（2026年12月）', articleId: 'taiwan-md', category: '科技', detail: '13種語言，繁體中文Markdown為核心文本。' },
  { value: '29,533', label: '王妃2026年得票', articleId: 'wang-fei-tian-beng-kai-ju', category: '選舉', detail: '桃園市第一選舉區最高票，得票率12.74%。' },
  { value: '5,819', label: '佀廣洋2026年得票', articleId: 'si-guang-yang', category: '選舉', detail: '得票率2.51%，19名候選人中排名第16。' },
  { value: '781,665', label: '蔣萬安2026年連任得票', articleId: 'chiang-wan-an', category: '選舉', detail: '得票率53.74%。' },
  { value: '664,586', label: '沈伯洋2026年得票', articleId: 'shen-pao-yang', category: '選舉' },
  { value: '1,120,555', label: '李四川2026年得票', articleId: 'lee-szu-chuan', category: '選舉', detail: '得票率51.21%，當選新北市市長。' },
  { value: '1,055,630', label: '蘇巧慧2026年得票', articleId: 'su-chiao-hui', category: '選舉', detail: '得票率48.25%，為民進黨新北市長選舉得票新高。' },
  { value: '131K', label: 'TAIDE模型上下文長度', articleId: 'taide', category: '科技', detail: 'Llama3.1-TAIDE-LX-8B於2025年2月11日釋出。' },
  { value: '130萬', label: '八炯頻道訂閱數', articleId: 'ba-jiong', category: '媒體' },
  { value: '485', label: '波特王刪除合作影片數', articleId: 'bo-te-wang', category: '媒體', detail: '2024年9月2日刪除與中國公司的合作影片。' },
  { value: '40.05%', label: '賴清德2024年總統選舉得票率', articleId: 'lai-ching-te', category: '選舉' },
  { value: '54', label: '國立臺灣大學QS全球排名', articleId: 'national-taiwan-university', category: '教育', detail: '2027 QS世界大學排名，2026年6月公布。' },
  { value: '5兆', label: '輝達市值（美元）', articleId: 'nvidia', category: '科技' },
  { value: '113', label: '立法委員席次', articleId: 'legislative-yuan', category: '政治' },
];

export const didYouKnowData: DidYouKnowItem[] = [
  { articleId: 'wang-fei-tian-beng-kai-ju', fact: '桃園市議員當選人王妃天崩開局穿越整頓霸凌者佀廣洋的姓名長達16字，登記參選時身穿古裝前往桃園市選舉委員會。', category: '選舉' },
  { articleId: 'you-yi-cun-incident', fact: '又一村事件的起因是台北市長選舉掃街隊伍在水餃店外高喊口號，店家指控包圍叫囂，隔日公休一天。', category: '選舉' },
  { articleId: 'taihu', fact: '臺鵠回答問題前先檢索資料，逐句標出出處，並附出處查核功能。', category: '科技' },
  { articleId: 'taiwan-md', fact: 'Taiwan.md由新媒體藝術家吳哲宇於2026年3月17日發起，內容採CC BY-SA 4.0授權。', category: '科技' },
  { articleId: 'taide', fact: 'TAIDE是國科會2023年4月啟動的可信任生成式AI對話引擎計畫，開發繁體中文大型語言模型。', category: '科技' },
  { articleId: 'si-guang-yang', fact: '佀廣洋2026年7月13日宣布放棄中國國民黨桃園市議員提名，後以無黨籍參選。', category: '選舉' },
  { articleId: 'taiwan', fact: '台灣本島南北長394公里，東西最寬144公里，面積36,197平方公里。', category: '地理' },
  { articleId: 'lee-szu-chuan', fact: '李四川2026年以1,120,555票當選新北市市長，預定12月25日就任。', category: '選舉' },
  { articleId: 'ba-jiong', fact: '八炯本名溫子渝，太魯閣族，2024年12月與閩南狼合作發布中國統戰紀錄片上下集。', category: '媒體' },
  { articleId: 'bo-te-wang', fact: '波特王2019年12月與蔡英文合拍影片後，遭中國公司解約，微博帳號密碼被改。', category: '媒體' },
  { articleId: 'min-nan-lang', fact: '閩南狼陳柏源13歲赴少林寺習武，後在中國發展饒舌事業，2024年揭露統戰招攬手法。', category: '媒體' },
  { articleId: 'democratic-progressive-party', fact: '民主進步黨1986年在台北圓山大飯店創黨，首任主席為江鵬堅。', category: '政治' },
  { articleId: 'kuomintang', fact: '中國國民黨前身為興中會和同盟會，1919年改名為中國國民黨。', category: '政治' },
  { articleId: 'kuma-academy', fact: '黑熊學院開設民防課程，課程內容包含基礎救護和防災避難。', category: '社會' },
  { articleId: 'han-kuo-yu', fact: '韓國瑜2020年遭罷免高雄市市長，2024年當選立法院院長。', category: '政治' },
  { articleId: 'national-cultural-memory-bank', fact: '國家文化記憶庫2020年10月17日上線，收錄逾270萬筆文化資料。', category: '文化' },
];
