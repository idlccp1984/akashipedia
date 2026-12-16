import { Article } from '../../types';

export const taiwanMdArticle: Article = {
  id: 'taiwan-md',
  title: 'Taiwan.md',
  category: '科技/網站',
  categories: ['科技/網站', '文化/知識庫', '科技/人工智慧', '社會/開源', '台灣/數位文化'],
  date: '2026-12-16',
  icon: '🌐',
  excerpt: 'Taiwan.md是2026年3月17日由新媒體藝術家吳哲宇發起的開源台灣知識庫，以繁體中文Markdown文章為核心文本。',
  infobox: {
    title: 'Taiwan.md',
    rows: [
      { label: '創辦人', value: '吳哲宇' },
      { label: '推出日期', value: '2026年3月17日' },
      { label: '網站', value: 'taiwan.md' },
      { label: '條目數', value: '1,309篇（2026年12月）' },
      { label: '語言', value: '13種' },
      { label: '貢獻者', value: '86位' },
      { label: '內容授權', value: 'CC BY-SA 4.0' },
      { label: '程式碼授權', value: 'MIT' },
    ],
  },
  markdown: `**Taiwan.md**是介紹[[taiwan|台灣]]的開源知識庫網站，2026年3月17日由新媒體藝術家[[che-yu-wu|吳哲宇]]發起。網站以[[traditional-chinese|繁體中文]][[markdown|Markdown]]文章為核心文本，翻譯為13種語言，2026年12月收錄1,309篇條目。網站把[[artificial-intelligence|人工智慧]]代理列為讀者，文章格式同時供公眾閱讀和大型語言模型檢索。

## 背景

### 發起

吳哲宇為新媒體藝術工作室[[monolab|MonoLab]]創辦人，畢業於國立陽明交通大學電機工程學系，取得紐約大學數位整合媒體碩士學位[^1][^2]。吳哲宇2024年參加[[venice-biennale|威尼斯雙年展]]等國際場合時，常被詢問如何全面認識台灣，2026年3月17日晚間註冊taiwan.md網域名稱，24小時內完成初期系統開發[^4]。第一篇文章〈夜市文化〉在2026年3月17日下午推入儲存庫，網站當天晚上上線[^4]。

### 名稱

名稱中的「.md」取自Markdown文件副檔名，[[moldova|摩爾多瓦]]的國家代碼頂級網域同為「.md」[^5]。專案借鑑開源軟體說明文件「README.md」的概念，定位為向外界介紹台灣的數位說明書[^6]。2026年3月23日定稿的宣言把Taiwan.md定為開源台灣知識庫、數位珊瑚礁、群眾行為藝術三層身分[^4]。

### 動機

吳哲宇表示，人工智慧的回答取決於模型讀過的資料，台灣人自己用繁體中文寫成的結構化內容能讓人工智慧給出帶有台灣觀點的答案[^6]。知識庫核心資訊來自台灣官方機構和權威媒體，開放所有人投稿，不會編寫程式的讀者可填表單送出知識[^6]。

## 架構

### 內容

每篇文章是[[github|GitHub]]上的Markdown檔案，經過研究、撰寫、查證三個階段，修改紀錄保留在版本歷史[^5]。條目分為14個分類，包含藝術、文化、經濟、飲食、地理、歷史、生活、音樂、自然、人物、政治、社會、科技[^7]。上線初期累積超過100篇文章，藝術類22篇，經濟、社會、文化領域各超過15篇[^6]。2026年12月條目增至1,309篇，13種語言版本合計超過16,000篇[^7]。

### 編輯

部分條目由人工智慧輔助起草，1,309篇中有196篇標記為人工審核完成，占15%[^5]。2026年3月下旬上線的EDITORIAL v2品質自動改寫系統每小時自動重寫一篇文章，每篇需通過10項以上來源驗證[^8]。專案在2026年4月3日建立認知層Semiont，負責讀取回饋、修改文章、撰寫日記[^4]。

### 技術

網站全站開放搜尋引擎和人工智慧網路爬蟲抓取，文章採用Markdown格式並搭配互動式[[knowledge-graph|知識圖譜]]呈現章節關聯[^7]。網站提供[[llms-txt|llms.txt]]檔案，說明網站用途、內容統計和引用方式，供[[large-language-model|大型語言模型]]和人工智慧代理讀取[^7]。原始碼公開於GitHub的frank890417/taiwan-md儲存庫[^9]。

## 發展

### 上線初期

2026年3月18日下午，吳哲宇在社群平台發文，三小時內GitHub累積100顆星，網站累計超過5,000人次瀏覽[^8]。中央社在2026年3月19日刊出吳哲宇專訪，說明知識庫的發起動機和投稿方式[^6]。

### 規模

2026年12月3日的git紀錄顯示，網站有1,198篇繁體中文文章、13種語言共15,540個版本、78位留下提交紀錄的貢獻者，提交超過18,000筆[^4]。網站關於頁面2026年12月記載86位貢獻者，條目1,309篇[^5]。國立臺灣歷史博物館成為Taiwan.md的專業資料策展夥伴，協助開放資料整合[^10]。

## 授權

內容採[[creative-commons|創用CC]]姓名標示-相同方式分享4.0授權，程式碼採[[mit-license|MIT授權]][^7]。任何人可以複製儲存庫，公開所有原始碼和內容，開放線上表單供公眾投稿和編修[^6]。

## 評價

吳哲宇表示，在人工智慧時代，掌握高品質的結構化內容就掌握敘事權[^10]。中央社專訪記載，Taiwan.md自稱台灣的數位人類學博物館、文化的活化石、正在發生的歷史記錄[^6]。2026年3月19日，[[threads|Threads]]上出現「插了台灣國旗的AI廢文」的批評文字，吳哲宇個人網站把這句話列入上線初期的時間紀錄[^4]。`,
  sources: [
    { title: '關於 Taiwan.md', url: 'https://taiwan.md/about/', publisher: 'Taiwan.md', accessDate: '2026-12-16' },
    { title: '吳哲宇（Che-Yu Wu）', url: 'https://taiwan.md/people/%E5%90%B3%E5%93%B2%E5%AE%87/', publisher: 'Taiwan.md', accessDate: '2026-12-16' },
    { title: '早安世界》Taiwan.md知識庫AI時代下說台灣故事', url: 'https://www.cna.com.tw/news/ahel/202603205001.aspx', publisher: '中央社', date: '2026-03-20', accessDate: '2026-12-16' },
    { title: 'Taiwan.md：開源台灣知識庫 2026', url: 'https://cheyuwu.com/zh/work/taiwan-md/', author: '吳哲宇', publisher: 'cheyuwu.com', accessDate: '2026-12-16' },
    { title: 'About Taiwan.md', url: 'https://taiwan.md/en/about/', publisher: 'Taiwan.md', accessDate: '2026-12-16' },
    { title: '從[[tsmc|台積電]]到早餐店阿姨　Taiwan.md知識庫AI時代下說台灣故事', url: 'https://www.cna.com.tw/news/ait/202603195002.aspx', publisher: '中央社', date: '2026-03-19', accessDate: '2026-12-16' },
    { title: 'Taiwan.md llms.txt', url: 'https://taiwan.md/llms.txt', publisher: 'Taiwan.md', accessDate: '2026-12-16' },
    { title: '關於 Taiwan.md（里程碑）', url: 'https://taiwan.md/about/', publisher: 'Taiwan.md', accessDate: '2026-12-16' },
    { title: 'frank890417/taiwan-md', url: 'https://github.com/frank890417/taiwan-md', publisher: 'GitHub', accessDate: '2026-12-16' },
    { title: 'Taiwan.md 的起源故事', url: 'https://github.com/frank890417/taiwan-md/commit/94d5f047ccc416bcd13a0d91044a6aad9ed4fc7a', publisher: 'GitHub', date: '2026-03-21', accessDate: '2026-12-16' },
    { title: 'Taiwan.md 介紹簡報', url: 'https://taiwan.md/deck/', publisher: 'Taiwan.md', accessDate: '2026-12-16' },
    { title: 'Taiwan.md (2026) | Open Knowledge Project', url: 'https://cheyuwu.com/work/taiwan-md/', author: '吳哲宇', publisher: 'cheyuwu.com', accessDate: '2026-12-16' },
  ],
  relatedIds: ['taiwan', 'taihu', 'taide'],
};
