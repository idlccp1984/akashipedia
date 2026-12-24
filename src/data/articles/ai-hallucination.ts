import { Article } from '../../types';

export const aiHallucinationArticle: Article = {
  id: 'ai-hallucination',
  title: '人工智慧幻覺',
  aliases: ['AI幻覺', '幻覺（人工智慧）', 'AI hallucination', 'confabulation'],
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/大型語言模型'],
  date: '2026-12-25',
  icon: '🌀',
  excerpt: '人工智慧幻覺指生成式AI以自信流暢的語氣產生錯誤或無依據的內容，是大型語言模型的主要可靠性問題之一。',
  infobox: {
    title: '人工智慧幻覺',
    subtitle: '生成式AI的錯誤生成現象',
    rows: [
      { label: '英文', value: 'AI hallucination' },
      { label: 'NIST用語', value: 'confabulation（虛構）' },
      { label: '定義', value: '自信陳述但錯誤或無依據的生成內容' },
      { label: '常見形式', value: '捏造引用、錯誤日期、虛構人物與事件' },
      { label: '主要成因', value: '機率預測生成、訓練與評測獎勵猜測' },
      { label: '緩解方法', value: '檢索增強生成、來源查核、允許拒答' },
      { label: '關聯條目', value: '大型語言模型', articleId: 'large-language-model' },
    ],
  },
  markdown: `**人工智慧幻覺**（AI hallucination）指[[artificial-intelligence|人工智慧]]系統，特別是[[large-language-model|大型語言模型]]，以流暢自信的語氣產生錯誤、捏造或無依據內容的現象。美國國家標準暨技術研究院（NIST）在2024年的生成式AI風險框架中改用「虛構」（confabulation）一詞，定義為「自信陳述但錯誤或虛假、可能誤導使用者的內容」，並將其列為生成式AI的12項主要風險之一[^1]。[[openai|OpenAI]]則定義為「語言模型產生的、看似合理但錯誤的陳述」[^2]。

## 類型

研究文獻將幻覺分為兩大類。**事實性幻覺**與可查證的現實矛盾或憑空捏造，例如錯誤的日期、人物生平或不存在的論文引用；**忠實性幻覺**則與使用者提供的資料或指令不一致，例如摘要加入原文沒有的內容，或前後說法互相矛盾[^6][^8]。捏造引用是常見形式：模型會生成格式完整、作者與期刊俱全、但實際不存在的文獻，NIST警告這類虛構引用會提高使用者對錯誤結論的信任[^1][^9]。

## 成因

語言模型的基本運作是依訓練資料的統計分布預測下一個詞元，而非查證事實，因此輸出可能流暢卻不正確[^1]。2025年OpenAI與喬治亞理工學院的研究指出，幻覺源於統計壓力：預訓練文本沒有真假標籤，罕見事實（如某人的生日）缺乏可學習的規律，模型只能猜測；後續評測多只獎勵答對、不扣猜錯的分數，使模型被訓練成「寧可猜也不要說不知道」[^2][^3]。該研究主張，即使訓練資料完全無誤，幻覺仍會因分類錯誤的統計下限而存在，緩解之道包括修改評測計分方式、獎勵承認不確定[^2]。

## 案例與影響

2023年美國紐約南區聯邦法院的Mata v. Avianca案中，律師提交由[[chatgpt|ChatGPT]]生成的虛構判例引用，法院認定其行為出於惡意，判處律師與事務所共5,000美元罰款，並要求向當事人與被冒名的法官致函說明[^4][^5]。此案成為法律界使用生成式AI必須查證的代表性案例。醫療、新聞、學術等高風險領域同樣面臨幻覺風險，NIST建議在重大決策情境加強監測與人工查核[^1][^10]。

## 緩解方法

常見緩解手段包括：**檢索增強生成**（RAG），先從外部資料庫檢索文件再據以生成，使回答錨定在可查證來源；要求模型附引用並逐句對照原文；允許模型在不確定時拒答或表達信心程度；以及以人工審核把關重要輸出[^6][^7]。台灣的[[taihu|臺鵠]]與[[taide|TAIDE]]等在地模型計畫，也以史料檢索、逐句出處等方式降低幻覺風險。不過研究指出，RAG系統本身仍可能幻覺，檢索到的資料錯誤或模型誤讀都會產生新錯誤，因此查證不能完全外包給工具[^6][^11]。

## 測量與評測

幻覺難以用單一數字衡量，因為發生率隨模型、任務與測量方法而異。研究社群發展出TruthfulQA、HaluEval等基準，檢測模型在事實問題、摘要忠實度與引用正確性上的表現[^6]。OpenAI的研究指出，多數主流評測只以正確率計分，猜錯與拒答同分，形同獎勵猜測；其建議是修改計分規則，讓承認不確定獲得部分分數，並在題目中明示信心門檻[^2][^3]。使用者端的實務原則則是：流暢與附引用都不保證正確，重要事實應回原始來源核對[^9][^11]。

## 與其他錯誤的區別

幻覺與一般軟體錯誤不同：它不是程式當機，而是生成機制本身的產物，同一套產生正確文字的機制也會產生看似正確的假文字[^8]。幻覺也不同於刻意造假，模型沒有信念與意圖，NIST因此偏好「虛構」一詞，避免把人類的感知經驗投射到軟體上[^1]。在學術與新聞寫作中，幻覺造成的虛構引用若未查證就刊出，會污染後續引用鏈，這是各機構陸續制定AI使用規範、要求揭露與查證的主要原因[^10]。

對一般使用者而言，降低幻覺影響的方法包括：要求模型提供來源並親自開啟核對、對日期數字與引用保持懷疑、把重要問題拆小並交叉詢問，以及在醫療法律等高風險情境諮詢專業人士[^10][^11]。對開發者而言，檢索增強、引用錨定與拒答機制是目前主要的工程手段，但都只能降低而非消除幻覺[^6][^7]。台灣在地模型如[[taihu|臺鵠]]以逐句出處查核降低幻覺，顯示「可查證」已成為繁體中文AI服務的重要設計目標。`,
  sources: [
    { title: 'Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile (NIST AI 600-1)', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf', publisher: 'National Institute of Standards and Technology', date: '2024-07', accessDate: '2026-12-25' },
    { title: 'Why Language Models Hallucinate', url: 'https://arxiv.org/pdf/2509.04664', publisher: 'arXiv（OpenAI、Georgia Tech）', date: '2025-09-04', accessDate: '2026-12-25' },
    { title: 'OpenAI admits AI hallucinations are mathematically inevitable', url: 'https://www.computerworld.com/article/4059383/openai-admits-ai-hallucinations-are-mathematically-inevitable-not-just-engineering-flaws.html', publisher: 'Computerworld', accessDate: '2026-12-25' },
    { title: 'Mata v. Avianca, Inc., Opinion and Order on Sanctions', url: 'https://law.justia.com/cases/federal/district-courts/new-york/nysdce/1:2022cv01461/575368/54/', publisher: 'Justia（美國紐約南區聯邦法院）', date: '2023-06-22', accessDate: '2026-12-25' },
    { title: 'Mata v. Avianca, Inc.', url: 'https://en.wikipedia.org/wiki/Mata_v._Avianca,_Inc.', publisher: 'Wikipedia', accessDate: '2026-12-25' },
    { title: 'A Survey on Hallucination in Large Language Models', url: 'https://app.cochat.ai/papers/10.48550/arxiv.2311.05232', publisher: 'arXiv 2311.05232', date: '2023', accessDate: '2026-12-25' },
    { title: 'Retrieval-augmented generation for natural language processing: a survey', url: 'https://link.springer.com/article/10.1007/s10462-026-11605-7', publisher: 'Artificial Intelligence Review', accessDate: '2026-12-25' },
    { title: 'LLM hallucination: what it is, why it happens, and how to measure it', url: 'https://www.azcunadynamics.com/blog/llm-hallucination', publisher: 'Azcuna Dynamics', accessDate: '2026-12-25' },
    { title: 'What Is an AI Hallucination? Why Chatbots Make Things Up', url: 'https://freshsynapse.com/articles/what-is-an-ai-hallucination-2026-12-17/', publisher: 'Fresh Synapse', accessDate: '2026-12-25' },
    { title: 'What Are AI Hallucinations?', url: 'https://vfuturemedia.com/ai/what-are-ai-hallucinations/', publisher: 'VFuture Media', accessDate: '2026-12-25' },
    { title: 'What is AI hallucination?', url: 'https://www.knowledge-foundry.com/glossary/ai-hallucination', publisher: 'Knowledge Foundry', accessDate: '2026-12-25' },
  ],
  relatedIds: ['artificial-intelligence', 'large-language-model', 'chatgpt', 'taihu', 'taide'],
};
