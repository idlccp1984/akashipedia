import { Article } from '../../types';

export const semiconductorArticle: Article = {
  id: 'semiconductor',
  title: '半導體',
  category: '科技/半導體',
  categories: ['科技/半導體', '科技/電子工程', '科學/物理學', '產業/製造業', '台灣/產業'],
  date: '2026-12-17',
  icon: '💾',
  excerpt: '半導體是導電性介於導體和絕緣體之間的材料，導電性可由溫度、光照、電場和微量雜質精確控制，是電晶體、積體電路等現代電子元件的物理基礎，2025年全球銷售額達7,917億美元。',
  infobox: {
    title: '半導體',
    rows: [
      { label: '英文', value: 'Semiconductor' },
      { label: '主要材料', value: '矽' },
      { label: '矽能隙', value: '1.12電子伏特（室溫）' },
      { label: '砷化鎵能隙', value: '1.42電子伏特（室溫）' },
      { label: '電晶體發明', value: '1947年，貝爾實驗室' },
      { label: '全球銷售額', value: '7,917億美元（2025年）' },
      { label: '台灣產值', value: '約新台幣6.5兆元（2025年預估）' },
    ],
  },
  markdown: `**半導體**是導電性介於導體和絕緣體之間的晶體材料，導電性可以透過溫度、光照、電場和微量雜質原子精確調控，調控幅度可達數個數量級。二極體、電晶體和積體電路都以半導體為基底，手機、電腦、汽車、電力設備和太陽能板內部都有半導體元件在運作。

## 定義

半導體的導電性落在金屬導體和玻璃等絕緣體之間。[^1]金屬的電阻隨溫度升高而增加，半導體的走勢相反，溫度升高時導電性變強。[^1]半導體的導電性對溫度、光照、磁場和極微量的雜質原子都非常敏感，這種敏感性正是工程師控制電流的手段。[^1]

「半導體」一詞在日常用語中有兩層意思。物理和材料領域指材料本身，財經和產業領域常指以這類材料製成的晶片產品和整個產業，例如「半導體產業」「半導體供應鏈」說的都是晶片生意。本條目先談材料和元件，再談產業。[^1]

## 能帶

晶體中電子的能量只能落在特定範圍，這些範圍稱為能帶。[^2]絕對零度時完全填滿的最高能帶叫價帶，電子被束縛在原子之間；價帶上方的導帶中，電子可以自由移動並形成電流。[^2]價帶頂端到導帶底端的能量差叫能隙，能隙內不存在電子可以停留的能量狀態。[^2]

能隙大小決定材料的類別。導體的價帶和導帶重疊或部分填滿，電子隨時可以移動；絕緣體的能隙很大，電子幾乎無法跨越；半導體的能隙適中，常見範圍約0.1到3.5電子伏特，熱、光或電場提供的能量足以把一部分電子送進導帶。[^2]矽在室溫的能隙約1.12電子伏特，砷化鎵約1.42電子伏特。[^3]

電子躍遷到導帶時，價帶會留下一個空位，稱為電洞。[^2]電洞在電場中表現得像帶正電的粒子，和電子一樣是傳輸電流的載子。[^2]純淨半導體中電子和電洞成對產生，數量相等，這類材料稱為本質半導體。[^2]

## 摻雜

摻雜是把微量雜質原子刻意混入晶體的製程，雜質比例常低到每1億個宿主原子才有1個雜質原子。[^2]矽有4個價電子，摻入磷、砷等5價元素後，多出的電子容易進入導帶，材料以電子為多數載子，稱為n型半導體。[^2]摻入硼、鎵等3價元素後，晶體缺少電子而形成電洞，材料以電洞為多數載子，稱為p型半導體。[^2]

摻雜濃度決定載子數量，載子數量決定導電性。[^2]工程師在同一片晶體的不同區域摻入不同雜質，就能在微米甚至奈米尺度上畫出電流的通道和開關，這是所有半導體元件的共同基礎。[^2]

## 材料

### 矽

矽是使用量最大的半導體材料，矽基元件占全球半導體硬體銷售的95%以上。[^1]矽的優勢有兩項：漏電流低，表面容易生成高品質的二氧化矽絕緣層。[^1]二氧化矽既是絕緣體又是保護層，電晶體的閘極、元件之間的隔離都靠它。[^1]矽在地殼中的含量僅次於氧，原料是沙和石英，取得成本低。[^2]

1950年代初期，鍺是主要的半導體材料。[^3]鍺元件在溫度略為升高時漏電流就大幅增加，應用受到限制，1960年代起矽全面取代鍺，成為元件製造的主流材料。[^3]

### 化合物半導體

化合物半導體由兩種以上元素組成。[^3]砷化鎵是三五族化合物，由三族的鎵和五族的砷結合，電子移動速度快，常用於光電元件和射頻電路。[^3]砷化鎵屬於直接能隙材料，電子和電洞復合時容易發光，發光二極體和雷射二極體多半使用這類材料。[^5]矽是間接能隙材料，發光效率低，長期不適合做光源。[^5]

### 寬能隙半導體

碳化矽和氮化鎵的能隙明顯大於矽，歸類為寬能隙半導體。[^4]寬能隙元件能在更高電壓、更高頻率和更高溫度下運作，體積可以做得更小，能量損耗更低。[^4][[united-states|美國]]能源部把寬能隙技術列為電力電子發展重點，應用範圍涵蓋電動車、電網、資料中心和消費性電子產品的電源轉換。[^4]氮化鎵同時是藍光發光二極體的核心材料，藍光發光二極體使白光照明成為可能。[^4]

## 元件

### 二極體

p型和n型半導體在同一晶體內相接，交界處形成p-n接面。[^5]接面附近的載子互相擴散後留下空乏區，空乏區的內建電場形成一道電位障壁。[^5]順向偏壓降低障壁，電流大量通過；逆向偏壓升高障壁，電流幾乎停止，這種單向導通的特性稱為整流，二極體因此能把交流電轉成直流電。[^5]

### 電晶體

電晶體是三端子元件，用一端的微小訊號控制另外兩端之間的大電流，同時具備放大和開關兩種功能。[^6]現代積體電路的主力是金氧半場效電晶體，閘極電壓控制通道的導通和截止，數位電路用導通代表1、截止代表0。[^7]一顆先進處理器晶片內含數百億個電晶體，全部在同一片矽上製作完成。[^7]

### 光電元件

光電元件把光和電互相轉換。[^5]發光二極體在順向電流下讓電子和電洞復合，釋放的能量以光子形式射出，光子能量等於能隙大小，材料決定發光顏色。[^5]太陽能電池的運作方向相反，光子打進p-n接面產生電子電洞對，內建電場把兩者分開，形成電流輸出。[^5]光偵測器和影像感測器同樣以光生載子為工作原理。[^5]

## 歷史

半導體材料的研究始於19世紀初期，早期的礦石檢波器已經利用半導體的整流特性接收無線電訊號。[^3]1947年12月，貝爾實驗室的約翰·巴丁和華特·布拉頓在鍺晶體上做出點接觸電晶體，首次以半導體放大電訊號。[^7]同組的威廉·蕭克利隨後提出接面電晶體的設計，結構更堅固，適合量產。[^7]三人因半導體研究和電晶體效應的發現，共同獲得1956年諾貝爾物理學獎。[^6]

1958年，德州儀器的傑克·基爾比把多個元件做在同一片鍺上，展示第一顆積體電路。[^7]1959年，快捷半導體的羅伯特·諾伊斯以平面製程在矽上做出積體電路，元件之間的連線可以直接在晶片表面製作，量產可行性大幅提高。[^7]基爾比因積體電路的發明獲得2000年諾貝爾物理學獎，諾伊斯已於1990年逝世，未能同享這項榮譽。[^7]

1965年，快捷半導體研發主管高登·摩爾觀察到積體電路上的元件數量大約每年翻倍，預測這個速度至少維持10年。[^8]1975年摩爾把預測修正為每2年翻倍，這條經驗法則後來稱為摩爾定律。[^8]摩爾定律不是物理定律，它描述的是產業在成本和技術上的共同目標，半導體業依循這個節奏投資設備和研發長達數十年。[^8]

## 製造

### 晶圓

晶片製造從晶圓開始。[^10]高純度多晶矽熔融後，以柴可拉斯基法拉出單晶矽晶柱，晶柱切片、研磨、拋光後成為晶圓。[^10]量產主流的晶圓直徑是300毫米，厚度不到1毫米，表面平坦度以奈米計算。[^10]一片300毫米晶圓可以切出數百到數千顆晶片，數量取決於單顆晶片的面積。[^10]

### 前段製程

前段製程在晶圓廠的無塵室內進行，把電晶體和金屬連線逐層做上晶圓。[^9]核心步驟包括微影、蝕刻、沉積、離子植入、熱氧化和退火。[^9]微影先在晶圓表面塗上光阻，用紫外光透過光罩把電路圖案投影到光阻上，顯影後留下圖案化的遮罩。[^9]蝕刻移除沒有被光阻保護的材料，沉積在表面生長新的薄膜，離子植入把摻雜原子打進矽晶體指定的區域。[^9]

一層圖案完成後，製程重複下一層，先進晶片的層數可達數十層，總步驟數以千計。[^10]整片晶圓從進廠到完成前段製程通常需要6到8週，複雜產品可長達15週。[^9]先進製程的微影改用極紫外光，光源波長比傳統深紫外光短得多，能刻出的圖案更細。[^10]

### 後段製程

前段製程完成後，晶圓先接受電性測試，標記不良的晶片。[^10]晶圓接著切割成單顆晶粒，晶粒固定在基板上，接出電性連接，再以封裝材料包覆保護。[^10]封裝完成後進行最終測試，通過的晶片才出貨給系統廠商。[^10]先進封裝把多顆晶粒整合在同一封裝內，縮短訊號傳輸距離，[[artificial-intelligence|人工智慧]]加速器普遍採用這種做法。[^15]

## 產業

### 市場規模

2025年全球半導體銷售額達7,917億美元，較2024年的6,305億美元成長25.6%，創歷史新高。[^11]邏輯晶片是最大產品類別，2025年銷售額3,019億美元；記憶體居次，銷售額2,231億美元，兩類產品的成長主要來自人工智慧運算需求。[^11]美國半導體產業協會會長兼執行長約翰·紐佛表示，2026年全球銷售額預計達到約1兆美元。[^11]世界半導體貿易統計組織2025年秋季預測的數字是9,754億美元，成長率26.3%。[^12]

設備市場同步擴張。國際半導體產業協會預測2025年全球半導體製造設備銷售額達1,255億美元，2026年再增至1,381億美元，連續刷新紀錄。[^13]設備支出最大的三個地區依序是[[china|中國]]大陸、[[taiwan|台灣]]和南韓。[^13]

### 分工

半導體產業依商業模式分成幾種角色。整合元件製造商自己設計、自己製造，英特爾和三星屬於這類。[^15]無廠設計公司只做設計，把製造外包，[[nvidia|輝達]]和高通是代表，輝達執行長[[jensen-huang|黃仁勳]]帶領公司把繪圖處理器推向人工智慧運算市場。[^15]晶圓代工廠只做製造，不推出自有品牌晶片，[[tsmc|台積電]]是全球最大的晶圓代工廠。[^15]封裝測試廠負責後段的封裝和測試，台灣廠商在這個環節的全球市占率接近一半。[^15][^16]

### 政策

晶片供應集中在少數地區的風險，使各國政府把半導體列為戰略產業。[^14]美國2022年8月9日簽署《晶片與科學法案》，5年內投入約520億美元支持本土半導體製造和研究，並提供建廠投資稅額抵減。[^14]歐盟、[[japan|日本]]和南韓也推出各自的補貼計畫，爭取晶圓廠落腳。[^14]

## 台灣

[[taiwan|台灣]]是全球晶圓代工和封裝測試最集中的地區。[^15]工研院預估2025年台灣半導體產業產值達新台幣6.5兆元，年成長22%，2026年進一步增至7.1兆元。[^15]晶圓代工是產值最大的環節，2025年約新台幣4.1兆元；封測產值約7,104億元，全球市占率接近一半。[^15][^16]台灣的積體電路設計產值全球排名第二，僅次於美國。[^15]

台積電由[[morris-chang|張忠謀]]於1987年創立，開創專業晶圓代工模式，設計公司不必自建晶圓廠就能取得先進製程產能。[^16]台積電的2奈米製程2025年第4季進入量產，採用環繞閘極奈米片電晶體，取代前幾代的鰭式場效電晶體。[^17]2奈米製程在相同功耗下速度較3奈米製程提升10%到15%，相同速度下功耗降低25%到30%，電晶體密度提高約15%。[^17]量產據點在高雄和新竹，6奈米以下先進產能台灣占全球61%。[^15]
`,
  sources: [
    { title: 'Semiconductor device', url: 'https://www.britannica.com/technology/semiconductor-device', publisher: '大英百科全書', accessDate: '2026-12-17' },
    { title: 'What Is a Semiconductor? Band Gap, Doping, Materials, and Devices', url: 'https://www.wevolver.com/article/what-is-a-semiconductor-band-gap-doping-materials-and-devices', publisher: 'Wevolver', accessDate: '2026-12-17' },
    { title: 'Solid-state device', url: 'https://www.britannica.com/technology/solid-state-device', publisher: '大英百科全書', accessDate: '2026-12-17' },
    { title: 'Department of Energy Announces 21 New Projects to Develop High-Performance Circuits for Industrial, Consumer Use', url: 'https://www.energy.gov/articles/department-energy-announces-21-new-projects-develop-high-performance-circuits-industrial', publisher: '美國能源部', date: '2017-08-23', accessDate: '2026-12-17' },
    { title: '15.4: Diodes, LEDs and Solar Cells', url: 'https://chem.libretexts.org/Courses/Williams_School/Chemistry_II/15%3A_Conductivity_and_Magnetism/15.04%3A_Diodes_LEDs_and_Solar_Cells', publisher: 'Chemistry LibreTexts', accessDate: '2026-12-17' },
    { title: 'The Nobel Prize in Physics 1956', url: 'https://www.nobelprize.org/prizes/physics/1956/summary/', publisher: '諾貝爾獎官方網站', accessDate: '2026-12-17' },
    { title: 'The Invention of the Transistor', url: 'https://historian.info/articles/the-invention-of-the-transistor', publisher: 'Historian', accessDate: '2026-12-17' },
    { title: "Moore's law", url: 'https://Www.britannica.com/print/article/705881', publisher: '大英百科全書', accessDate: '2026-12-17' },
    { title: 'Device Fabrication', url: 'https://www.iue.tuwien.ac.at/phd/simonka/Device-Fabrication.html', publisher: '維也納工業大學微電子研究所', accessDate: '2026-12-17' },
    { title: 'What Is Front-End Processing? 8 Steps, Wafer to Chip', url: 'https://www.vlsi.kr/en/semiconductor-frontend-process-pillar-en/', publisher: 'VLSI.kr', accessDate: '2026-12-17' },
    { title: 'Global Annual Semiconductor Sales Increase 25.6% to $791.7 Billion in 2025', url: 'https://www.semiconductors.org/global-annual-semiconductor-sales-increase-25-6-to-791-7-billion-in-2025/', publisher: '美國半導體產業協會', date: '2026-02-06', accessDate: '2026-12-17' },
    { title: 'Global Semiconductor Market Approaches USD 1 Trillion in 2026', url: 'https://www.wsts.org/esraCMS/extension/media/f/WST/7310/WSTS_FC-Release-2025_11.pdf', publisher: '世界半導體貿易統計組織', date: '2025-12-02', accessDate: '2026-12-17' },
    { title: 'SEMI Reports Global Total Semiconductor Equipment Sales Forecast to Reach $125.5 Billion in 2025', url: 'https://www.semi.org/en/semi-press-release/semi-reports-global-total-semiconductor-equipment-sales-forecast-to-reach-125.5-billion-dollars-in-2025', publisher: '國際半導體產業協會', date: '2025-07-22', accessDate: '2026-12-17' },
    { title: 'On One Year Anniversary, Cantwell Says CHIPS and Science Act Seeding US Manufacturing, Innovation Resurgence', url: 'https://www.commerce.senate.gov/press/dem/release/on-one-year-anniversary-cantwell-says-chips-and-science-act-seeding-us-manufacturing-innovation-resurgence/', publisher: '美國參議院商業、科學暨交通委員會', accessDate: '2026-12-17' },
    { title: 'AI引爆算力競賽：台灣半導體產值邁7兆', url: 'https://talk.ltn.com.tw/article/breakingnews/5307320', publisher: '自由評論網（轉載《工業技術與資訊》）', accessDate: '2026-12-17' },
    { title: '童振源專文》台灣晶片領導力：全球科技經濟的戰略核心', url: 'https://newtalk.tw/news/view/2025-11-30/1007247', author: '童振源', publisher: 'Newtalk新聞', date: '2025-11-30', accessDate: '2026-12-17' },
    { title: "TSMC's 2nm N2 process officially enters volume production", url: 'https://www.techspot.com/news/110755-tsmc-2nm-n2-process-officially-enters-volume-production.html', publisher: 'TechSpot', accessDate: '2026-12-17' },
  ],
  relatedIds: [],
};
