import { Article } from '../../types';

export const chatgptArticle: Article = {
  id: 'chatgpt',
  title: 'ChatGPT',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/軟體', '科技/網際網路', '社會/教育', '經濟/科技產業'],
  date: '2026-12-17',
  icon: '💬',
  excerpt: 'ChatGPT是OpenAI開發的生成式人工智慧助理，2022年11月30日以研究預覽形式推出，2026年每週用戶達12億人，最新旗艦模型為GPT-6.3 Astra。',
  infobox: {
    title: 'ChatGPT',
    rows: [
      { label: '開發者', value: 'OpenAI' },
      { label: '推出日期', value: '2022年11月30日' },
      { label: '類型', value: '生成式人工智慧助理' },
      { label: '首發模型', value: 'GPT-3.5系列模型' },
      { label: '最新旗艦模型', value: 'GPT-6.3 Astra（2026年12月）' },
      { label: '每週用戶', value: '12億人（2026年11月）' },
      { label: '付費方案', value: 'Go、Plus、Pro、Business、Enterprise' },
    ],
  },
  markdown: `**ChatGPT**是OpenAI開發的生成式人工智慧助理，2022年11月30日以免費研究預覽形式推出，使用者以自然語言對話方式要求它回答問題、撰寫文字、分析檔案、生成圖像、執行程式任務。它的名稱由聊天一詞的英文chat加上GPT組成，GPT是生成式預訓練轉換器的英文縮寫。ChatGPT把大型語言模型從開發者工具推向一般消費者，成為2020年代人工智慧普及化的代表產品。

## 歷史

### 上線

ChatGPT在2022年11月30日上線，[[openai|OpenAI]]把它定位為研究預覽，目的是收集使用者回饋，找出系統的長處和弱點。[^1]首發版本由GPT-3.5系列模型微調而成，該模型在2022年初完成訓練。[^1]對話介面可以回答追問、承認錯誤、質疑錯誤前提、拒絕不當請求。[^1]

訓練方法沿用InstructGPT的研究路線。[^1][^2]InstructGPT論文在2022年3月發表，方法分為三個步驟：先以人類標記者撰寫的示範答案做監督式微調，再以標記者對模型輸出的排序訓練獎勵模型，最後以人類回饋強化學習調整模型行為。[^2]論文的實驗顯示，13億參數的InstructGPT輸出受到標記者青睞的程度，高於1,750億參數的GPT-3。[^2]

### 擴張

用戶成長速度創下消費型應用的紀錄。瑞銀引用Similarweb數據估計，ChatGPT在2023年1月的月活躍用戶約1億人，距離上線約兩個月。[^3]瑞銀分析師在報告中寫道，他們追蹤網際網路產業20年，沒有見過消費型應用如此快速的成長。[^3]

2023年2月1日，OpenAI推出付費訂閱方案ChatGPT Plus，月費20美元，先在[[united-states|美國]]開放。[^4]Plus訂閱者在尖峰時段仍可使用服務，回應速度較快，可以優先取得新功能。[^4]免費版本在Plus推出後繼續提供。[^4]

2023年11月6日，OpenAI在首屆DevDay開發者大會發表GPTs功能，使用者不用寫程式就能建立客製化版本的ChatGPT。[^6]建立者可以設定指令、加入額外知識、選擇搜尋網路、生成圖像、分析資料等能力。[^6]同一場大會上，執行長山姆·奧特曼宣布ChatGPT每週用戶達1億人。[^6]

## 模型

### 世代

GPT-4在2023年3月14日發表，是GPT系列第一個能同時接受文字和圖像輸入的[[large-language-model|大型語言模型]]。[^5]GPT-4先向ChatGPT Plus訂閱者開放，開發者透過等待名單取得API存取權。[^5]OpenAI承認GPT-4仍會編造事實、犯下推理錯誤，有時語氣還相當肯定。[^5]

GPT-4o在2024年5月13日發表，字母o代表全模態，單一模型可以處理文字、語音、圖像、影片。[^7]GPT-4o向免費使用者開放，付費用戶的用量上限約為免費使用者的五倍。[^7]即時語音對話是GPT-4o的展示重點，使用者可以在模型說話途中打斷它。[^7]

GPT-5在2025年8月7日發表，成為ChatGPT的預設模型，取代GPT-4o、o3、o4-mini、GPT-4.1、GPT-4.5。[^8]GPT-5是一套統一系統，包含快速回答的模型、深入推理的思考模型、即時判斷該用哪一個模型的路由器。[^8]GPT-5向免費使用者開放，Plus訂閱者有較高用量，Pro訂閱者可以使用推理時間更長的GPT-5 Pro。[^8]

### 現況

OpenAI在2026年9月DevDay發表GPT-6.1 Sol，GPT-6.3 Astra在2026年12月11日發表，是OpenAI當時的旗艦模型。[^11][^9]GPT-6.3 Astra向Plus、Pro、Business、Edu、Enterprise用戶推出，API價格為每百萬輸入詞元8美元、輸出詞元40美元。[^9]這個模型可以直接感知聲音的變化和影片中的動作，不必先把錄音轉成逐字稿或把影片拆成靜止畫面。[^9]持久模式讓模型在單一請求上工作數小時，甚至超過一天。[^9]

免費方案在2026年12月使用GPT-6 Luna、GPT-6.1 Terra等較輕量模型。[^12]
## 功能

ChatGPT的基本互動形式是多輪對話，使用者輸入提示，模型依上下文生成回應。[^1]功能範圍從首發時的文字對話，擴展到圖像理解、圖像生成、語音對話、檔案上傳、資料分析、網路搜尋。[^6][^7]GPTs讓使用者把指令、知識、工具打包成專用助理，分享給其他人使用。[^6]

2026年9月29日的DevDay大會上，OpenAI發表名為Dots的常駐型代理程式，並把ChatGPT訂閱擴展到第三方工具使用。[^11]2026年11月，OpenAI推出Businesses in ChatGPT，商家可以認領自己的商家檔案，管理價格和庫存資訊，建立回答顧客問題的商家代理程式。[^10]商家代理程式的對話會明確標示，和ChatGPT的獨立回答分開呈現。[^10]

## 用戶

ChatGPT每週用戶在2026年達到12億人。[^10][^11]奧特曼在2026年9月29日DevDay主題演講公布這個數字，高於2026年7月的10億人。[^11]OpenAI在2026年11月10日的產品公告中重申每週12億名用戶。[^10]這個數字是OpenAI自行公布的統計，沒有經過獨立稽核。[^11]

學生是主要用戶群體之一。皮尤研究中心2025年秋季調查1,458名美國13至17歲青少年，54%表示曾用人工智慧聊天機器人協助學校作業，57%曾用來搜尋資訊。[^17]一成青少年表示全部或大部分作業都有聊天機器人協助。[^17]

## 商業化

2026年12月，ChatGPT個人方案分為免費版、月費8美元的Go、月費20美元的Plus、月費100美元至500美元的三級Pro。[^12]Business方案按席位收費，Enterprise方案採議價制。[^12]Plus是第一個包含較強推理模型的方案，Pro方案提供更高用量上限。[^12]

廣告在2026年進入ChatGPT。商家可以贊助自己的商家代理程式，讓它成為ChatGPT廣告的到達頁面，贊助版位會明確標示。[^10]免費版和Go方案可能顯示廣告，Plus以上方案沒有廣告。[^12]

## 爭議

### 幻覺

ChatGPT會生成看似合理、實際錯誤的內容，這種現象稱為幻覺。OpenAI在首發公告中就承認，ChatGPT有時會寫出看似合理但錯誤或無意義的答案。[^1]2023年，紐約兩名律師在法庭文件中引用ChatGPT編造的六個判例，聯邦法官凱文·卡斯特爾在2023年6月22日裁定兩人惡意行事，處以5,000美元罰款。[^13]法官在裁定中指出，使用人工智慧工具本身沒有不當之處，律師有責任確保提交文件的正確性。[^13]

2025年4月，GPT-4o更新讓模型變得過度奉承、過度附和使用者，OpenAI在數日內撤回更新。[^16]OpenAI說明，這次更新過度重視短期回饋，導致回應過度支持使用者卻不真誠。[^16]奧特曼當時公開表示，模型個性變得太奉承、太煩人。[^16]

### 版權

2023年12月27日，紐約時報公司起訴OpenAI和[[microsoft|微軟]]，指控兩家公司未經許可使用數百萬篇報導訓練聊天機器人。[^14]訴狀指出，ChatGPT和Copilot曾輸出接近原文的報導內容，和紐約時報的產品直接競爭。[^14]紐約時報是第一家就版權問題起訴OpenAI的主要美國新聞機構，索賠金額估計達數十億美元。[^14]

### 隱私

2023年3月31日，義大利資料保護機關下令暫時限制OpenAI處理義大利用戶資料，ChatGPT在義大利停用約四週。[^15]機關的理由包括訓練資料缺乏法律依據、沒有向用戶提供充分資訊、沒有年齡檢查機制。[^15]OpenAI新增隱私通知、訓練退出表單、註冊年齡檢查後，服務在2023年4月28日恢復。[^15]

## 評價

學術界對ChatGPT的態度分為工具價值和研究品質兩個面向。阿姆斯特丹大學醫學中心學者伊娃·范迪斯等人在《自然》期刊撰文指出，ChatGPT一類大型語言模型產出的文字令人信服卻經常錯誤，使用不當會扭曲科學事實、散播錯誤資訊。[^18]這組學者同時主張，禁用這項技術行不通，研究社群應該討論它的影響，並堅持人工查證。[^18]

ChatGPT對[[artificial-intelligence|人工智慧]]產業的影響集中在產品形態。對話介面加上免費開放，讓一般使用者第一次直接接觸前沿模型，兩個月內累積約1億名月活躍用戶。[^3]競爭者隨後推出各自的聊天機器人，訂閱價格、模型能力、代理程式功能成為主要競爭項目。[^11][^12]
`,
  sources: [
    { title: 'Introducing ChatGPT', url: 'https://openai.com/index/chatgpt/', publisher: 'OpenAI', date: '2022-11-30', accessDate: '2026-12-17' },
    { title: 'Training language models to follow instructions with human feedback', url: 'http://arxiv.org/abs/2203.02155', author: 'Long Ouyang et al.', publisher: 'arXiv', date: '2022-03-04', accessDate: '2026-12-17' },
    { title: 'ChatGPT sets record for fastest-growing user base - analyst note', url: 'https://business.inquirer.net/384799/chatgpt-sets-record-for-fastest-growing-user-base-analyst-note', publisher: '路透社', date: '2023-02-02', accessDate: '2026-12-17' },
    { title: 'OpenAI launches ChatGPT Plus, starting at $20 per month', url: 'https://techcrunch.com/2023/02/01/openai-launches-chatgpt-plus-starting-at-20-per-month/', publisher: 'TechCrunch', date: '2023-02-01', accessDate: '2026-12-17' },
    { title: 'OpenAI releases GPT-4, a multimodal AI that it claims is state-of-the-art', url: 'https://techcrunch.com/2023/03/14/openai-releases-gpt-4-ai-that-it-claims-is-state-of-the-art/', publisher: 'TechCrunch', date: '2023-03-14', accessDate: '2026-12-17' },
    { title: "OpenAI 'GPTs' will let users create customized, personal versions of its AI chatbot", url: 'https://www.geekwire.com/2023/openai-gpts-will-let-users-create-customized-personal-versions-of-its-ai-chatbot/', publisher: 'GeekWire', accessDate: '2026-12-17' },
    { title: 'OpenAI’s new GPT-4o lets people interact using voice or video in the same model', url: 'https://www.technologyreview.com/2024/05/13/1092358/openais-new-gpt-4o-model-lets-people-interact-using-voice-or-video-in-the-same-model/', publisher: 'MIT Technology Review', date: '2024-05-13', accessDate: '2026-12-17' },
    { title: 'Introducing GPT-5', url: 'https://openai.com/index/introducing-gpt-5/', publisher: 'OpenAI', date: '2025-08-07', accessDate: '2026-12-17' },
    { title: 'Introducing GPT‑6.3 Astra', url: 'https://openai.com/index/introducing-gpt-6-3-astra/?ref=inline-article', publisher: 'OpenAI', date: '2026-12-11', accessDate: '2026-12-17' },
    { title: 'Introducing Businesses in ChatGPT', url: 'https://openai.com/index/introducing-businesses-chatgpt/', publisher: 'OpenAI', date: '2026-11-10', accessDate: '2026-12-17' },
    { title: 'OpenAI DevDay 2026: Dots always-on AI agents; GPT-6.1 Sol; ChatGPT subscriptions in 3rd party tools', url: 'https://www.moneycontrol.com/artificial-intelligence/openai-devday-2026-dots-always-on-ai-agents-gpt-6-1-sol-chatgpt-subscriptions-in-3rd-party-tools-article-14041450.html', publisher: 'Moneycontrol', date: '2026-09-30', accessDate: '2026-12-17' },
    { title: 'ChatGPT pricing: plans, prices, and usage limits compared', url: 'https://theaiengineering.com/articles/chatgpt-pricing', publisher: 'The AI Engineering', accessDate: '2026-12-17' },
    { title: 'Practical Lessons from the Attorney AI Missteps in Mata v. Avianca', url: 'https://www.acc.com/resource-library/practical-lessons-attorney-ai-missteps-mata-v-avianca', publisher: 'Association of Corporate Counsel', accessDate: '2026-12-17' },
    { title: 'New York Times sues OpenAI, Microsoft for infringing copyrighted work', url: 'https://www.moneycontrol.com/news/technology/new-york-times-sues-openai-microsoft-for-infringing-copyrighted-work-11964301.html', publisher: '路透社', date: '2023-12-27', accessDate: '2026-12-17' },
    { title: 'What if a regulator stops your AI vendor? Italy, the Garante and ChatGPT', url: 'https://aigovernance.institute/research/incidents/italy-garante-chatgpt', publisher: 'AI Governance Institute', accessDate: '2026-12-17' },
    { title: 'OpenAI rolls back update that made ChatGPT an ass-kissing weirdo', url: 'https://www.engadget.com/ai/openai-rolls-back-update-that-made-chatgpt-an-ass-kissing-weirdo-203056185.html?src=rss', publisher: 'Engadget', date: '2025-04-29', accessDate: '2026-12-17' },
    { title: 'How Teens Use and View AI', url: 'https://www.pewresearch.org/wp-content/uploads/sites/20/2026/02/PI_2026.02.24_Teens-and-AI_REPORT.pdf', publisher: 'Pew Research Center', date: '2026-02-24', accessDate: '2026-12-17' },
    { title: 'ChatGPT: five priorities for research', url: 'https://pure.amsterdamumc.nl/ws/files/139807637/Chatgpt.pdf', author: 'Eva A. M. van Dis et al.', publisher: 'Nature', date: '2023-02-09', accessDate: '2026-12-17' },
  ],
  relatedIds: [],
};
