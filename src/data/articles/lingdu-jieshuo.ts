import { Article } from '../../types';

export const lingduJieshuoArticle: Article = {
  id: 'lingdu-jieshuo',
  title: '零度解說',
  category: '網路/創作者',
  categories: ['網路/創作者', '科技/軟體教學', '科技/人工智慧', '網路/YouTube頻道', '社會/華語社群'],
  date: '2026-12-17',
  icon: '🌡️',
  isDraft: true,
  draftNote: '尚缺創作者本人專訪與新聞媒體報導，頻道創立背景、經營者身分未查證，目前來源以頻道影片與第三方統計網站為主。',
  excerpt: '零度解說是華語科技教學YouTube頻道，分享網路知識、免費軟體與AI工具教學，2026年12月訂閱約116萬。',
  infobox: {
    title: '零度解說',
    subtitle: '華語科技教學頻道',
    rows: [
      { label: '平台', value: 'YouTube' },
      { label: '帳號', value: '@lingdujieshuo' },
      { label: '開通年份', value: '2014年' },
      { label: '內容類型', value: '軟體教學、AI工具、系統優化' },
      { label: '訂閱數', value: '約116萬（2026年12月）' },
      { label: '影片數', value: '約1,145支（2026年12月）' },
      { label: '總觀看', value: '約1.9億次（2026年12月）' },
      { label: '更新頻率', value: '每週更新' },
    ],
  },
  markdown: `**零度解說**是華語科技教學YouTube頻道，內容以網路知識、免費軟體、系統工具與人工智慧工具教學為主。頻道2014年開通，2026年12月訂閱約116萬，影片超過1,100支。

## 頻道

零度解說的頻道帳號為@lingdujieshuo，頻道簡介寫明分享好用的網路相關知識，每週更新影片，並邀請觀眾向零度博客投稿實用軟體或網站[^1]。頻道2014年4月14日開通，2026年12月12日統計訂閱約116萬、總觀看約1.9億次、影片1,145支[^2]。第三方分析網站把頻道歸入科技類，內容涵蓋AI工具、軟體優化、網路安全與程式資源[^3]。

## 內容

### 軟體

零度解說長期製作免費軟體推薦影片，2020年發布「切勿安裝這五款免費軟體」影片，警告觀眾移除問題軟體，影片說明欄附替代軟體下載連結與[[vpn|VPN]]推薦[^4]。台灣科技網站電腦王阿達在2021年報導該頻道的實測，影片以乾淨的Windows 10系統安裝2345瀏覽器、金山毒霸、驅動精靈、搜狗輸入法與360衛士，記錄首頁劫持、額外安裝與資源占用情形[^5]。

頻道教學主題包含[[windows|Windows]]系統安裝、雙系統設定與系統優化，有台灣觀眾在討論區表示雙系統安裝是看零度解說學會的[^6]。2025年頻道發布Windows 11 Recall功能停用教學，介紹停用[[microsoft|微軟]]自動截圖功能的方法[^7]。

### 人工智慧

2026年頻道內容重心轉向AI工具，熱門影片包括AI短劇製作、本地模型部署與[[gemini|Gemini]]新功能實測，單支影片觀看數達數十萬次[^1]。頻道發布過以Google AI Studio製作Windows右鍵選單優化工具的教學，示範用截圖加提示詞生成Python與PowerShell工具[^8]。影音圈日報在2026年9月記錄零度解說本地部署[[comfyui|ComfyUI]]生成桌面AI角色的影片，觀看數達80.3萬[^9]。

## 經營

頻道開設[[youtube|YouTube]]會員制，會員專屬教學短片每月不定期發布，國內觀眾可透過愛發電加入會員[^4]。頻道另有副頻道與[[telegram|Telegram]]群組，影片說明欄附資源下載連結[^4]。討論區紀錄顯示會員最高等級月費曾達新台幣1,600元，內容包含自媒體拍攝器材知識[^6]。

## 影響

零度解說在華語科技頻道中訂閱規模居前，HuayuTuber統計其在309個科技頻道中排第14名[^1]。頻道教學影片被其他創作者引用為操作參考，自動剪輯教學影片註明參考零度解說的自動剪輯工具介紹[^10]。`,
  sources: [
    { title: '零度解说 频道怎么样？科技榜第 14 名 · 116万 订阅', url: 'https://huayutuber.com/c/lingdujieshuo', publisher: 'HuayuTuber', accessDate: '2026-12-17' },
    { title: '零度解说 YouTube Stats: Subscriber Count, Views & Earnings', url: 'https://vidiq.com/youtube-stats/channel/@lingdujieshuo/', publisher: 'vidIQ', accessDate: '2026-12-17' },
    { title: '零度解说 YouTube stats, analytics, and sponsorship insights', url: 'https://app.thoughtleaders.io/youtube/ling-du-jie-shuo', publisher: 'ThoughtLeaders', accessDate: '2026-12-17' },
    { title: '切勿安装这五款免费软件！中招的赶紧卸载 | 零度解说', url: 'https://www.youtube.com/watch?v=eQMsXLevFXs', publisher: 'YouTube', accessDate: '2026-12-17' },
    { title: 'YouTuber 實測乾淨系統安裝 5 款中國流氓軟體，裝完 CPU 使用率隨時保持近 100%', url: 'https://www.kocpc.com.tw/archives/378753', publisher: '電腦王阿達', date: '2021-04-13', accessDate: '2026-12-17' },
    { title: '[閒聊] 會訂閱哪種類型的頻道會員？', url: 'https://disp.cc/ptt/WomenTalk/1djsEbjN', publisher: 'Disp BBS', accessDate: '2026-12-17' },
    { title: '美國為何恐懼中國電動車Tiktok收集個人資訊？', url: 'https://blog.udn.com/blackjack/181673146', publisher: 'udn部落格', date: '2025-01-16', accessDate: '2026-12-17' },
    { title: '右鍵選單太雜亂？告別Word與Excel！免費AI自製右鍵優化神器', url: 'https://www.youtube.com/watch?v=A9eV3lfTHJE', publisher: 'YouTube', accessDate: '2026-12-17' },
    { title: '2026 年 9 月 18 日影音圈日報 93 篇筆記總結', url: 'https://ytget.cc/daily/20260918', publisher: 'YTGet', date: '2026-09-18', accessDate: '2026-12-17' },
    { title: '自動剪輯|自動繁體字幕|剪映|教學', url: 'https://www.youtube.com/watch?v=Fsds9QPOk9Q', publisher: 'YouTube', accessDate: '2026-12-17' },
  ],
  relatedIds: ['youtube'],
};
