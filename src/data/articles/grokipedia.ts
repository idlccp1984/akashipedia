import { Article } from '../../types';

export const grokipediaArticle: Article = {
  id: 'grokipedia',
  title: 'Grokipedia',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/網路平台', '文化/百科全書', '社會/資訊傳播', '政治/美國政治'],
  date: '2026-12-20',
  icon: '📚',
  excerpt: 'Grokipedia是xAI於2025年10月27日推出的AI生成線上百科全書，由Grok生成條目，2026年9月更新至0.3版，站方計數器顯示約609萬篇條目。',
  infobox: {
    title: 'Grokipedia',
    subtitle: 'AI生成線上百科全書',
    rows: [
      { label: '推出日期', value: '2025年10月27日' },
      { label: '營運公司', value: 'xAI（後稱SpaceXAI）' },
      { label: '創辦人', value: '伊隆·馬斯克' },
      { label: '內容生成', value: 'Grok大型語言模型' },
      { label: '目前版本', value: '0.3（2026年9月30日）' },
      { label: '條目數量', value: '6,092,140篇（站方計數器）' },
      { label: '網站網址', value: 'grokipedia.com' },
      { label: '編輯方式', value: '讀者建議、Grok審核' },
    ],
  },
  markdown: `**Grokipedia**是xAI推出的AI生成線上百科全書，於2025年10月27日以0.1版上線，條目主要由大型語言模型Grok生成。創辦人伊隆·馬斯克把該站定位為維基百科的替代方案；研究者與媒體查核指出條目大量衍生自維基百科，引用品質與事實錯誤引發爭議。2026年9月30日該站更新至0.3版，站方計數器顯示6,092,140篇條目。

## 背景

[[elon-musk|伊隆·馬斯克]]長期批評[[wikipedia|維基百科]]帶有意識形態偏見，2024年指控該站遭極左派人士掌控，呼籲外界停止捐款[^1]。2025年9月，美國白宮人工智慧顧問大衛·薩克斯在All-In高峰會建議把[[grok|Grok]]重寫後的知識公開為「Grokipedia」，理由是維基百科偏見嚴重、修正內容常遭回退[^2]。馬斯克隨後在X宣布[[xai|xAI]]正在開發Grokipedia，稱該計畫是xAI理解宇宙目標的必要步驟，會大幅優於維基百科[^2]。

馬斯克原訂2025年9月底發布，後來延後上線，理由是清除宣傳內容；上線後他表示，Grok與Grokipedia.com的目標是追求全部真相[^1]。

## 歷史

Grokipedia於2025年10月27日上線0.1版，當日晚間已有超過88萬5,000篇文章，英文維基百科同期超過700萬篇[^1]。馬斯克表示未來1.0版會好上10倍，宣稱0.1版已經比維基百科更好，並稱Grokipedia.com完全開源，任何人可免費使用[^3]。上線初期網站一度因流量湧入而短暫當機，部分條目標示改編自維基百科，授權為創用CC姓名標示—相同方式分享4.0[^4]。

2025年11月21日，Grokipedia推出0.2版，登入使用者可提出編輯建議，由Grok審核後決定是否實施，站方宣稱提供即時更新[^5]。馬斯克在2025年10月31日的All-In節目說明，團隊指示Grok檢視維基百科熱門100萬篇條目，進行新增、修改與刪除，研究網路公開資料後修正錯誤、補充脈絡[^6]。

2026年3月至4月，Grokipedia的編輯處理逐步停止。研究者蕾妮·迪雷斯塔與羅納德·羅伯遜在《Lawfare》發表分析，檢視34,519個頁面、225,496項建議，發現2026年4月24日前後之後近乎沒有建議獲核准或駁回，13,002項建議停留在審核中，站方未公開說明[^7]。2026年9月下旬，Grokipedia恢復處理部分建議與事實查核，9月30日推出0.3版，新增標誌、精選條目、熱門閱讀與最新編輯追蹤，設計主管班吉·泰勒稱之為煥然一新的Grokipedia[^8][^9]。

## 運作

Grokipedia條目由[[grok|Grok]]生成、重寫與查核，讀者不能直接編輯條目，只能登入後提出修正或新條目建議，由Grok核准或駁回[^5][^10]。條目頁面標示「經Grok事實查核」字樣與查核時間，版面採標題、章節與文末參考資料的百科格式[^6]。歐洲數位媒體觀測站指出，該站與維基百科最大的差異在創作流程：維基百科由使用者編輯、修正與擴充，Grokipedia由生成式模型撰寫，註冊使用者只能提出建議[^10]。

Grokipedia部分內容衍生自維基百科。康乃爾科技學院研究者哈羅德·崔德曼與亞歷克西奧斯·曼扎里斯抓取883,858篇上線初期條目，發現約56%帶有創用CC授權標示，內容與對應維基百科條目高度相似；未帶標示的條目平均相似度同樣偏高，篇幅更長[^11]。[[baidu-baike|百度百科]]等傳統線上百科依賴平台審核與使用者投稿，Grokipedia把審核權集中在單一模型，透明度與責任歸屬因此成為討論焦點[^10]。

## 規模

Grokipedia上線時約88萬5,279篇條目，2026年1月中旬站方計數突破600萬篇，公開計數器長期顯示6,092,140篇[^4][^10]。該數字來自站方計數，xAI未公布獨立稽核方法，條目定義、重寫、合併與刪除規則未完整公開，外部研究者提醒不宜把計數視為經查證的總量[^5]。Ahrefs在2026年3月估計，維基百科每月自然搜尋瀏覽量約21億次，Grokipedia約130萬次，差距約1,615倍[^12]。

Grokipedia的內容開始被其他人工智慧系統引用。《衛報》2026年1月測試發現，[[chatgpt|ChatGPT]]的GPT-5.2模型在十多個問題中9次引用Grokipedia，題目包括伊朗政治結構、歷史學家理查·埃文斯生平，[[claude|Claude]]同樣曾在石油生產、蘇格蘭愛爾啤酒等題目引用該站[^13]。OpenAI發言人回應《衛報》稱，ChatGPT網路搜尋設計為取材廣泛的公開來源與觀點[^13]。

## 研究

崔德曼與曼扎里斯2025年11月發表預印本論文，結論指出Grokipedia條目比英文維基百科對應條目更長，引用來源更多，低可信度來源比例更高[^11]。法新社引述該研究報導，Grokipedia引用白人至上主義網站Stormfront 42次、陰謀論網站InfoWars 34次，英文維基百科同期對照資料未引用這兩個網站；研究者寫道，該站的來源把關大致已被移除[^14]。研究同時發現，Grokipedia約1,050次引用使用者與Grok機器人的對話作為來源，引用馬斯克X帳號與Grok帳號的情形反覆出現[^11][^14]。

都柏林聖三一學院與都柏林科技大學研究者塞伊德·穆罕默迪、塔哈·亞塞里2026年在《美國國家科學院院刊》發表同儕審查研究，比較17,790組配對條目，發現約66%的Grokipedia條目改寫幅度較大，篇幅更長、句構更複雜、每字參考資料更少[^15]。該研究指出，整體引用新聞來源的政治傾向與維基百科相近，偏左來源仍占多數；改寫幅度大的條目出現相對右移，宗教、歷史、文學與藝術題目最明顯，結論稱為選擇性分歧，不是全面去偏見[^15][^16]。

## 爭議

支持者以馬斯克、大衛·薩克斯與俄羅斯思想家亞歷山大·杜金為代表。杜金稱讚Grokipedia關於他的條目中立、客觀、準確，批評維基百科對應條目完全偏頗、帶有誹謗性質，法新社把杜金的反應列為多名右翼人物歡迎該站上線的例子[^17]。馬斯克主張Grokipedia追求真相，未來廣度、深度與準確度會超越維基百科數個數量級[^6]。

批評者包括維基媒體基金會、PolitiFact與尼曼新聞實驗室。維基媒體基金會發言人瓜達米賴·馬詹格告訴法新社，維基百科有透明政策、嚴格志工監督與持續改進文化，人類創造的知識正是人工智慧公司生成內容的依靠，連Grokipedia都需要維基百科存在[^17]。PolitiFact在2025年11月查核發現，Grokipedia偏離維基百科的新增內容常缺乏引用、未附參考資料，或引入誤導性、帶意見的說法，部分條目複製維基百科時刪去引用清單[^6]。

尼曼新聞實驗室的比爾·阿代爾2026年11月指出，Grokipedia一篇關於他的條目把他與同名棒球教練混為同一人；阿代爾批評條目錯誤多、篇幅過長，同時承認該站補充了維基百科缺少的脈絡[^18]。迪雷斯塔與羅伯遜批評，2026年編輯凍結期間站方未告知使用者，Grokipedia既不可觀察、也無法究責；[[spacex|SpaceX]]吸收xAI、組織改稱SpaceXAI的時間與凍結相近，公開資料未證實兩者因果關係[^7]。

## 現況

截至2026年12月，Grokipedia維持0.3版運作，首頁顯示精選條目、熱門閱讀與最新編輯，條目頁保留經Grok查核的標示[^8][^9]。站方計數器顯示6,092,140篇條目，該數字自2026年1月以來長期未變，與編輯凍結、恢復更新的歷程並存，條目總量是否反映實際可查閱頁面仍待站方說明[^10][^12]。馬斯克承諾的1.0版尚未推出，改名為「銀河百科全書」的計畫未實現，xAI未公布完整的條目生成、來源排序與錯誤修正規則[^3][^5]。`,
  sources: [
    { title: '挑戰維基百科 馬斯克推AI編輯Grokipedia', url: 'https://www.cna.com.tw/news/aopl/202510280258.aspx', publisher: '中央通訊社', date: '2025-10-28', accessDate: '2026-12-20' },
    { title: 'Grokipedia will be Elon Musk’s version of Wikipedia', url: 'https://www.notebookcheck.net/Grokipedia-will-be-Elon-Musk-s-version-of-Wikipedia.1129364.0.html', publisher: 'Notebookcheck', accessDate: '2026-12-20' },
    { title: 'Elon Musk launches Grokipedia, says it’s truthful, independent and open-source', url: 'https://www.cnbctv18.com/technology/elon-musk-launches-grokipedia-says-its-truthful-independent-and-open-source-19728977.htm', publisher: 'CNBC TV18', date: '2025-10-28', accessDate: '2026-12-20' },
    { title: 'Elon Musk’s Grokipedia is here, hoping you’ll ditch Wikipedia', url: 'https://www.digitaltrends.com/cool-tech/elon-musks-grokipedia-is-hoping-youll-ditch-wikipedia/', publisher: 'Digital Trends', accessDate: '2026-12-20' },
    { title: 'Grokipedia Explained: Musk’s AI Wikipedia Alternative', url: 'https://www.itechguides.com/musk-takes-on-wikipedia-with-ai-generated-grokipedia-what-to-know/', publisher: 'iTechGuides', accessDate: '2026-12-20' },
    { title: 'What’s Grokipedia, Musk’s AI-powered rival to Wikipedia?', url: 'https://www.aljazeera.com/news/2025/11/16/whats-grokipedia-musks-ai-powered-rival-to-wikipedia', publisher: 'Al Jazeera', date: '2025-11-16', accessDate: '2026-12-20' },
    { title: 'Musk’s Grokipedia isn’t updating anymore. No edits since April, say researchers', url: 'https://theprint.in/feature/grokipedia-elon-musk-no-edits-since-april-wikipedia/3008053/', publisher: 'ThePrint', date: '2026-08-07', accessDate: '2026-12-20' },
    { title: 'Elon Musk’s Grokipedia Gets A Newly Refreshed Design', url: 'https://www.etvbharat.com/en/technology/grokipedia-update-elon-musk-spacexai-wikipedia-rival-enn26100101581', publisher: 'ETV Bharat', date: '2026-10-01', accessDate: '2026-12-20' },
    { title: 'Elon Musk’s Grokipedia Is Updating Again in Latest AI Encyclopedia Update', url: 'https://www.itechpost.com/articles/237453/20260930/elon-musks-grokipedia-updating-again-latest-ai-encyclopedia-update.htm', publisher: 'iTechPost', date: '2026-09-30', accessDate: '2026-12-20' },
    { title: 'Elon Musk’s latest move: an online encyclopedia that uses AI to verify facts', url: 'https://edmo.eu/blog/elon-musks-latest-move-an-online-encyclopedia-that-uses-ai-to-verify-facts/', publisher: 'European Digital Media Observatory', accessDate: '2026-12-20' },
    { title: 'What did Elon change? A comprehensive analysis of Grokipedia', url: 'https://arxiv.org/abs/2511.09685?context=cs', publisher: 'arXiv', date: '2025-11-12', accessDate: '2026-12-20' },
    { title: 'Wikipedia vs Grokipedia: 5x the Pages, 70x the Citations, 1615x the Traffic', url: 'https://ahrefs.com/blog/wikipedia-vs-grokipedia/', publisher: 'Ahrefs', date: '2026-03-03', accessDate: '2026-12-20' },
    { title: 'ChatGPT begins citing Elon Musk’s Grokipedia, triggering fears over AI misinformation', url: 'https://m.economictimes.com/tech/artificial-intelligence/chatgpt-begins-citing-elon-musks-grokipedia-triggering-fears-over-ai-misinformation/articleshow/127531116.cms', publisher: 'The Economic Times', accessDate: '2026-12-20' },
    { title: 'Musk’s Grokipedia leans on questionable sources, study says', url: 'https://techxplore.com/news/2025-11-musk-grokipedia-sources.pdf', publisher: 'Tech Xplore（法新社）', date: '2025-11-15', accessDate: '2026-12-20' },
    { title: 'Selective divergence between Grokipedia and Wikipedia articles', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13187788/', publisher: 'Proceedings of the National Academy of Sciences', date: '2026-05-15', accessDate: '2026-12-20' },
    { title: 'Grokipedia study', url: 'https://www.tcd.ie/soham/news-and-events/news-2026/grokipedia-study', publisher: 'Trinity College Dublin', date: '2026-05-19', accessDate: '2026-12-20' },
    { title: 'Elon Musk launches Grokipedia to rival left-biased Wikipedia', url: 'https://www.scmp.com/news/world/united-states-canada/article/3330689/elon-musk-launches-grokipedia-rival-left-biased-wikipedia', publisher: 'South China Morning Post（法新社）', date: '2025-10-29', accessDate: '2026-12-20' },
    { title: 'Elon Musk’s Grokipedia is littered with mistakes. But Wikipedia could still learn some things from it.', url: 'https://www.niemanlab.org/2026/11/elon-musks-grokipedia-is-littered-with-mistakes-but-wikipedia-could-still-learn-something-from-it/', publisher: 'Nieman Journalism Lab', accessDate: '2026-12-20' },
  ],
  relatedIds: ['grok', 'elon-musk', 'claude', 'gemini', 'baidu-baike'],
};
