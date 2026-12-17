import { Article} from '../../types';

export const pttArticle: Article = {
id: 'ptt',
title: 'PTT',
category: '科技/網路平台',
categories: ['科技/網路平台', '文化/網路文化', '社會/台灣社會', '科技/網際網路', '歷史/台灣網路史'],
date: '2026-12-17',
icon: '💬',
excerpt: 'PTT是台灣電子佈告欄系統，正式名稱為批踢踢實業坊，1995年由台大學生杜奕瑾創立。它以純文字介面、看板討論與推噓文系統聞名，累積超過150萬註冊帳號。',
infobox: {
title: 'PTT',
subtitle: '批踢踢實業坊',
rows: [
{ label: '正式名稱', value: '批踢踢實業坊'},
{ label: '成立', value: '1995年9月14日'},
{ label: '創辦人', value: '杜奕瑾'},
{ label: '類型', value: '電子佈告欄系統（BBS）'},
{ label: '性質', value: '非營利、非商業'},
{ label: '註冊帳號', value: '超過150萬'},
{ label: '網址', value: 'www.ptt.cc'},
],
},
markdown: `**PTT**是台灣電子佈告欄系統，正式名稱為批踢踢實業坊，1995年9月14日由國立臺灣大學資訊工程學系學生杜奕瑾創立。它以非營利、非商業的方式運作，黑底白字的純文字介面、看板制討論與推噓文系統是主要特色，累積超過150萬註冊帳號，是台灣歷史最久的大型網路社群之一。

## 歷史

PTT在1995年9月14日開站，創辦人[[ethan-tu|杜奕瑾]]當時就讀[[national-taiwan-university|國立臺灣大學]]資訊工程學系二年級，在宿舍以一台486個人電腦架設站台[^1]。國立臺灣大學的簡介記錄杜奕瑾在學期間擔任台灣最大BBS站批踢踢的創站站長[^2]。天下雜誌《換日線》形容PTT是全華文世界最大的BBS網路社群，鄉民組織規範、社群習性與動員力深深影響台灣社會[^1]。

杜奕瑾在2017年的演講中回顧，鄉民文化來自台灣最大的BBS站PTT，PTT不是公司，而是1995年前後創立的非營利組織[^3]。2009年莫拉克颱風侵台後，PTT使用者組成鄉民救災團，運用BBS資訊即時性、互動性與串聯優勢募集物資、整合災情資訊，數位時代當時已稱PTT為台灣最大的BBS站[^4]。

PTT核心系統原始碼以開放原始碼方式公開在GitHub的pttbbs專案，專案說明稱其為批踢踢實業坊核心系統原始碼，授權以GPL為主[^6]。台灣人工智慧實驗室的介紹同樣把PTT描述為非商業、開放原始碼的線上平台[^5]。

## 運作

PTT採看板制討論，台灣人工智慧實驗室2017年的介紹指出全站看板超過兩萬個，主題涵蓋多種領域，每日產生約50萬則留言[^5]。站方管理規則曾引發鄉民反彈，2016年站方試行處理聚眾癱瘓看板的規則，公告兩天後因反對聲浪緊急終止，數位時代評論以此討論社群媒體管理的政治問題[^7]。

推噓文是PTT具辨識度的設計，使用者以推、噓、箭頭回應文章，台灣人工智慧實驗室的記者快抄系統收集推與噓，呈現大眾對文章的反應[^5][^7]。政治大學社會學系黃厚銘的研究指出，PTT推文中的起鬨、反串文、電影台詞接龍展現反規訓意涵的歧異文化，鄉民以流動群聚的方式擾亂板面秩序，同時保持與體制的距離[^9]。

## 看板

[[gossiping|八卦板]]是PTT討論時事與社會議題的主要看板，陳良瑋與周保男2015年發表於《教育學誌》的研究指出，八卦板註冊人數眾多、主題廣泛，公司行號與政府機關甚至成立PTT監看小組掌握民意動向[^8]。聯合新聞網的選讀文章記錄八卦板、女板、男板是鄉民駐足討論的看板，板上議題常被大眾傳媒報導[^11]。

2009年鄉民救災團運作期間，災情資訊散見於八卦板與各地方看板，使用者另開Emergency看板整合颱風消息、災情回報、物資團購與義工招募[^4]。政黑板與八卦板至今仍是政治議題攻防的看板，2026年中央通訊社與自由時報報導境外帳號使用相同IP，分別在政黑板與八卦板發表立場相反的文章挑起對立[^12][^13]。

## 鄉民文化

PTT使用者自稱鄉民，數位時代指出這個稱呼起源於電影《九品芝麻官》狀師方唐鏡的對白「我是和鄉民一起進來看熱鬧的」，匿名使用者借台詞自嘲愛起鬨、湊熱鬧[^10]。陳良瑋與周保男的研究指出，PTT社群專屬符號提高了新加入者的進入門檻，浸淫時間夠長後門檻自然消失[^8]。

陳良瑋與周保男以2014年八卦板12篇推爆文章做內容分析，發現性別、年齡、種族、階級意識型態都再現在網民評論中，性別、種族、階級意識型態出現頻率最高，性別與種族主題文章的酸文攻擊字眼特別強烈[^8]。研究同時指出，鄉民中持嘲諷口氣者被稱為酸民，發言常帶偏見或意識型態[^8]。

## 社會影響

鄉民的組織動能曾用於救災，2009年莫拉克颱風後，PTT鄉民救災團在自由廣場募集物資，北區超過200位鄉民投入，高雄超過300位鄉民支援，醫療義工團隨後成立[^4]。杜奕瑾把這種組織方式稱為鄉民文化，認為使用者會組織各式專業能力共同解決熱門問題[^3]。

杜奕瑾2017年自美國返台創立台灣人工智慧實驗室，為非營利人工智慧研究機構[^2]。實驗室推出的AI記者「記者快抄」每30分鐘抓取PTT重要文章，依熱門主題自動產生新聞，每日約產出500篇[^5]。

## 假訊息

2018年9月，關西機場事件引發假新聞爭議，錯誤訊息經[[china|中國]]媒體、微博轉傳至PTT八卦板，駐大阪辦事處長蘇啟誠輕生後，PTT被指控是假新聞源頭[^14]。杜奕瑾公開反駁，主張中國媒體先報導派車消息，台灣媒體跟進渲染，PTT鄉民在兩小時內就踢爆錯誤內容[^14]。台北時報報導指出，PTT在事件後宣布停止審核新帳號申請，理由是註冊流程浮濫，消息引發網友對選舉期間政治操作的大量猜測[^14]。

註冊暫停持續約一年半，2020年3月站方重新開放註冊，初期僅限台大信箱，全面開放時間另行公告[^15]。美國全國公共廣播電台2024年報導指出，PTT約有150萬帳號，處於台灣社會假訊息辯論的中心，假故事常先在PTT與[[dcard|Dcard]]出現，再被資源不足的新聞媒體放大傳播[^16]。

2026年12月，國安人士向中央通訊社表示，境外帳號使用相同IP在PTT政黑板力挺包容移工、又在八卦板鄙視移工，點燃族群與勞資對立[^12]。自由時報報導同組IP帳號在政黑板與八卦板分飾藍綠兩角，並以帶風向方式號召群眾行動[^13]。

2022年6月，新北市政府在公務網路封鎖PTT，市府表示理由是例行資安檢視與防止非公務活動，事件引發公部門網路管制範圍的討論[^17]。

## 技術

PTT長期使用未加密的Telnet連線，帳號密碼以明文傳輸，存在遭攔截風險[^18]。2022年4月15日，PTT關閉未加密Telnet連線，使用者改以WebSocket或SSH連線登入[^18][^19]。T客邦報導指出，關閉Telnet是基於帳號與密碼安全考量，網頁版與第三方App不受影響[^19]。

PTT是終端機形式的BBS，台灣人工智慧實驗室稱其為台灣最大的終端機式電子佈告欄系統[^5]。核心程式碼公開在GitHub，包含文字模式主程式與文件，採GPL授權散布[^6]。

## 現況

台灣人工智慧實驗室的介紹記錄PTT註冊使用者超過150萬，尖峰時段同時在線超過15萬人[^5]。美國全國公共廣播電台2024年的報導同樣以約150萬帳號描述PTT規模[^16]。

[[taiwan|台灣]]的假訊息與認知作戰討論仍把PTT列為重要場域，2026年中央通訊社與自由時報的報導都記錄政黑板與八卦板遭境外帳號操作議題[^12][^13]。學術研究持續以PTT文本分析鄉民文化、意識型態與推文歧異文化[^8][^9]。非營利、非商業的定位自創立以來維持至今，杜奕瑾與台灣人工智慧實驗室的公開說明都如此描述PTT[^3][^5]。
`,
sources: [
{ title: '「PTT之父」杜奕瑾卸下微軟小娜研發總監，要建設台灣人工智慧實驗基地', url: 'https://crossing.cw.com.tw/article/7805', publisher: '天下雜誌《換日線》', accessDate: '2026-12-17', date: '2017-03-31'},
{ title: '杜奕瑾(PTT創立人) -「AI in precision health」', url: 'https://bst.ntu.edu.tw/News_Content_n_36785_s_105466.html', publisher: '國立臺灣大學生化科技學系', accessDate: '2026-12-17', date: '2022-04-22'},
{ title: '台灣人工智慧實驗室創辦人杜奕瑾：讓我們集結台灣不遜全球的人才與實力，在AI革命中取得先機，共同解決世紀的難題', url: 'https://crossing.cw.com.tw/article/8126', publisher: '天下雜誌《換日線》', accessDate: '2026-12-17', date: '2017-06-09'},
{ title: '網路救災的可能性「PTT鄉民救災團」的誕生', url: 'https://www.bnext.com.tw/article/2244/BN-ARTICLE-2244', publisher: '數位時代', accessDate: '2026-12-17', date: '2009-08-19'},
{ title: 'PTT Hired First AI Reporter Named Copycat (記者快抄)', url: 'https://ailabs.tw/human-interaction/ptt-hired-ai-reporter/', publisher: '台灣人工智慧實驗室', accessDate: '2026-12-17'},
{ title: 'ptt/pttbbs：批踢踢實業坊核心系統原始碼', url: 'https://github.com/ptt/pttbbs', publisher: 'GitHub', accessDate: '2026-12-17'},
{ title: '[曹家榮]「不爽不要用」是廢話——從Ptt戒嚴條款與Facebook趨勢話題事件看社群媒體管理的「政治」問題', url: 'https://www.bnext.com.tw/article/40004/BN-2016-06-23-161749-178?sn_f=1&sn_u=cGieuyB7WKIR850UYJCNOThhpKrLj3WBXgczycLR', publisher: '數位時代', accessDate: '2026-12-17', date: '2016-06-23'},
{ title: '網路社群發言文化分析之個案研究', url: 'https://tpl.ncl.edu.tw/NclService/pdfdownload?filePath=lV8OirTfsslWcCxIpLbUfhQHstx_oOBLD4iFQOiaUnEGVQlYdnNgPFPg8oHCy0YN&imgType=Bn5sH4BGpJw=&key=wXy2aTk2cb9PY0CEp2EQSkqTz9mmZmkxfdbG1KuViEceVVU9OyINO4qBZJhLTxWd&xmlId=0006848549', publisher: '教育學誌', accessDate: '2026-12-17', date: '2015-11'},
{ title: '個人與社會的愛恨交織：Live文與宅男研究', url: 'https://ah.lib.nccu.edu.tw/bitstream/140.119/115015/1/102-2410-H-004-069-MY2.pdf', publisher: '國立政治大學', accessDate: '2026-12-17', date: '2016-01-25'},
{ title: '科技不只影響追劇，還影響我們如何稱呼自己', url: 'https://www.bnext.com.tw/article/46937/technology-video-movie-youtube-cd-dvd-tv-ott?sn_f=1&sn_u=82ce38160cc93daa35bf13fd9773a93f', publisher: '數位時代', accessDate: '2026-12-17'},
{ title: '我說妳是妳就是──PTT「母豬教」中的厭女與性別挑釁', url: 'https://sdgs.udn.com/sdgs/story/120990/4397063', publisher: '聯合新聞網', accessDate: '2026-12-17'},
{ title: '國安人士：中國介選規模創高　AI精準操弄議題影響投票意向', url: 'https://www.cna.com.tw/news/aipl/202612140041.aspx', publisher: '中央通訊社', accessDate: '2026-12-17', date: '2026-12-14'},
{ title: '北京介選內幕》假帳號「罷免蔣萬安」延長賽！抓包同IP分飾藍綠PTT引戰', url: 'https://news.ltn.com.tw/news/politics/breakingnews/5672126', publisher: '自由時報', accessDate: '2026-12-17', date: '2026-12-14'},
{ title: 'PTT refuses new users after fake news incident', url: 'https://www.taipeitimes.com/News/taiwan/archives/2018/09/17/2003700586', publisher: 'Taipei Times', accessDate: '2026-12-17', date: '2018-09-17'},
{ title: '灑花！遭網軍摧殘 PTT時隔1年半再度開放註冊', url: 'https://www.chinatimes.com/realtimenews/20200304005829-260508?chdtv', publisher: '中時新聞網', accessDate: '2026-12-17', date: '2020-03-04'},
{ title: 'Taiwan deals with lots of misinformation, and it is harder to track down', url: 'https://radio.kttz.org/2024-01-11/taiwan-deals-with-lots-of-misinformation-and-its-harder-to-track-down', publisher: 'KTTZ', accessDate: '2026-12-17', date: '2024-01-11'},
{ title: '新北市政府公務網路封鎖PTT', url: 'https://www.cna.com.tw/news/aloc/202206130358.aspx', publisher: '中央通訊社', accessDate: '2026-12-17', date: '2022-06-13'},
{ title: 'PTT關閉未加密Telnet連線', url: 'https://3c.ltn.com.tw/news/48608', publisher: '自由時報3C科技', accessDate: '2026-12-17'},
{ title: 'PTT關閉Telnet，改用WebSocket與SSH', url: 'https://www.techbang.com/posts/95625-ptt-pcman-webstock-ssh', publisher: 'T客邦', accessDate: '2026-12-17'},
],
relatedIds: ['taiwan', 'miin', 'threads'],
};
