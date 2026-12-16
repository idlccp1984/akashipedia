import { Article } from '../../types';

export const largeLanguageModelArticle: Article = {
  id: 'large-language-model',
  title: '大型語言模型',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '科技/大型語言模型', '科學/計算機科學', '科技/自然語言處理'],
  date: '2026-12-16',
  icon: '🧠',
  excerpt: '大型語言模型是以大量文本訓練的神經網路語言模型，通常採用Transformer架構，參數量達數十億至數千億級別，能執行生成、問答、翻譯和推理等任務。',
  infobox: {
    title: '大型語言模型',
    rows: [
      { label: '英文', value: 'Large Language Model，LLM' },
      { label: '領域', value: '人工智慧、自然語言處理' },
      { label: '基礎架構', value: 'Transformer（2017年提出）' },
      { label: '代表模型', value: 'BERT、GPT系列、PaLM、LLaMA、DeepSeek-R1' },
      { label: '訓練方法', value: '預訓練、指令微調、人類回饋強化學習' },
    ],
  },
  markdown: `**大型語言模型**是以大規模文本訓練的神經網路語言模型，參數量通常達數十億至數千億級別，屬於人工智慧中自然語言處理的研究對象。大型語言模型學習文本中詞元的機率分布，依上下文預測後續詞元，藉此產生連貫文本。

主流大型語言模型採用Transformer架構，先在海量無標註文本上預訓練，再以指令資料微調成對話助理。模型可執行問答、翻譯、摘要、寫作、程式生成和數學推理等任務，能力範圍隨參數量、訓練資料量和訓練方法擴大。模型輸出存在幻覺和偏見，事實正確性不由生成流暢度保證。

## 歷史

### 前身

2013年，托馬斯·米科洛夫等人提出word2vec方法，用淺層[[neural-network|神經網路]]從16億個詞的資料集學習詞向量，訓練時間不到一天，詞向量能呈現詞彙間的語義關係[^1]。詞嵌入把詞彙轉換成連續向量，成為後續神經語言模型的基礎組件[^1]。

2017年，[[google|Google]]研究人員發表〈Attention Is All You Need〉，提出完全依賴注意力機制的[[transformer|Transformer]]架構，捨棄遞迴和卷積運算，訓練平行化程度大幅提高[^2]。Transformer在WMT 2014英德翻譯任務取得28.4 BLEU分數，英法翻譯任務取得41.0 BLEU分數[^2]。

### 預訓練模型

2018年，Google發布BERT，採用僅編碼器的Transformer，以遮罩語言模型目標進行雙向預訓練，BERT-Base含1.1億個參數，BERT-Large含3.4億個參數[^3]。BERT預訓練語料包含BooksCorpus和英文[[wikipedia|維基百科]]文本，合計約33億個詞[^3]。

2019年，[[openai|OpenAI]]發布GPT-2，最大版本含15億個參數，以40GB網路文本組成的WebText資料集訓練，目標為預測下一個詞[^4]。GPT-2未經任務專屬訓練便能執行閱讀理解、翻譯、摘要和問答，呈現零樣本任務遷移能力[^4]。

2020年，OpenAI發表GPT-3，參數量達1,750億個，是當時最大非稀疏語言模型的10倍，訓練文本約3,000億個詞元[^6]。GPT-3在少樣本設定下執行翻譯、問答和完形填空等任務，提示中的任務說明和範例取代參數更新[^6]。

2022年，Google發表PaLM，參數量達5,400億個，以7,800億個詞元訓練，使用6,144顆TPU v4晶片[^11]。PaLM在數百項語言理解和生成基準上取得少樣本最佳成績，多步推理任務表現超過先前微調模型[^11]。

2022年11月30日，OpenAI發布[[chatgpt|ChatGPT]]研究預覽版，模型由GPT-3.5系列微調而成，採用人類回饋強化學習訓練對話行為[^17]。2023年3月，OpenAI發表GPT-4，模型接受影像和文本輸入並產生文本輸出，參數量和訓練細節未公開[^14]。

2023年2月，[[meta-platforms|Meta]]發布LLaMA系列，參數量介於70億至650億個，全部以公開資料集訓練，模型權重開放給研究社群[^13]。LLaMA-13B在多數基準上超過1,750億參數的GPT-3，LLaMA-65B表現接近Chinchilla-70B和PaLM-540B[^13]。

2025年1月，DeepSeek發布DeepSeek-R1，模型總參數量6,710億個，每個詞元啟用370億個參數，採用混合專家架構[^16]。DeepSeek-R1以強化學習訓練推理能力，獎勵訊號來自答案正確性檢查，推理表現接近OpenAI o1[^16]。

## 架構

### Transformer

原始Transformer由編碼器堆疊和解碼器堆疊組成，兩者各含6層，基礎模型隱藏維度為512，注意力頭數為8[^2]。自注意力機制讓每個詞元直接計算與序列中其他詞元的相關程度，長距離依賴不需逐步傳遞[^2]。

文本進入模型前先切分為詞元，詞元轉換成嵌入向量後加上位置編碼，模型藉此分辨詞序[^2]。GPT-2採用位元組層級的位元組對編碼分詞法，任意Unicode字串都能表示，不產生未知詞元[^4]。

### 模型類型

僅編碼器模型以BERT為代表，注意力不受方向限制，每個詞元同時參照左右上下文，適合分類和抽取式問答等理解任務[^3]。僅解碼器模型以GPT系列為代表，詞元只能參照先前詞元，逐個生成後續詞元，適合文本生成[^6]。

編碼器和解碼器並存的模型源自原始Transformer，編碼器讀取輸入序列，解碼器依編碼結果逐詞生成輸出，機器翻譯是典型用途[^2]。混合專家模型把參數分散到多個專家子網路，每個詞元只啟用其中一部分，總參數量和單次運算量因此脫鉤[^16]。

## 訓練

### 預訓練

預訓練階段使用自監督目標，僅解碼器模型預測下一個詞元，僅編碼器模型預測被遮罩的詞元，訓練訊號直接來自文本本身[^3][^6]。訓練語料來自網路爬取文本、書籍、程式碼和問答網站，GPT-3語料包含過濾後的Common Crawl、WebText2、書籍和維基百科文本[^6]。

LLaMA全部採用公開資料來源，語料包含Common Crawl、GitHub程式碼、維基百科、書籍、arXiv論文和Stack Exchange問答，總量達1兆至1.4兆個詞元[^13]。資料品質篩選和去重影響模型表現，低品質文本會把錯誤和偏見帶入模型參數[^7]。

### 規模定律

2020年，賈里德·卡普蘭等人提出神經語言模型規模定律，交叉熵損失隨參數量、資料量和訓練運算量呈冪律下降，趨勢橫跨七個數量級以上[^5]。模型寬度和深度等架構細節對損失影響有限，規模是主要決定因素[^5]。

2022年，DeepMind的Chinchilla研究修正參數和資料的配置比例，固定運算預算下參數量和訓練詞元數應等比例擴大[^10]。Chinchilla含700億個參數，以1.4兆個詞元訓練，運算量和2,800億參數的Gopher相同，多數下游任務表現優於Gopher[^10]。

### 微調

指令微調使用人類撰寫的指令和回應範例訓練預訓練模型，模型學習依指令格式作答，人類回饋強化學習再以人類偏好排序調整輸出[^9]。InstructGPT研究中，13億參數的微調模型在人類評估中勝過1,750億參數的GPT-3，顯示對齊訓練的效果不取決於規模[^9]。

ChatGPT採用相同的人類回饋強化學習方法，差異在資料收集方式，訓練者同時扮演使用者和助理撰寫對話範例[^17]。微調階段同時改善真實性和毒性輸出，InstructGPT在公開[[natural-language-processing|自然語言處理]]資料集上的表現衰退幅度有限[^9]。

## 能力

少樣本學習指模型僅憑提示中的少數範例執行新任務，不更新參數，GPT-3在翻譯、問答和三位數算術等任務呈現此能力[^6]。思維鏈提示要求模型先產生中間推理步驟再給出答案，PaLM-540B配合8個思維鏈範例，在GSM8K數學應用題基準取得當時最佳成績[^8]。

傑森·魏等人把湧現能力定義為小模型不具備、大模型才出現的能力，無法由小模型表現外推預測[^12]。湧現能力出現在少樣本提示和思維鏈提示等設定，例子包含多位數加法和多任務語言理解[^12]。

多模態模型把影像等非文本輸入納入同一架構，GPT-4接受影像和文本輸入，輸出文本，專業和學術基準表現達到人類水準區間[^14]。程式碼生成和數學推理是常見能力面向，PaLM訓練語料包含程式碼，少樣本程式任務表現列入評估範圍[^11]。

## 限制

### 幻覺

幻覺指生成內容流暢但與事實不符或與來源不一致，自然語言生成文獻把幻覺分為內在幻覺和外在幻覺兩類[^15]。GPT-4技術報告承認模型並非完全可靠，會產生幻覺，上下文視窗長度有限，部署後不從經驗中學習[^14]。

### 偏見

訓練語料來自網路文本，內含刻板印象和仇恨言論，模型會複製語料中的偏見並在生成時重現[^7]。艾米麗·本德等人指出，網路文本過度代表年輕使用者和富裕國家人口，資料規模大不等於觀點多元[^7]。

### 成本

大型模型訓練需要大量加速器晶片和電力，PaLM-540B訓練動用6,144顆TPU v4晶片，橫跨兩個TPU Pod[^11]。本德等人估算，訓練大型模型的環境成本和財務成本集中由少數資源充足的機構承擔，碳排放負擔則由大眾分攤[^7]。

## 應用

大型語言模型應用於對話助理、寫作輔助、翻譯、摘要、問答和程式開發，GPT-3的評估任務涵蓋翻譯、問答、完形填空和文本生成[^6]。ChatGPT的對話格式支援追問、承認錯誤、質疑錯誤前提和拒絕不當請求，成為消費端應用的代表形式[^17]。

高風險場景的應用需要人工查核，GPT-4技術報告建議在可靠性重要的情境謹慎使用模型輸出[^14]。幻覺緩解方法包含檢索外部資料、事後查證和人類評估，相關研究仍在發展階段[^15]。

## 評價

本德等人2021年提出「隨機鸚鵡」一詞，主張語言模型依機率拼接語言形式，不具備意義理解，流暢輸出容易誤導使用者高估模型能力[^7]。魏等人認為湧現能力的成因尚無完整解釋，規模擴大可能繼續擴展模型能力範圍，預測難度同步上升[^12]。
`,
  sources: [
    { title: 'Efficient Estimation of Word Representations in Vector Space', url: 'https://ar5iv.labs.arxiv.org/html/1301.3781', author: 'Tomas Mikolov等人', publisher: 'arXiv', date: '2013-01-16', accessDate: '2026-12-16' },
    { title: 'Attention Is All You Need', url: 'https://arxiv.org/abs/1706.03762v4', author: 'Ashish Vaswani等人', publisher: 'arXiv', date: '2017-06-12', accessDate: '2026-12-16' },
    { title: 'BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding', url: 'https://arxiv.org/html/1810.04805v1', author: 'Jacob Devlin等人', publisher: 'arXiv', date: '2018-10-11', accessDate: '2026-12-16' },
    { title: 'Language Models are Unsupervised Multitask Learners', url: 'https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf', author: 'Alec Radford等人', publisher: 'OpenAI', date: '2019-02-14', accessDate: '2026-12-16' },
    { title: 'Scaling Laws for Neural Language Models', url: 'https://export.arxiv.org/abs/2001.08361?context=stat.ML', author: 'Jared Kaplan等人', publisher: 'arXiv', date: '2020-01-23', accessDate: '2026-12-16' },
    { title: 'Language Models are Few-Shot Learners', url: 'https://arxiv.org/abs/2005.14165v2', author: 'Tom B. Brown等人', publisher: 'arXiv', date: '2020-05-28', accessDate: '2026-12-16' },
    { title: 'On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?', url: 'https://doi.org/10.1145/3442188.3445922', author: 'Emily M. Bender等人', publisher: 'ACM', date: '2021-03', accessDate: '2026-12-16' },
    { title: 'Chain-of-Thought Prompting Elicits Reasoning in Large Language Models', url: 'https://arxiv.org/abs/2201.11903?context=cs', author: 'Jason Wei等人', publisher: 'arXiv', date: '2022-01-28', accessDate: '2026-12-16' },
    { title: 'Training language models to follow instructions with human feedback', url: 'https://cdn.openai.com/papers/Training_language_models_to_follow_instructions_with_human_feedback.pdf', author: 'Long Ouyang等人', publisher: 'OpenAI', date: '2022-03-04', accessDate: '2026-12-16' },
    { title: 'Training Compute-Optimal Large Language Models', url: 'https://doi.org/10.48550/arXiv.2203.15556', author: 'Jordan Hoffmann等人', publisher: 'arXiv', date: '2022-03-29', accessDate: '2026-12-16' },
    { title: 'PaLM: Scaling Language Modeling with Pathways', url: 'https://arxiv.org/abs/2204.02311', author: 'Aakanksha Chowdhery等人', publisher: 'arXiv', date: '2022-04-05', accessDate: '2026-12-16' },
    { title: 'Emergent Abilities of Large Language Models', url: 'https://arxiv.org/abs/2206.07682v1', author: 'Jason Wei等人', publisher: 'arXiv', date: '2022-06-15', accessDate: '2026-12-16' },
    { title: 'LLaMA: Open and Efficient Foundation Language Models', url: 'https://arxiv.org/abs/2302.13971', author: 'Hugo Touvron等人', publisher: 'arXiv', date: '2023-02-27', accessDate: '2026-12-16' },
    { title: 'GPT-4 Technical Report', url: 'https://arxiv.org/abs/2303.08774v3', author: 'OpenAI', publisher: 'arXiv', date: '2023-03-15', accessDate: '2026-12-16' },
    { title: 'Survey of Hallucination in Natural Language Generation', url: 'https://doi.org/10.1145/3571730', author: 'Ziwei Ji等人', publisher: 'ACM Computing Surveys', date: '2023-03', accessDate: '2026-12-16' },
    { title: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning', url: 'https://arxiv.org/abs/2501.12948', author: 'DeepSeek-AI', publisher: 'arXiv', date: '2025-01-22', accessDate: '2026-12-16' },
    { title: 'Introducing ChatGPT', url: 'https://openai.com/index/chatgpt/?_kx=', author: 'OpenAI', publisher: 'OpenAI', date: '2022-11-30', accessDate: '2026-12-16' },
  ],
  relatedIds: [],
};
