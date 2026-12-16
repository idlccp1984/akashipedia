import { Article } from '../../types';

export const jensenHuangArticle: Article = {
  id: 'jensen-huang',
  title: '黃仁勳',
  category: '人物/企業家',
  categories: ['人物/企業家', '科技/半導體', '科技/人工智慧', '台灣/台裔人物'],
  date: '2026-12-17',
  icon: '💻',
  excerpt: '黃仁勳是輝達共同創辦人、總裁兼執行長，帶領公司從繪圖晶片供應商轉型為人工智慧運算基礎設施的核心企業。',
  infobox: {
    title: '黃仁勳',
    rows: [
      { label: '英文名', value: 'Jensen Huang（Jen-Hsun Huang）' },
      { label: '出生', value: '1963年2月17日' },
      { label: '出生地', value: '台灣（台北、台南兩說並存）' },
      { label: '學歷', value: '奧勒岡州立大學電機工程學士、史丹佛大學電機工程碩士' },
      { label: '職業', value: '電機工程師、企業家' },
      { label: '職務', value: '輝達共同創辦人、總裁兼執行長、董事' },
      { label: '配偶', value: 'Lori Huang（原姓 Mills）' },
      { label: '知名原因', value: '創辦輝達、推動圖形處理器通用運算' },
    ],
  },
  markdown: `**黃仁勳**是台灣出生的美國電機工程師和企業家，1993年共同創辦輝達，長期擔任總裁兼執行長，把一家專攻個人電腦繪圖晶片的新創公司帶成人工智慧時代最具影響力的運算企業之一。黃仁勳的職業生涯主軸是押注平行運算：先以圖形處理器改變遊戲畫面運算，再以軟體平台把同一種晶片推向科學運算和深度學習。2026年11月，黃仁勳因個人關係和國家安全疑慮短暫辭職，11天後由董事會一致表決復職，事件成為公司治理和出口管制交錯的重大爭議。

## 簡歷

### 童年

黃仁勳生於1963年2月17日，父親黃興泰是化學工程師，母親羅采秀是學校教師，黃仁勳是家中次子[^2]。出生城市的記載並不一致，《大英百科全書》寫台北，[[taiwan|台灣]]出版的演講整理寫台南，條目採用兩說並存的處理方式[^2][^5]。黃仁勳幼年隨家人遷居泰國，9歲左右和哥哥被送往[[united-states|美國]]投靠親戚，叔叔把兄弟兩人送進肯塔基州的 Oneida Baptist Institute，原以為該校是優質寄宿學校，實際上該校當時接收許多行為偏差學生[^18][^3]。

黃仁勳在 Oneida 宿舍負責清潔廁所，年齡太小無法就讀校內課程，每天跨越吊橋到附近公立小學上課，校園生活包含嚴重的霸凌經驗[^18]。父母後來移居奧勒岡州，兄弟和父母重聚，黃仁勳在奧勒岡完成中學教育，成為全國排名的青少年桌球選手[^3]。黃仁勳2019年回訪 Oneida，夫妻兩人提供200萬美元配合捐款，學校新建宿舍和教室大樓以 Jen-Hsun Huang Hall 命名[^18]。

### 教育

黃仁勳就讀奧勒岡州立大學電機工程系，1984年取得學士學位，大學一年級實驗課夥伴 Lori Mills 後來成為妻子[^3]。畢業後黃仁勳進入矽谷晶片業，先在超微[[semiconductor|半導體]]設計微處理器，再轉往 LSI Logic 任職，工作期間攻讀史丹佛大學研究所，1992年取得電機工程碩士學位[^1][^3]。LSI Logic 的工作讓黃仁勳接觸圖形加速器業務，也結識後來的共同創辦人 Chris Malachowsky 和 Curtis Priem[^2]。

## 輝達

### 創辦

1993年4月，黃仁勳和 Chris Malachowsky、Curtis Priem 共同創辦[[nvidia|輝達]]，三人選定30歲的黃仁勳擔任執行長，創業討論常在聖荷西的 Denny's 餐廳進行[^2][^13]。創辦命題是個人電腦即將需要專門處理三維圖形的晶片，中央處理器無法獨力承擔遊戲和多媒體的即時畫面運算[^13]。輝達1999年上市，黃仁勳從創辦起連續擔任總裁兼執行長，直到2026年11月短暫辭職為止，任期長達33年[^11]。

### 危機

輝達早期產品押錯技術方向，公司一度瀕臨倒閉，黃仁勳2023年在台灣大學畢業典禮演講中把早期失敗歸納為三個故事：面對錯誤並求助、為願景忍受痛苦、戰略性撤退[^4][^5]。黃仁勳在演講中說，坦承錯誤和謙卑求助拯救了公司存續，決定放棄什麼是邁向成功的核心關鍵[^5]。產品路線修正後，輝達靠支援主流圖形標準的晶片站穩市場，逐步成為個人電腦繪圖市場的主要供應商[^13]。

## 圖形處理器

1999年，輝達推出 GeForce 256，把座標轉換和光照運算從中央處理器移入繪圖晶片，奧勒岡州立大學的校友介紹把該產品稱為輝達在1999年發明的[[gpu|圖形處理器]]，英文縮寫為 GPU[^19]。GPU 的平行架構同時處理大量相似運算，設計邏輯和中央處理器的循序指令處理形成對比，這種架構後來成為深度學習訓練的硬體基礎[^13]。黃仁勳長期穿著黑色皮衣主持產品發表會，皮衣成為黃仁勳的公眾形象標誌[^13]。

2006年，輝達推出 CUDA 軟體平台，開發者能用接近 C 語言的方式撰寫通用運算程式，不必把計算問題偽裝成圖形操作[^5]。CUDA 推出初期市場反應冷淡，公司持續投入函式庫和開發工具，等待通用運算需求成熟[^13]。2012年，多倫多大學研究團隊以兩張 GeForce GTX 580 訓練 AlexNet 影像辨識模型，黃仁勳在台大演講中把該事件稱為人工智慧大爆炸的開端，輝達隨後把公司資源全面轉向深度學習[^5]。

## 人工智慧

[[artificial-intelligence|人工智慧]]浪潮把輝達從遊戲晶片公司推向資料中心核心供應商，H100 等加速器成為[[large-language-model|大型語言模型]]訓練和推論的主要硬體，雲端業者和模型開發商大量採購輝達系統[^15]。2024年3月18日，黃仁勳在 GTC 大會發表 Blackwell 平台，輝達宣稱該平台能以低25倍的成本和能耗執行兆級參數模型，GB200 NVL72 把72顆 GPU 組成液冷機櫃級系統[^6]。Blackwell 以數學家 David Harold Blackwell 命名，架構接替2022年推出的 Hopper 世代[^6]。

輝達市值在2025年10月突破5兆美元，成為史上首家達到該門檻的上市公司，黃仁勳持股價值隨股價同步衝高[^15]。黃仁勳把資料中心稱為人工智慧工廠，論述主軸是加速運算取代通用運算、買越多省越多，2024年台北演講中黃仁勳警告運算需求指數成長將帶來運算通膨，GPU 是壓低單位運算成本的工具[^7]。產品節奏維持年度更新，2024年台北演講公布 Blackwell 後繼架構代號為 Rubin，規劃2025年第4季量產、2026年推出[^7]。

## 台灣行程

2023年5月27日，黃仁勳受邀在[[national-taiwan-university|國立台灣大學]]畢業典禮致詞，開場先以台語問候，再改用英文演講，勉勵畢業生站在人工智慧起跑線上保持奔跑，名句為追逐獵物或成為獵物[^4]。黃仁勳在演講中回憶十多年前參觀台大實驗室，滿室輝達顯示卡靠大同電扇散熱，黃仁勳稱該景象為台灣風格的 DIY 超級電腦[^4]。該次訪台掀起追星式熱潮，黃仁勳的餐廳行程和夜市足跡成為台灣社會話題[^9]。

2024年6月2日，黃仁勳在台大體育館發表[[computex|台北國際電腦展]]主題演講，開場背景秀出台灣地圖和供應鏈廠商名稱，黃仁勳說台灣是輝達珍貴夥伴的集中地，輝達的一切從台灣開始[^7]。演講結尾播放感謝台灣供應鏈的影片，字幕寫道台灣是無名的英雄、世界的支柱，最後秀出「謝謝你，台灣」字樣[^7]。[[tsmc|台積電]]、鴻海、廣達、緯創等台灣廠商包辦輝達晶片製造、伺服器組裝和散熱系統，黃仁勳訪台行程固定包含宴請供應鏈高層[^8][^9]。

2025年1月，黃仁勳訪台參加輝達台灣分公司尾牙，行程包含台中矽品潭科廠揭牌、逢甲夜市、和台積電董事長魏哲家餐敘、宴請供應鏈高層，人群擁擠使逢甲夜市行程半小時即提前結束[^9]。2025年5月19日，黃仁勳在台北流行音樂中心發表電腦展主題演講，宣布輝達海外總部落腳台北北投士林，命名為 NVIDIA Constellation，中文意為星群，理由是台灣工程師團隊規模已超出原有辦公室容量[^8]。黃仁勳在該場演講說，Blackwell 晶片是台灣科技生態系統卓越成就的證明，輝達和台灣合作超過30年，台灣位於電腦生態系中心[^8]。

## 財富

黃仁勳持有輝達約3.5%股份，個人財富絕大部分來自輝達股票，淨資產隨股價劇烈波動[^15][^14]。2025年10月30日輝達市值突破5兆美元時，黃仁勳身價估計約1,797億美元，超越前[[microsoft|微軟]]執行長 Steve Ballmer 和戴爾創辦人 Michael Dell[^15]。2026年12月15日，黃仁勳身價估計降至約1,047億美元，較2026年10月約2,070億美元高點縮水約1,020億美元，全球富豪排名降至第18名[^14]。

財富波動和2026年11月辭職事件直接連動，復職宣布當日輝達股價大漲，黃仁勳身價單日增加約339億美元[^14]。輝達2026年12月9日提交監管文件，揭露黃仁勳復職後同意年薪降至1美元，2028會計年度結束前放棄現金獎金和新股權獎勵，辭職時放棄的未歸屬股權價值約1.89億美元[^16][^14]。薪酬調整幅度遠小於持股市值波動，黃仁勳的經濟利益仍和輝達股價高度綁定[^14]。

## 爭議

### 揭露

2022年5月6日，美國證券交易委員會宣布輝達和解加密挖礦揭露案件，委員會認定輝達在2018會計年度連續兩季未揭露加密挖礦是遊戲 GPU 營收成長的重要因素，揭露遺漏誤導投資人評估遊戲業務[^10]。輝達不承認也不否認委員會認定，同意停止違規命令並支付550萬美元罰款，案件責任歸屬公司層級，未對黃仁勳個人提出指控[^10]。委員會官員 Kristina Littman 表示，揭露失敗剝奪投資人評估關鍵市場業務所需的資訊[^10]。

### 出口管制

美國對[[china|中國]]人工智慧晶片出口管制使輝達成為地緣政治焦點，黃仁勳多次公開主張美國企業應能向中國銷售降規產品，管制過嚴將把市場讓給中國競爭者[^16]。輝達2026年12月提交的10-Q報告揭露，公司正檢討一筆在台灣交付受管制產品給單一客戶的交易，報告警告若違反出口規則，公司主動通報後可能面臨重大罰款，金額尚無法估算[^16]。同一份報告揭露，輝達已停止向中國出貨 H200 產品，認列4億美元庫存費用，中國政府限制和美國出口檢驗共同壓縮對中銷售[^16]。

### 辭職

2026年11月8日，輝達董事會成立獨立調查，起因是黃仁勳揭露自己和一名企業高層有親密關係，美國情報官員懷疑該名高層為中國情報單位工作，黃仁勳被認定為外國情報行動的目標[^2]。涉案高層身分為新加坡雲端業者 Megaspeed 前高層黃樂，股東訴訟訴狀指控黃仁勳隱瞞該段關係，使投資人無法掌握晶片轉運中國的潛在風險[^17]。親密關係屬黃仁勳自行揭露事項，間諜指控和晶片轉運指控仍在調查階段，尚無法院判決認定黃仁勳參與間諜活動或出口違規[^2][^17]。

2026年11月12日，輝達宣布黃仁勳辭去總裁、執行長和董事職務，立即生效，財務長 Colette Kress 暫代執行長，董事會任命 Harvey C. Jones 為公司首任董事長[^11]。董事會初期態度強硬，Jones 在11月17日財報電話會議表示董事會一致接受辭職、不打算讓黃仁勳復職[^12]。2026年11月23日，董事會全票通過恢復黃仁勳總裁、執行長和董事職務，立即生效，Jones 留任董事長，Kress 回任財務長[^12]。

董事會聲明寫道，復職決定經過和黃仁勳多次討論，董事會對黃仁勳的坦誠和領導能力感到滿意，決策過程收到美國政府高層意見，董事會據此相信復職不構成國家安全風險[^12]。Jones 在聲明中表示，董事會相信黃仁勳是領導輝達的正確人選，復職符合股東、員工、夥伴和客戶的最佳利益[^12]。復職不結束調查，董事會獨立調查、美國司法部和證券交易委員會調查、國會委員會聽證在2026年12月仍持續進行[^16][^17]。

股東 Rob Jennis 向德拉瓦州衡平法院提起訴訟，指控董事會在風險未釐清前讓黃仁勳復職，違反受託責任，訴狀主張11名董事中至少半數無法獨立於黃仁勳行事，要求黃仁勳和相關董事賠償公司損失[^17]。訴狀同時質疑2,900億美元股票回購計畫，指控董事會在風險未充分揭露時以人為墊高的股價買回股票[^17]。輝達在10-Q報告承認內部控制存在重大缺陷，理由包含高層未依行為準則申報個人關係、吹哨熱線未把高管舉報升級呈報，先前內控有效結論不應再被採信[^16]。

## 榮譽

黃仁勳獲選美國國家工程院院士，2026年獲任命為美國總統科學技術顧問委員會成員，獲頒半導體產業協會最高榮譽 Robert N. Noyce 獎、IEEE 創辦人獎章、[[morris-chang|張忠謀]]模範領導獎[^1]。榮譽博士學位來自國立陽明交通大學、國立台灣大學、奧勒岡州立大學、香港科技大學和林雪平大學[^1]。《財星》把黃仁勳選為2017年年度商業人物，《哈佛商業評論》把黃仁勳列為2019年全球最佳績效執行長，《時代》把黃仁勳列入2021年全球百大影響力人物[^2]。`,
  sources: [
    { title: 'Jensen Huang', url: 'https://nvidianews.nvidia.com/bios/jensen-huang', publisher: 'NVIDIA', accessDate: '2026-12-17' },
    { title: 'Jensen Huang | NVIDIA, AI, Biography, & Career', url: 'https://www.britannica.com/money/Jensen-Huang', publisher: 'Encyclopaedia Britannica', date: '2026-11-23', accessDate: '2026-12-17' },
    { title: 'Jen-Hsun Huang: Engineering Hall of Fame - 2013', url: 'https://engineering.oregonstate.edu/alumni-partners/oregon-stater-awards/searchable-awards-database/jen-hsun-huang-engineering-hall', publisher: 'Oregon State University', accessDate: '2026-12-17' },
    { title: '黃仁勳台大畢典致詞：畢業生站在AI起跑線 前景和40年前一樣好', url: 'https://www.cna.com.tw/news/ahel/202305270025.aspx?topic=4222', author: '陳至中', publisher: '中央社', date: '2023-05-27', accessDate: '2026-12-17' },
    { title: '黃仁勳台大畢典演說全文》奔跑吧！不論是為了覓食而奔跑，或是不被獵食而奔跑', url: 'https://www.businessweekly.com.tw/focus/blog/3012429', publisher: '商業周刊', date: '2023-05-27', accessDate: '2026-12-17' },
    { title: 'NVIDIA Blackwell Platform Arrives to Power a New Era of Computing', url: 'https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Blackwell-Platform-Arrives-to-Power-a-New-Era-of-Computing/', publisher: 'NVIDIA', date: '2024-03-18', accessDate: '2026-12-17' },
    { title: '黃仁勳台大演講預言「運算通膨」來臨、公布新一代架構、暢談AI商機，重點一次看', url: 'https://www.thenewslens.com/article/203478', publisher: '關鍵評論網', accessDate: '2026-12-17' },
    { title: '黃仁勳COMPUTEX演說重點一次看：台灣成就Blackwell晶片、輝達總部落腳北士科', url: 'https://www.thenewslens.com/article/253179', publisher: '關鍵評論網', date: '2025-05-19', accessDate: '2026-12-17' },
    { title: '來台不只逛夜市！黃仁勳3天旋風行程一次看　還見了這些科技大老', url: 'https://inews.setn.com/news/1597252', publisher: '三立新聞網', date: '2025-01-19', accessDate: '2026-12-17' },
    { title: 'SEC Charges NVIDIA Corporation with Inadequate Disclosures about Impact of Cryptomining', url: 'https://www.sec.gov/newsroom/press-releases/2022-79?ref=wheresyoured.at', publisher: 'U.S. Securities and Exchange Commission', date: '2022-05-06', accessDate: '2026-12-17' },
    { title: 'NVIDIA Announces CEO Transition', url: 'https://d18rn0p25nwr6d.cloudfront.net/CIK-0001045810/2bc9480b-60a6-4d8a-90cb-87190f804a3b.pdf', publisher: 'NVIDIA', date: '2026-11-12', accessDate: '2026-12-17' },
    { title: 'Nvidia Reinstates Huang as CEO — Update', url: 'https://www.morningstar.com/news/dow-jones/202611235188/nvidia-reinstates-huang-as-ceo-update', publisher: 'Morningstar', date: '2026-11-23', accessDate: '2026-12-17' },
    { title: 'Jensen Huang Built Nvidia. Its Chips Made the AI Boom Possible.', url: 'https://www.wsj.com/tech/ai/jensen-huang-built-nvidia-its-chips-made-the-ai-boom-possible-bef1b4bb', publisher: 'The Wall Street Journal', accessDate: '2026-12-17' },
    { title: "Nvidia CEO Jensen Huang loses $102 billion, nearly half his fortune, in just 10 weeks", url: 'https://www.moneycontrol.com/news/business/nvidia-ceo-jensen-huang-loses-102-billion-in-just-10-weeks-nearly-half-his-fortune-14104896.html', publisher: 'Moneycontrol', accessDate: '2026-12-17' },
    { title: 'Nvidia CEO Jensen Huang is now worth $180 billion, races ahead of former Microsoft CEO', url: 'https://timesofindia.indiatimes.com/technology/tech-news/nvidia-ceo-jensen-huang-is-now-worth-180-billion-races-ahead-of-former-microsoft-ceo/amp_articleshow/124922203.cms', publisher: 'The Times of India', date: '2025-10-30', accessDate: '2026-12-17' },
    { title: '整理包／輝達補交財報說了什麼？十大重點一次看 從營收、Rubin到台灣', url: 'https://udn.com/news/story/6811/9931142?from=udn-catebreaknews_ch2', publisher: '聯合新聞網', date: '2026-12-10', accessDate: '2026-12-17' },
    { title: '輝達股東告上法院！控董事會不該讓黃仁勳回鍋　要求賠償', url: 'https://news.tvbs.com.tw/world/4062232', publisher: 'TVBS新聞網', accessDate: '2026-12-17' },
    { title: 'Yes, Jensen Huang really did attend a school in Kentucky', url: 'https://www.courier-journal.com/story/news/local/kentucky/2026/12/04/nvidia-ceo-jensen-huang-oneida-baptist-institute-kentucky/93086416007/', publisher: 'Courier Journal', date: '2026-12-04', accessDate: '2026-12-17' },
    { title: 'Doing important, hard work you love', url: 'https://engineering.oregonstate.edu/all-stories/doing-important-hard-work-you-love', publisher: 'Oregon State University', accessDate: '2026-12-17' },
  ],
  relatedIds: [],
};
