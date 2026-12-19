import { Article } from '../../types';

export const qiuwenBaikeArticle: Article = {
  id: 'qiuwen-baike',
  title: '求聞百科',
  category: '網路/線上百科',
  categories: ['網路/線上百科', '網路/維基網站', '文化/中文網路', '政治/中國政治', '科技/開放內容', '社會/網路社群'],
  date: '2026-12-20',
  icon: '📚',
  excerpt: '求聞百科是中國大陸的中文線上百科全書，由原中國大陸維基人用戶組成員在2021年維基媒體基金會封禁事件後創立，營運方為無錫共筆全書網路有限責任公司。',
  infobox: {
    title: '求聞百科',
    subtitle: 'Qiuwen Baike',
    rows: [
      { label: '網站類型', value: '線上百科全書' },
      { label: '語言', value: '中文' },
      { label: '營運方', value: '無錫共筆全書網路有限責任公司' },
      { label: '創立背景', value: '原中國大陸維基人用戶組成員創立' },
      { label: '公開時間', value: '2021年至2022年間逐步公開' },
      { label: '網址', value: 'www.qiuwenbaike.cn' },
      { label: '軟體', value: 'MediaWiki' },
      { label: '編輯方式', value: '志願者合作編纂' },
    ],
  },
  markdown: `**求聞百科**是中國大陸的中文線上百科全書，口號為「共筆求聞」，由志願者合作編纂。求聞百科源於2021年維基媒體基金會對中文維基百科編輯的封禁行動，原中國大陸維基人用戶組成員離開維基百科後另建平台，目標是讓中國大陸讀者無需翻牆工具即可閱讀中文百科內容。求聞百科由無錫共筆全書網路有限責任公司營運，網站使用MediaWiki軟體，條目內容大量源自中文維基百科的開放授權文本，政治條目的立場取向與維基百科的中立觀點原則不同。

## 背景

中文維基百科自2015年起在[[china|中國]]大陸遭到封鎖，大陸編輯長期使用虛擬私人網路等工具參與編輯，中國大陸維基人用戶組在2017年成立，成員約300人，該組織未獲維基媒體基金會承認[^1]。維基媒體基金會在2021年9月宣布，調查發現部分用戶組成員涉及滲透維基媒體系統、操縱管理員選舉、騷擾威脅其他編輯，基金會因此全域封禁7名用戶，撤銷另外12名用戶的管理員權限[^1]。基金會副總裁瑪吉·丹尼斯表示，安全風險涉及取得個人資料的職位與具影響力的選舉機構，部分編輯曾因滲透行為受到身體傷害[^1]。

全球之聲報導，基金會在2021年9月13日的聲明中稱，行動源於對中國大陸維基人用戶組部分成員的長期深入調查，用戶組擁有300多名成員，自稱代表中國大陸維基社群[^2]。The Record報導，丹尼斯在致維基媒體成員的信中表示，調查顯示有人刻意取得社群信任以推進與開放知識目標相悖的議程，另有人因已是受信任的內部人士而面臨被外部團體利用的風險[^12]。中國大陸維基人用戶組批評基金會的行動，雙方對封禁理由與政治動機的說法互相對立，相關爭議成為求聞百科創立的直接背景[^2]。

## 創立

被封禁的前中文維基百科管理員閆恩銘使用帳號名稱Techyan，他在2021年接受媒體訪問時表示，團隊正在建立一座可在中國大陸境內直接存取的百科網站，內容將遵守中國政府審查要求，並重用維基百科的部分內容[^3]。《快公司》在2021年12月報導，Techyan稱新站已有40多名中文維基百科編輯加入，活躍編輯總數約200人，部分編輯同時參與維基百科與新站的編輯工作，站內條目當時已達40萬篇[^3]。Techyan向《快公司》表示，封禁等同審查與歧視，源於[[hong-kong|香港]]與台灣對手的政治動機投訴，他否認基金會所稱的身體傷害指控[^3]。

2022年2月，市場傳聞字節跳動與中文維基百科出走人員達成協議，為求聞百科提供技術與經濟支持，字節跳動旗下頭條百科負責人向界面新聞回應稱傳聞不屬實[^4]。IT之家同日引述界面新聞的回應報導，頭條百科稱採取開放合作模式，近期邀請多名優秀中文百科編輯參與創作，兼職編輯來自不同公司與學校[^5]。求聞百科與[[baidu-baike|百度百科]]同屬中文線上百科市場，兩站的營運模式不同，求聞百科採用維基式志願者編輯與開放版權路線，百度百科由商業公司營運。

## 營運

無錫共筆全書網路有限責任公司成立於2022年2月，公司網站描述稱其旨在營運包括求聞百科在內的一系列協作項目[^11]。「求聞」商標由無錫共筆全書網路有限責任公司申請註冊，申請日期為2022年12月12日，專用權期限自2023年6月14日起至2033年6月13日止，申請人地址位於江蘇省無錫市[^10]。求聞百科在GitHub設有組織帳號，公開儲存庫包括求聞系列項目的介面樣式、介面腳本與小工具程式碼，以及基於Timeless外觀開發的MediaWiki外觀[^7]。

求聞百科官方網站的版本頁面顯示，網站由MediaWiki驅動，安裝的皮膚包括公民、Gongbi與Vector，Gongbi被描述為基於Timeless的新一代求聞百科主題[^8]。MediaWiki官方網站的使用站點列表把求聞百科列入中文MediaWiki站點，描述稱該站由百餘名中文維基百科編者在中國大陸建立，期望打造高品質網路百科全書，推廣開放版權與自由開源軟體理念[^6]。Similarweb把求聞百科列為baike.com的相似網站，引用站方描述稱求聞百科是由志願者合作編纂的網路百科全書，目標是創造版權開放、品質優良、內容豐富的線上百科全書[^9]。

## 語言

求聞百科是中文網站，MediaWiki官方站點列表將其歸入中文語言站點，站內條目、方針頁面與介面文字以中文呈現[^6]。求聞百科的條目來源以中文維基百科文本為主，中文維基百科本身是單一中文版本，讀者來自台灣、香港、澳門、新加坡、馬來西亞與海外華人社群，大陸讀者因封鎖難以直接存取[^3]。求聞百科的定位是服務中國大陸境內讀者的中文百科，編輯社群主要由原中文維基百科的大陸編輯組成，語言版本不按國家或地區拆分[^6]。

## 立場

《快公司》報導，求聞百科的設計目標是在中國大陸境內可直接存取，代價是遵守政府審查規定，Techyan稱新站是中文維基百科的硬分叉[^3]。維基媒體基金會的立場是封禁源於行為問題，包括協調偏袒親北京觀點、干預管理員選舉、威脅與人肉搜尋其他編輯，丹尼斯稱行動規模與性質前所未有[^3]。Techyan的立場是封禁移除親北京聲音會使天平傾向反北京力量，他認為中文維基百科需要大陸觀點參與才能維持平衡[^3]。求聞百科與[[conservapedia|保守百科]]、[[grokipedia|Grokipedia]]同屬帶有明確價值取向的百科網站，三者的取向來源不同，求聞百科源於中文維基社群的政治分裂。

## 現況

求聞百科網站持續運作，官方版本頁面列出MediaWiki與多款皮膚的版本資訊，顯示站方持續維護軟體與介面[^8]。求聞百科的GitHub組織公開介面樣式與腳本程式碼，儲存庫在2026年仍有更新紀錄，反映技術維護工作持續進行[^7]。Similarweb在2026年的相似網站分析中仍把求聞百科列入百科類網站的競爭者名單，顯示該站在中文百科市場保持可見度[^9]。求聞百科與[[uncyclopedia|偽基百科]]同為維基式網站，前者以嚴肅條目與政治立場為定位，後者以戲仿幽默為定位，兩站的編輯文化差異明顯。`,
  sources: [
    { title: 'Exclusive: Wikipedia bans 7 mainland Chinese power users over infiltration and exploitation in unprecedented clampdown', url: 'https://hongkongfp.com/2021/09/14/exclusive-wikipedia-bans-7-mainland-chinese-power-users-over-infiltration-and-exploitation-in-unprecedented-clampdown/', publisher: 'Hong Kong Free Press', date: '2021-09-14', accessDate: '2026-12-20' },
    { title: 'Behind Chinese Wikipedia user ban: threats, verbal attacks and election canvassing', url: 'https://advox.globalvoices.org/2021/09/23/behind-chinese-wikipedia-user-ban-threats-verbal-attacks-and-election-canvassing/', publisher: 'Global Voices Advox', date: '2021-09-23', accessDate: '2026-12-20' },
    { title: 'The war over Chinese Wikipedia is a warning for the open internet', url: 'https://www.fastcompany.com/90692176/chinese-wikipedia', publisher: 'Fast Company', date: '2021-12-18', accessDate: '2026-12-20' },
    { title: '科技早報：字節回應創建求聞百科', url: 'https://www.jiemian.com/article/7080964.html', publisher: '界面新聞', date: '2022-02-07', accessDate: '2026-12-20' },
    { title: '字節跳動回應與中文維基百科人員合作創建新求聞百科：不屬實', url: 'https://m.ithome.com/html/601987.htm', publisher: 'IT之家', date: '2022-02-07', accessDate: '2026-12-20' },
    { title: 'Sites using MediaWiki/zh', url: 'https://www.mediawiki.org/wiki/Sites_using_MediaWiki/zh', publisher: 'MediaWiki', accessDate: '2026-12-20' },
    { title: '求聞百科 Qiuwen Baike', url: 'https://github.com/qiuwenbaike', publisher: 'GitHub', accessDate: '2026-12-20' },
    { title: '版本 - 求聞百科，共筆求聞', url: 'https://www.qiuwenbaike.cn/wiki/Special:%E7%89%88%E6%9C%AC', publisher: '求聞百科', accessDate: '2026-12-20' },
    { title: 'baike.com Competitors - Top Sites Like baike.com', url: 'https://www.similarweb.com/website/baike.com/competitors/', publisher: 'Similarweb', accessDate: '2026-12-20' },
    { title: '求聞商標查詢第16類', url: 'https://tm.aliyun.com/detail/82be_68826711_16', publisher: '阿里雲商標', accessDate: '2026-12-20' },
    { title: 'www.gongbiquanshu.cn的綜合查詢', url: 'https://www.aizhan.com/cha/www.gongbiquanshu.cn/', publisher: '愛站網', accessDate: '2026-12-20' },
    { title: 'Wikimedia bans seven Chinese users citing security risk', url: 'https://malware.news/t/wikimedia-bans-seven-chinese-users-citing-security-risk/52704', publisher: 'Malware News', accessDate: '2026-12-20' },
  ],
  relatedIds: ['baidu-baike', 'grokipedia', 'conservapedia', 'uncyclopedia', 'china', 'hong-kong', 'qiuzhen-baike'],
};
