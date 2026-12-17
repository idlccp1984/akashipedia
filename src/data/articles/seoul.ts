import { Article } from '../../types';

export const seoulArticle: Article = {
  id: 'seoul',
  title: '首爾',
  category: '地理/城市',
  categories: ['地理/城市', '地理/韓國地理', '歷史/韓國史', '政治/韓國政治', '經濟/韓國經濟', '文化/韓國文化'],
  date: '2026-12-17',
  icon: '🏙️',
  excerpt: '首爾是韓國首都和最大城市，位於漢江流域，面積605.20平方公里，2023年人口963萬8,799人，下轄25個自治區。',
  infobox: {
    title: '首爾',
    subtitle: '首爾特別市',
    rows: [
      { label: '正式名稱', value: '首爾特別市' },
      { label: '國家', value: '韓國' },
      { label: '地位', value: '首都' },
      { label: '市長', value: '吳世勳' },
      { label: '面積', value: '605.20平方公里' },
      { label: '人口', value: '9,638,799人（2023年）' },
      { label: '行政區', value: '25個自治區、426個洞' },
      { label: '主要河流', value: '漢江' },
      { label: '時區', value: 'UTC+9' },
    ],
  },
  markdown: `**首爾**是韓國的首都和最大城市，正式名稱為首爾特別市，位於朝鮮半島西北部的漢江流域。首爾面積605.20平方公里，2023年人口963萬8,799人，下轄25個自治區。首爾集中韓國的政府機關、企業總部、大學和文化產業，漢江把市區分成江北和江南兩部分。

## 地理

首爾位於韓國西北部，市中心距離黃海約60公里，[[han-river|漢江]]流經市區後向西注入黃海[^1]。漢江在首爾市內的河段寬約1.2公里，長約41.5公里，首爾市政府把漢江稱為韓國的象徵和首爾重要的公共空間[^5]。漢江兩岸分布公園、橋梁、住宅區和辦公區，江南和江北透過多座橋梁和地鐵線連接[^5]。

首爾歷史城區位於漢江北岸的盆地，周圍有海拔約300公尺的低山，景福宮、宗廟和社稷壇分布在城區北部和東部一帶[^1]。北漢山位於首爾北部，仁王山、駱山、南山環繞舊城區，形成首爾舊城的自然邊界[^1]。

首爾屬溫帶季風氣候，冬季寒冷乾燥，夏季高溫多雨，年溫差大[^15]。大英百科全書記載首爾氣候受大陸性氣團和季風影響，夏季降雨集中，冬季低溫明顯[^15]。

## 歷史

### 朝鮮王朝

[[joseon|朝鮮王朝]]創建者李成桂在1394年把首都遷到漢陽，漢陽後來稱為漢城，成為朝鮮王朝的政治中心[^1]。首爾在1394年到1948年朝鮮半島分裂前長期擔任朝鮮半島的首都，期間1399年到1405年曾短暫遷都[^1]。景福宮是朝鮮王朝的主要宮殿，宗廟供奉朝鮮王室祖先牌位，兩處建築都位於漢江北岸的歷史城區[^6]。

朝鮮王朝時期官方名稱先後使用漢陽和漢城，民間通稱「首爾」，意指首都[^1]。1910年到1945年日本統治期間，首爾官方名稱改為京城，1948年大韓民國成立後，首爾成為正式名稱[^1]。

### 分裂之後

1948年韓國建國後，首爾成為[[south-korea|韓國]]首都，[[pyongyang|平壤]]成為[[north-korea|北朝鮮]]的政府所在地[^1]。1950年韓戰爆發，首爾多次易手，城市建築和基礎設施遭受嚴重破壞，戰後展開大規模重建[^6]。首爾人口在戰後快速增加，市區從漢江北岸擴展到江南地區，江南區、瑞草區、松坡區等地形成新的住宅和商業中心[^3]。

1988年9月17日到10月2日，首爾舉行[[1988-summer-olympics|1988年夏季奧林匹克運動會]]，159個國家和地區的8,391名運動員參賽，韓國獲得12面金牌，獎牌榜排名第四[^13]。奧運會期間首爾完成蠶室綜合運動場等場館建設，城市交通和漢江沿岸景觀同步整備[^13]。

2024年12月3日晚間，時任總統尹錫悅宣布緊急戒嚴，國會議員在首爾汝矣島國會議事堂表決要求解除戒嚴，戒嚴約6小時後結束[^14]。中央社2026年12月14日報導，韓國大法院維持前行政安全部長官李祥敏9年有期徒刑判決，李祥敏因參與戒嚴行動被控涉及內亂[^14]。

## 行政區劃

首爾市政府公布的2025年現況記載，首爾面積605.20平方公里，2023年人口963萬8,799人，行政區域包含25個自治區和426個洞[^2]。25個自治區包括鐘路區、中區、龍山區、麻浦區、江南區、瑞草區、松坡區等，每個自治區設有區廳和區議會[^3]。江南區2025年1月人口56萬4,280人，面積39.50平方公里，下轄22個洞；麻浦區人口37萬3,874人，下轄16個洞[^3]。

首爾市長吳世勳2021年4月就任第38任市長，2022年7月就任第39任市長，2026年7月1日就任第40任市長[^4]。首爾特別市政府負責交通、住宅、環境、福利、文化等市政事務，首爾特別市議會負責審議條例和預算[^2]。

鐘路區和中區是首爾歷史行政中心，景福宮、昌德宮、宗廟、光化門和首爾市廳分布在這一帶[^3]。江南區、瑞草區和松坡區位於漢江南岸，企業辦公大樓、百貨公司、補習班和高價住宅集中在江南三區[^3]。

## 人口

首爾2023年人口963萬8,799人，人口密度約每平方公里1萬5,900人，是韓國人口最多的城市[^2]。大英百科全書把首爾稱為首要城市，指出首爾在韓國政府、經濟、文化和教育領域占據主導地位[^6]。首爾周邊的京畿道和仁川組成首都圈，首都圈人口超過韓國總人口一半，通勤人口每天往返首爾和周邊城市[^6]。

首爾人口曾經超過1,000萬人，近年因低出生率、住宅價格和人口遷往京畿道，登記人口降到約960萬人[^2]。首爾市政府的行政區資料顯示，松坡區、江南區、江西區等自治區人口超過50萬人，鐘路區和中區常住人口較少，日間就業人口較多[^3]。

## 經濟

韓國資料統計部公布的2024年地區所得初步結果顯示，首爾地區生產總額575兆韓元，占全國22.5%，規模僅次於京畿道的651兆韓元[^7]。首爾、京畿道和仁川組成的首都圈2024年地區生產總額1,352兆韓元，占全國52.8%[^7]。韓聯社2025年12月23日報導，全國地區生產總額2024年成長6.2%，達到2,561兆韓元，首爾為575兆韓元[^8]。

首爾是韓國商業和金融中心，銀行、證券公司、保險公司和大型企業總部集中在汝矣島、江南和鐘路一帶[^6]。大英百科全書記載，三星、樂金等電子企業和現代、起亞等汽車企業在首爾設有總部或主要辦公據點，資訊科技和電子產業取代紡織、服裝等傳統製造業，成為首都圈重要產業[^6]。

[[k-pop|K-pop]]娛樂公司總部多設在首爾，SM娛樂位於城東區，HYBE位於龍山區，JYP娛樂位於江東區，YG娛樂位於麻浦區[^16]。四家公司分處不同自治區，粉絲活動、演唱會場館和周邊商店分布在聖水、龍山、弘大和江南等地[^16]。

## 交通

[[seoul-metro|首爾地鐵]]1號線1974年8月15日開通，2號線1980年開通，3號線和4號線1985年開通，5號線到8號線在1995年到2000年間陸續開通，9號線2009年開通[^9]。首爾交通公社營運2號線、5號線、6號線、7號線、8號線全部路段，1號線、3號線、4號線和韓國鐵道公社直通運轉[^9]。首都圈電鐵把首爾連接到仁川、京畿道各城市，仁川國際機場鐵道連接首爾站、金浦機場和仁川國際機場[^9]。

首爾站是韓國鐵路重要樞紐，京釜線、京義線、機場鐵道和地鐵1號線、4號線在此交會[^9]。清涼里站、龍山站和水西站分擔高速鐵路和廣域鐵路旅客，減少首爾站的集中負荷[^9]。

## 文化

聯合國教育、科學及文化組織世界遺產名錄收錄韓國17處遺產，首爾境內有宗廟和昌德宮建築群，朝鮮王陵分布在首爾和京畿道等地[^10]。昌德宮1405年建成，1592年景福宮遭日本軍隊焚毀後，昌德宮成為朝鮮王朝主要王宮，直到1867年景福宮重建完成[^12]。昌德宮1997年列入世界遺產名錄，宗廟1995年列入世界遺產名錄，朝鮮王陵2009年列入世界遺產名錄[^10]。

朝鮮王陵由40座陵墓組成，分布在18處地點，建造年代從1408年延續到1966年，陵墓選址重視背山面水和祖先祭祀儀式[^11]。首爾境內的宣靖陵、泰陵、獻陵等王陵保留祭祀建築、石像和陵墓封土，周邊山林限制開發[^11]。

首爾約有一半韓國主要大學和研究機構，首爾大學、高麗大學、延世大學、梨花女子大學和淑明女子大學都位於首爾[^6]。弘大一帶聚集大學、獨立音樂演出場所、咖啡店和服飾商店，麻浦區和西大門區形成青年文化聚集區[^3]。

## 國際關係

首爾和[[china|中國]]北京、[[japan|日本]]東京等城市維持姊妹城市或友好城市關係，交流範圍包含文化、環境、交通和青年活動[^2]。首爾市政府透過國際會議、觀光推廣和智慧城市合作，向海外城市介紹首爾的交通管理和數位行政經驗[^2]。`,
  sources: [
    { title: 'Seoul', url: 'https://www.britannica.com/place/Seoul', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-17' },
    { title: 'Evolution of the administrative districts', url: 'https://english.seoul.go.kr/city-hall/history-of-administration/2-evolution-of-the-administrative-districts/', publisher: 'Seoul Metropolitan Government', accessDate: '2026-12-17' },
    { title: 'Districts in Seoul', url: 'https://english.seoul.go.kr/?p=30656', publisher: 'Seoul Metropolitan Government', accessDate: '2026-12-17' },
    { title: 'History', url: 'https://english.seoul.go.kr/city-hall/mayors-office/mayors-history/', publisher: 'Seoul Metropolitan Government', accessDate: '2026-12-17' },
    { title: 'Mayor Oh Se-hoon’s Global Blueprint for Han River, Great Han River Project is Announced', url: 'https://english.seoul.go.kr/mayor-oh-se-hoons-global-blueprint-for-han-river-great-han-river-project-is-announced/', publisher: 'Seoul Metropolitan Government', accessDate: '2026-12-17' },
    { title: 'Seoul', url: 'https://kids.britannica.com/students/article/Seoul/276990/207868-toc', publisher: 'Britannica Kids', accessDate: '2026-12-17' },
    { title: 'Preliminary Results of Regional Income in 2024', url: 'https://mods.go.kr/boardDownload.es?bid=11755&list_no=443802&seq=1', publisher: 'Ministry of Data and Statistics', date: '2025-12-23', accessDate: '2026-12-17' },
    { title: 'Regional GDP grows 6.2 pct in 2024 on gains in manufacturing sector', url: 'https://en.yna.co.kr/view/AEN20251223003500320', publisher: 'Yonhap News Agency', date: '2025-12-23', accessDate: '2026-12-17' },
    { title: 'Seoul Metro', url: 'https://www.railwaygazette.com/data/knowledge-hub/organisation-categories/organisation-countries/korea-south/seoul-metro/', publisher: 'Railway Gazette International', accessDate: '2026-12-17' },
    { title: 'Republic of Korea', url: 'https://whc.unesco.org/en/statesparties/kr/', publisher: 'UNESCO World Heritage Centre', accessDate: '2026-12-17' },
    { title: 'Royal Tombs of the Joseon Dynasty', url: 'https://whc.unesco.org/en/list/1319/', publisher: 'UNESCO World Heritage Centre', accessDate: '2026-12-17' },
    { title: 'UNESCO Heritage in Korea', url: 'https://kccuk.org.uk/en/about-korea/culture-and-arts/unesco-heritage-korea/', publisher: 'Korean Cultural Centre UK', accessDate: '2026-12-17' },
    { title: '24th Olympic Games: Seoul 1988', url: 'https://en.olympic.cn/games/summer/2004-03-27/466314.html', publisher: 'Chinese Olympic Committee', accessDate: '2026-12-17' },
    { title: '南韓戒嚴案首例定讞　前內政部長李祥敏涉內亂罪遭判9年', url: 'https://www.cna.com.tw/news/aopl/202612140116.aspx', publisher: '中央通訊社', date: '2026-12-14', accessDate: '2026-12-17' },
    { title: 'Seoul - Climate', url: 'https://www.britannica.com/place/Seoul/Climate', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-17' },
    { title: '首爾主要娛樂公司位於哪些地區？', url: 'https://kpophere.com/zh-tw/travel/seoul-entertainment-company-areas/', publisher: 'KPOP HERE', accessDate: '2026-12-17' },
  ],
  relatedIds: ['south-korea', 'pyongyang', 'north-korea'],
};
