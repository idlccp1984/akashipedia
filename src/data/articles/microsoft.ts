import { Article } from '../../types';

export const microsoftArticle: Article = {
  id: 'microsoft',
  title: '微軟',
  category: '科技/軟體',
  categories: ['科技/軟體', '科技/雲端運算', '科技/人工智慧', '企業/美國企業'],
  date: '2026-12-17',
  icon: '🪟',
  excerpt: '微軟是1975年由比爾·蓋茲和保羅·艾倫創辦的美國科技公司，以 Windows、Microsoft 365、Azure 雲端平台和人工智慧產品為核心業務。',
  infobox: {
    title: '微軟',
    rows: [
      { label: '英文名', value: 'Microsoft Corporation' },
      { label: '創立', value: '1975年4月4日，美國新墨西哥州阿布奎基' },
      { label: '創辦人', value: '比爾·蓋茲、保羅·艾倫' },
      { label: '總部', value: '美國華盛頓州雷德蒙德' },
      { label: '董事長兼執行長', value: '薩蒂亞·納德拉' },
      { label: '主要產品', value: 'Windows、Microsoft 365、Azure、Xbox、Copilot' },
      { label: '2025會計年度營收', value: '2,817億美元' },
    ],
  },
  markdown: `**微軟**是把個人電腦軟體授權模式推向全球的美國科技公司，後來把同一套平台邏輯延伸到雲端運算、企業軟體、遊戲和人工智慧。微軟的歷史由三次平台轉移構成：先以作業系統控制個人電腦的軟體入口，再以訂閱服務綁住企業工作流程，最後以雲端基礎設施承載人工智慧模型的訓練和推論。反壟斷訴訟限制了微軟運用作業系統優勢的方式，雲端轉型則讓微軟擺脫只靠 Windows 成長的結構。

## 創立

1975年4月4日，比爾·蓋茲和保羅·艾倫在新墨西哥州阿布奎基建立合夥事業，事業後來成為微軟，首項產品是為 Altair 8800 撰寫的 BASIC 程式語言實作，產品授權給製造商 MITS[^1]。公司名稱來自 microcomputer 和 software 兩個英文詞的結合，早期寫法為 Micro-Soft，蓋茲和艾倫先把 BASIC 改寫到早期個人電腦 Altair 上，隨後創辦公司[^2]。

微軟在1978年底離開阿布奎基，遷往華盛頓州貝爾維尤，當時公司每年銷售的軟體已超過100萬美元，艾倫在1983年初因霍奇金氏病診斷辭去日常職務[^3]。《大英百科全書》把微軟定位為總部設於雷德蒙德的[[united-states|美國]]跨國科技公司，並指出微軟在1980年代和1990年代先靠 MS-DOS、後靠 Windows 取得作業系統市場主導地位[^2]。

## 作業系統

1980年，IBM 要求微軟為首款 IBM 個人電腦製作作業系統，微軟向另一家公司購買作業系統、加以修改後改名為 MS-DOS，MS-DOS 在1981年隨 IBM 個人電腦推出[^2]。授權而非出售整台電腦的模式使微軟能把同一套系統賣給多家電腦製造商，作業系統成為個人電腦產業的共同底層[^2]。

Windows 1.0 在1985年11月20日推出，原始代號為 Interface Manager，名稱最後定為 Windows，理由是螢幕上的視窗正是產品外觀，系統需要256KB記憶體、兩台雙面軟碟機和圖形轉接卡[^4]。Windows 95 在1995年8月24日推出，帶來開始按鈕、工具列和視窗最小化、最大化、關閉按鈕，屬於32位元作業系統，最低需求為386DX處理器和4MB記憶體[^4]。Windows 第三版在1990年推出後獲得廣泛採用，圖形介面把微軟在作業系統市場的地位從文字命令時代延伸到滑鼠操作時代[^2]。

## 辦公軟體

Microsoft Office 先在1989年6月19日於 Macintosh 平台上市，組合包含 Word、Excel、PowerPoint 和 Mail，Windows 版本在1990年10月1日上市[^5]。把文書處理、試算表和簡報軟體綁成單一套裝，改變了辦公軟體的競爭單位，競爭對手需要同時對抗整套產品而非單一程式[^5]。

微軟後來成為生產力軟體領域的領導者，在文書處理和試算表程式上超越長期競爭對手 Lotus 和 WordPerfect，Microsoft 365 前身即 Microsoft Office，包含 Word、Excel、PowerPoint 和 Outlook 等應用程式[^2]。套裝軟體的檔案格式在企業之間流通，格式相容性本身成為留住客戶的力量，訂閱制再把一次性購買改為持續付費關係[^2]。

## 反壟斷

美國司法部在1998年5月18日對微軟提起訴訟，核心指控經上訴法院在2001年6月維持，內容是微軟以排除競爭性中介軟體的方式非法維持個人電腦作業系統壟斷，中介軟體被視為對作業系統壟斷的新興威脅[^6]。訴訟焦點落在瀏覽器等中介軟體能否繞過 Windows 成為新的應用程式平台，作業系統優勢是否被用來封鎖平台層級的競爭[^6]。

2001年11月2日，司法部和微軟達成和解，和解要求微軟向軟體開發者揭露中介軟體與作業系統互通的介面、揭露伺服器通訊協定、禁止報復支援競爭軟體的電腦製造商和開發者，並在五年內以統一條款授權作業系統給主要電腦製造商[^6]。和解同時設置三名獨立的全職電腦專家進駐監測執行情況，微軟未被拆分，救濟方式停留在行為限制層級[^6]。

## 遊戲

微軟在2001年11月15日推出 Xbox，進入家用遊戲主機市場，Xbox 後來帶動的連線遊戲需求被微軟官方沿革敘述為雲端基礎設施的前身脈絡[^7]。遊戲業務使微軟從辦公和作業系統跨入客廳娛樂，硬體銷售之外，訂閱和內容成為長期收入來源[^7]。

2022年1月18日，微軟宣布以每股95美元現金收購動視暴雪，交易價值687億美元，包含動視暴雪的淨現金，交易當時仍待監管審查和股東批准[^11]。收購在2023年10月13日完成，動視暴雪的業務併入微軟遊戲部門，微軟在2024年1月30日的財報中確認完成日期[^12]。

## 領導層

2014年2月4日，微軟董事會任命薩蒂亞·納德拉為執行長和董事，立即生效，納德拉此前擔任雲端和企業事業群執行副總裁[^8]。微軟官方沿革指出納德拉接替史蒂夫·鮑爾默，成為公司39年歷史中第三位領導人，任命前納德拉主掌的正是 Azure 所在的雲端業務[^7][^8]。

納德拉上任後把雲端列為公司優先事項，Azure 在納德拉領導下建立微軟在雲端運算的領導地位，2018年年化營收 run rate 達到200億美元，超過公司原訂目標[^7]。領導層出身雲端事業群，意味著公司資源配置的重心從 Windows 部門轉向資料中心和企業服務[^8]。

## 雲端

微軟在2008年10月27日推出 Windows Azure，進入雲端運算市場，服務在2010年正式商用，後來改名為 Microsoft Azure[^7]。Azure 最初設計為讓開發者在雲端部署應用程式，後來擴展為包含數百項應用的核心服務，運行於微軟自有資料中心[^7]。

2025會計年度，Azure 營收突破750億美元，年成長34%，微軟在2025年7月30日公布的財報中首次揭露 Azure 的年度營收規模，納德拉把成長歸因於各類工作負載的全面擴張[^16]。雲端收入的揭露方式顯示 Azure 已從新興業務變成投資人評估微軟價值的主要依據[^16]。

## 收購

2016年12月8日，微軟完成以262億美元收購 LinkedIn，收購目的在擴大專業社群網路規模，並把 LinkedIn 與 Office 365 等企業軟體整合[^9]。2018年6月4日，微軟宣布以75億美元股票收購 GitHub，GitHub 當時有超過2,800萬名開發者，微軟計畫由 Nat Friedman 出任 GitHub 執行長[^10]。

收購對象的選擇顯示微軟購買的是使用者社群和工作流程入口：LinkedIn 掌握專業身分資料，GitHub 掌握開發者協作習慣，動視暴雪掌握遊戲內容目錄[^9][^10][^11]。三筆交易金額依序放大，2023年完成的動視暴雪收購宣布價值687億美元，從2022年1月宣布到2023年10月完成歷時近兩年[^11][^12]。

## 人工智慧

2019年7月22日，微軟和[[openai|OpenAI]]建立獨家運算合作關係，微軟投資10億美元，雙方共同打造 Azure [[artificial-intelligence|人工智慧]]超級運算技術，OpenAI 以 Azure 作為建立新人工智慧技術的平台[^13]。2023年，雙方進入長期合作第三階段，微軟以多年期、數十億美元投資擴大合作，Azure 作為 OpenAI 的獨家雲端供應商，支撐 OpenAI 的研究、產品和 API 服務工作負載[^14]。

2023年3月16日，微軟發表 Microsoft 365 Copilot，把[[large-language-model|大型語言模型]]和企業在 Microsoft Graph 中的日曆、郵件、對話、文件資料結合，嵌入 Word、Excel、PowerPoint、Outlook 和 Teams 等應用程式[^15]。Copilot 的產品邏輯是把人工智慧放進既有辦公流程，而非要求使用者遷移到新的獨立工具，企業資料的存取權限沿用 Microsoft 365 的既有架構[^15]。

## 財務

微軟2025會計年度營收為2,817億美元，年成長15%，營業利益1,285億美元，淨利1,018億美元，稀釋後每股盈餘13.64美元，會計年度截至2025年6月30日[^16]。2025會計年度第四季微軟雲端營收達到467億美元，年成長27%，財務長 Amy Hood 在財報中把季度表現歸因於微軟雲端的強勁成長[^16]。

財務結構顯示微軟的成長引擎已經換位：Azure 單獨營收超過750億美元，占全公司營收逾四分之一，雲端和人工智慧工作負載成為營收成長的主要來源[^16]。從 BASIC 授權起家的公司，最終以資料中心規模和模型運算能力定義自身價值，平台控制點從桌面作業系統移到雲端基礎設施[^1][^16]。`,
  sources: [
    { title: 'Bill Gates and Paul Allen found Microsoft', url: 'https://www.computinghistory.org.uk/det/547/Microsoft-Founded/', publisher: 'Centre for Computing History', accessDate: '2026-12-17' },
    { title: 'Microsoft Corporation', url: 'https://www.britannica.com/money/Microsoft-Corporation', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-17' },
    { title: 'Microsoft Corporation', url: 'https://www.historylink.org/file/2294', publisher: 'HistoryLink.org', accessDate: '2026-12-17' },
    { title: 'History of Windows', url: 'https://learn.microsoft.com/en-us/archive/blogs/uktechnet/history-of-windows', publisher: 'Microsoft Learn', date: '2017-11-13', accessDate: '2026-12-17' },
    { title: 'The History of Office Software', url: 'https://resources.rework.com/libraries/history-of-productivity/history-of-office-software', publisher: 'Rework', accessDate: '2026-12-17' },
    { title: 'Department of Justice and Microsoft Corporation Reach Effective Settlement on Antitrust Lawsuit', url: 'https://www.justice.gov/archive/opa/pr/2001/November/01_at_569.htm', publisher: 'U.S. Department of Justice', date: '2001-11-02', accessDate: '2026-12-17' },
    { title: 'About Microsoft', url: 'https://news.microsoft.com/en-us/about/', publisher: 'Microsoft', accessDate: '2026-12-17' },
    { title: 'Microsoft Board names Satya Nadella as CEO', url: 'https://news.microsoft.com/2014/02/04/microsoft-board-names-satya-nadella-as-ceo', publisher: 'Microsoft', date: '2014-02-04', accessDate: '2026-12-17' },
    { title: 'Microsoft buys LinkedIn', url: 'https://news.microsoft.com/announcement/microsoft-buys-linkedin', publisher: 'Microsoft', date: '2016-12-08', accessDate: '2026-12-17' },
    { title: 'Microsoft to acquire GitHub for $7.5 billion', url: 'https://news.microsoft.com/source/2018/06/04/microsoft-to-acquire-github-for-7-5-billion', publisher: 'Microsoft', date: '2018-06-04', accessDate: '2026-12-17' },
    { title: 'Microsoft to acquire Activision Blizzard to bring the joy and community of gaming to everyone, across every device', url: 'https://news.microsoft.com/source/2022/01/18/microsoft-to-acquire-activision-Blizzard-to-bring-the-joy-and-community-of-gaming-to-everyone-across-every-device/', publisher: 'Microsoft', date: '2022-01-18', accessDate: '2026-12-17' },
    { title: 'Microsoft Cloud strength drives second quarter results', url: 'https://news.microsoft.com/source/2024/01/30/microsoft-cloud-strength-drives-second-quarter-results-4/', publisher: 'Microsoft', date: '2024-01-30', accessDate: '2026-12-17' },
    { title: 'OpenAI forms exclusive computing partnership with Microsoft to build new Azure AI supercomputing technologies', url: 'https://news.microsoft.com/2019/07/22/openai-', publisher: 'Microsoft', date: '2019-07-22', accessDate: '2026-12-17' },
    { title: 'Understanding AI at Microsoft', url: 'https://news.microsoft.com/ai/', publisher: 'Microsoft', accessDate: '2026-12-17' },
    { title: 'Introducing Microsoft 365 Copilot: A whole new way to work', url: 'https://www.microsoft.com/microsoft-365/blog/2023/03/16/introducing-microsoft-365-copilot-a-whole-new-way-to-work', publisher: 'Microsoft', date: '2023-03-16', accessDate: '2026-12-17' },
    { title: 'FY25 Q4 Press Release', url: 'https://www.microsoft.com/en-us/Investor/earnings/fy-2025-Q4/press-release-webcast', publisher: 'Microsoft Investor Relations', date: '2025-07-30', accessDate: '2026-12-17' },
  ],
  relatedIds: [],
};
