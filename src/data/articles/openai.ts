import { Article } from '../../types';

export const openaiArticle: Article = {
  id: 'openai',
  title: 'OpenAI',
  category: '科技/人工智慧',
  categories: ['科技/人工智慧', '企業/美國企業', '科技/軟體'],
  date: '2026-12-16',
  icon: '🤖',
  excerpt: 'OpenAI是美國人工智慧公司，2015年以非營利組織創辦，開發ChatGPT和GPT系列模型，2025年完成重組，由非營利基金會控制公益公司OpenAI Group PBC。',
  infobox: {
    title: 'OpenAI',
    subtitle: 'OpenAI Group PBC',
    rows: [
      { label: '成立', value: '2015年12月' },
      { label: '創辦人', value: '山姆·奧特曼、伊隆·馬斯克、格雷格·布羅克曼、伊利亞·蘇茨克維等人' },
      { label: '總部', value: '美國加州舊金山' },
      { label: '執行長', value: '山姆·奧特曼' },
      { label: '組織型態', value: '公益公司，由OpenAI Foundation控制' },
      { label: '產品', value: 'ChatGPT、GPT系列、DALL·E、Sora' },
    ],
  },
  markdown: `**OpenAI**是美國人工智慧公司，總部設於加州舊金山，2015年以非營利組織創辦，目標是確保通用人工智慧造福全人類。公司開發ChatGPT、GPT系列模型、DALL·E和Sora，執行長為山姆·奧特曼。OpenAI在2019年設立利潤上限結構的營利事業，2025年完成資本重組，營利事業改為公益公司OpenAI Group PBC，由非營利組織OpenAI Foundation控制。微軟自2019年起投資OpenAI並提供Azure雲端運算，2025年10月雙方簽訂新協議，微軟持有OpenAI Group PBC約27%股權。

## 沿革

### 創辦

OpenAI在2015年12月公布成立計畫，定位為非營利組織，目標是建立優先考慮全體良好結果的研究機構，而非追求股東利益[^1]。[[sam-altman|山姆·奧特曼]]和[[elon-musk|伊隆·馬斯克]]擔任共同主席，格雷格·布羅克曼擔任技術長，伊利亞·蘇茨克維擔任研究總監，創始成員還包括特雷弗·布萊克威爾、張薇琪、安德烈·卡帕西、杜爾克·金馬、約翰·舒爾曼、帕梅拉·瓦加塔和沃伊切赫·扎倫巴[^1]。奧特曼、布羅克曼、馬斯克、里德·霍夫曼、潔西卡·李文斯頓、彼得·提爾、亞馬遜雲端運算服務、印孚瑟斯和YC Research承諾捐款，總額達10億美元[^1]。

OpenAI總部設於舊金山，2015年創立的宗旨是確保通用人工智慧造福全人類[^2]。奧特曼在2023年向[[united-states|美國]]參議院作證時，職稱為OpenAI執行長，公司當時已經推出ChatGPT、Whisper和DALL·E 2等工具[^2]。

### 利潤上限結構

OpenAI在2019年設立OpenAI LP，稱為利潤上限公司，混合營利和非營利兩種型態[^3]。投資者和員工在公司達成使命時可以取得設有上限的回報，超過上限的價值歸原來的非營利組織所有，公司藉此籌集投資資本並以接近新創公司的股權吸引員工[^3]。OpenAI說明，大型[[artificial-intelligence|人工智慧]]系統需要大量運算能力，公司需要投入數十億美元購買雲端運算、招募人才和建造人工智慧超級電腦[^3]。

### 公益公司

OpenAI在2025年10月28日公布更新後的組織結構，非營利組織改名為OpenAI Foundation，營利事業改為公益公司OpenAI Group PBC[^17]。公益公司依法必須推動公司章程載明的使命，並考慮所有利害關係人的廣泛利益[^17]。OpenAI Foundation繼續控制OpenAI Group，並持有普通股權，所有股東按比例分享OpenAI Group的價值成長[^17]。

資本重組完成後，OpenAI Foundation持有OpenAI Group約26%股權，價值約1,300億美元[^16][^17]。基金會初期承諾投入250億美元，用於健康和疾病治療研究，以及人工智慧韌性的技術方案[^16]。重組歷經將近一年與加州檢察長辦公室和德拉瓦州檢察長辦公室的討論後完成[^16]。

## 組織架構

OpenAI Foundation由董事會治理，董事包括主席布雷特·泰勒、亞當·安捷羅、保羅·克里斯蒂亞諾、蘇·戴斯蒙德-赫爾曼、齊科·科爾特、保羅·中曾根、阿德巴約·奧貢勒西、妮可·塞利格曼、大衛·貝萊斯和羅賓·文斯，執行長奧特曼也是董事[^17]。OpenAI Foundation憑藉專屬的投票和治理權利，任命OpenAI Group董事會的全部成員，並可隨時撤換董事[^17]。安全和安保委員會維持為OpenAI Foundation的委員會，負責監督OpenAI全部業務的安全和安保實務，委員會主席科爾特只擔任基金會董事[^17]。

## 產品

### ChatGPT

OpenAI在2022年11月30日推出[[chatgpt|ChatGPT]]研究預覽版，免費開放使用，目的是蒐集使用者回饋並了解模型的優點和缺點[^7]。ChatGPT以對話方式互動，可以回答追問、承認錯誤、質疑不正確的前提，並拒絕不適當的請求[^7]。ChatGPT由GPT-3.5系列模型微調而成，訓練方法採用人類回饋強化學習，模型和GPT-3.5都在Azure人工智慧超級運算基礎設施上訓練[^7]。

### 模型

[[gpt|GPT]]系列是OpenAI的[[large-language-model|大型語言模型]]產品線[^5]。OpenAI API推出九個月後，超過300個應用程式使用GPT-3，數萬名開發者在平台上開發產品，GPT-3可以依照文字提示產生自然語言回應[^5]。

OpenAI在2023年3月14日發表GPT-4，GPT-4是大型多模態模型，接受影像和文字輸入並產生文字輸出[^9]。GPT-4的文字輸入功能透過ChatGPT和API釋出，影像輸入功能在發表時仍屬研究預覽，尚未公開提供[^9]。OpenAI說明，GPT-4仍會捏造事實和出現推理錯誤，使用者在高風險情境使用模型輸出時需要謹慎查證[^9]。

OpenAI在2025年8月7日發表GPT-5，GPT-5結合快速回應模型、深度推理模型GPT-5 thinking和即時路由器，路由器依照對話類型、複雜度、工具需求和使用者明示的意圖選擇模型[^14]。GPT-5開放給全部ChatGPT使用者，Plus訂閱者有較高使用額度，Pro訂閱者可以使用延長推理的GPT-5 pro[^14]。GPT-5在微軟Azure人工智慧超級電腦上訓練[^14]。

### DALL·E

OpenAI在2021年1月推出[[dall-e|DALL·E]]，一年後推出DALL·E 2，DALL·E 2依照自然語言描述產生寫實影像和藝術作品，解析度提高為前一代的4倍[^6]。DALL·E 2先開放給少數受信任的使用者預覽，2022年7月進入測試版[^6]。OpenAI限制DALL·E 2產生暴力、仇恨和成人影像，並採取措施避免產生真實人物臉部的寫實影像[^6]。

### Sora

[[sora|Sora]]是OpenAI的影片生成模型[^13]。OpenAI在2024年12月把Sora推出研究預覽階段，Sora Turbo的生成速度比2024年2月預覽版快，OpenAI承認部署版本仍有許多限制，經常產生不合物理規律的畫面，處理長時間複雜動作時也有困難[^13]。Sora產生的影片附有C2PA中繼資料，預設加上可見浮水印，用來標示影片來自Sora[^13]。

## 微軟合作

[[microsoft|微軟]]在2019年7月22日宣布投資OpenAI 10億美元，雙方共同建造Azure人工智慧超級運算技術，OpenAI把服務移植到Microsoft Azure，微軟成為OpenAI商業化新人工智慧技術的優先合作夥伴[^4]。奧特曼當時已經擔任OpenAI執行長，微軟執行長為薩蒂亞·納德拉[^4]。

微軟在2023年1月宣布多年期、數十億美元的投資，延續2019年和2021年的投資，Azure維持為OpenAI研究、API和產品全部工作負載的獨家雲端供應商[^8]。雙方透過API和Azure OpenAI Service部署GPT、DALL·E和Codex，OpenAI技術也用於GitHub Copilot和Microsoft Designer[^8]。

微軟和OpenAI在2025年10月28日簽訂新協議，微軟支持OpenAI成立公益公司和完成資本重組，重組後微軟持有OpenAI Group PBC約27%股權，價值約1,350億美元[^18]。微軟對OpenAI模型和產品的智慧財產權利延長到2032年，涵蓋通用人工智慧達成後開發的模型，並附有安全防護條件[^18]。OpenAI承諾另外購買2,500億美元的Azure服務，微軟不再擁有優先承接OpenAI運算供應的權利[^18]。OpenAI宣布達成通用人工智慧時，宣告內容將由獨立專家小組驗證[^18]。

## 治理事件

OpenAI董事會在2023年11月17日宣布奧特曼離開執行長職位和董事會，技術長米拉·穆拉蒂擔任臨時執行長[^10]。董事會表示，審查結論認為奧特曼與董事會溝通時並非始終坦誠，妨礙董事會履行職責[^10]。當時董事會成員包括首席科學家蘇茨克維，以及獨立董事安捷羅、塔莎·麥考利和海倫·托納[^10]。

OpenAI在2023年11月21日達成原則協議，奧特曼回任執行長，新任初始董事會由主席泰勒、勞倫斯·桑默斯和安捷羅組成[^11]。布羅克曼先前辭職抗議董事會決定，協議公布後宣布回到OpenAI[^11]。奧特曼表示，新董事會成立並獲得納德拉支持後，他期待回到OpenAI並延續與微軟的合作[^11]。

## 融資

OpenAI在2024年10月籌集66億美元，融資後估值達1,570億美元，投資者包括微軟、[[nvidia|輝達]]和[[softbank|軟銀]][^12]。這輪融資由Thrive Capital領投，微軟投資不到10億美元，軟銀投資約5億美元，輝達投資約1億美元[^12]。OpenAI年初估值約860億美元，這輪融資後估值接近翻倍[^12]。

OpenAI在2025年10月完成員工售股交易，現任和前任員工出售約66億美元股票給Thrive Capital、軟銀、Dragoneer Investment Group、MGX和普徠仕集團等投資人，交易使OpenAI估值達5,000億美元，高於先前的3,000億美元[^15]。`,
  sources: [
    { title: 'Introducing OpenAI', url: 'https://openai.com/index/introducing-openai/', publisher: 'OpenAI', date: '2015-12-11', accessDate: '2026-12-16' },
    { title: 'Testimony before the U.S. Senate', url: 'https://openai.com/global-affairs/testimony-of-sam-altman-before-the-us-senate/', publisher: 'OpenAI', accessDate: '2026-12-16' },
    { title: 'OpenAI LP', url: 'https://openai.com/index/openai-lp/', publisher: 'OpenAI', date: '2019-03-11', accessDate: '2026-12-16' },
    { title: 'OpenAI forms exclusive computing partnership with Microsoft to build new Azure AI supercomputing technologies', url: 'https://news.microsoft.com/2019/07/22/openai-', publisher: '微軟', date: '2019-07-22', accessDate: '2026-12-16' },
    { title: 'GPT-3 powers the next generation of apps', url: 'https://openai.com/index/gpt-3-apps/', publisher: 'OpenAI', accessDate: '2026-12-16' },
    { title: 'DALL·E 2', url: 'https://openai.com/index/dall-e-2/', publisher: 'OpenAI', accessDate: '2026-12-16' },
    { title: 'Introducing ChatGPT', url: 'https://openai.com/index/chatgpt/', publisher: 'OpenAI', date: '2022-11-30', accessDate: '2026-12-16' },
    { title: 'OpenAI and Microsoft extend partnership', url: 'https://openai.com/index/openai-and-microsoft-extend-partnership/', publisher: 'OpenAI', date: '2023-01-23', accessDate: '2026-12-16' },
    { title: 'GPT-4', url: 'https://openai.com/index/gpt-4-research/', publisher: 'OpenAI', date: '2023-03-14', accessDate: '2026-12-16' },
    { title: 'OpenAI announces leadership transition', url: 'https://openai.com/index/openai-announces-leadership-transition/', publisher: 'OpenAI', date: '2023-11-17', accessDate: '2026-12-16' },
    { title: 'Sam Altman to return as OpenAI CEO', url: 'https://techcrunch.com/2023/11/21/openai-says-sam-altman-to-return-as-ceo/', publisher: 'TechCrunch', date: '2023-11-21', accessDate: '2026-12-16' },
    { title: 'OpenAI融資66億美元 估值衝1570億年內近翻倍', url: 'https://www.cna.com.tw/news/ait/202410030022.aspx', author: '張欣瑜', publisher: '中央社', date: '2024-10-03', accessDate: '2026-12-16' },
    { title: 'Sora is here', url: 'https://openai.com/index/sora-is-here/', publisher: 'OpenAI', date: '2024-12-09', accessDate: '2026-12-16' },
    { title: 'Introducing GPT-5', url: 'https://openai.com/index/introducing-gpt-5/', publisher: 'OpenAI', date: '2025-08-07', accessDate: '2026-12-16' },
    { title: '傳OpenAI售股交易後　估值達5000億美元', url: 'https://www.cna.com.tw/news/aopl/202510020326.aspx', publisher: '中央社', date: '2025-10-02', accessDate: '2026-12-16' },
    { title: "Built to Benefit Everyone: OpenAI's Updated Structure", url: 'https://openai.com/index/built-to-benefit-everyone/', publisher: 'OpenAI', date: '2025-10-28', accessDate: '2026-12-16' },
    { title: 'Our Structure', url: 'https://openai.com/our-structure/', publisher: 'OpenAI', accessDate: '2026-12-16' },
    { title: 'The next chapter of the Microsoft–OpenAI partnership', url: 'https://blogs.microsoft.com/blog/2025/10/28/the-next-chapter-of-the-microsoft-openai-partnership/', publisher: '微軟', date: '2025-10-28', accessDate: '2026-12-16' },
  ],
  relatedIds: ['artificial-intelligence', 'large-language-model', 'nvidia'],
};
