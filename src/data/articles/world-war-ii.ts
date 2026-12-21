import { Article } from '../../types';

export const worldWarIiArticle: Article = {
  id: 'world-war-ii',
  title: '第二次世界大戰',
  category: '歷史/世界史',
  categories: ['歷史/世界史', '歷史/戰爭史', '政治/國際關係', '歷史/台灣史', '社會/人權'],
  date: '2026-12-22',
  icon: '🌍',
  excerpt: '第二次世界大戰是1939年至1945年的全球軍事衝突，同盟國與軸心國在歐洲、亞洲、太平洋、北非等地交戰，死亡人數估計達數千萬，戰後聯合國成立，美國、蘇聯成為超級大國。',
  infobox: {
    title: '第二次世界大戰',
    subtitle: 'World War II',
    rows: [
      { label: '期間', value: '1939年9月1日－1945年9月2日' },
      { label: '地點', value: '歐洲、亞洲、太平洋、北非、全球' },
      { label: '同盟國', value: '美國、蘇聯、英國、中國等' },
      { label: '軸心國', value: '德國、日本、義大利等' },
      { label: '結果', value: '同盟國勝利' },
      { label: '死亡估計', value: '3,500萬至6,000萬人（大英百科全書）' },
      { label: '歐洲結束', value: '1945年5月8日德國投降' },
      { label: '亞洲結束', value: '1945年9月2日日本簽署降書' },
    ],
  },
  markdown: `**第二次世界大戰**是1939年至1945年發生的全球軍事衝突，交戰雙方分為同盟國、軸心國，戰場遍及歐洲、亞洲、太平洋、北非、大西洋。戰爭1939年9月1日由德國入侵波蘭揭開序幕，1945年9月2日日本簽署投降文件結束。死亡人數估計達數千萬，戰後聯合國成立，美國、蘇聯成為超級大國，冷戰隨之展開。

## 背景

大英百科全書記載，第二次世界大戰是1939年至1945年涉及世界幾乎每個地區的衝突[^1]。1939年初，[[germany|德國]]獨裁者[[adolf-hitler|阿道夫·希特勒]]決心入侵佔領波蘭，德國與[[soviet-union|蘇聯]]簽訂互不侵犯條約，秘密約定瓜分波蘭[^2]。亞洲戰場起點更早，日本1937年全面侵華，[[china|中國]]抗日戰爭持續八年，中國戰場牽制大量日軍兵力[^1]。

## 爆發

1939年9月1日清晨，德軍對波蘭發動突襲，德國戰艦石勒蘇益格-荷爾斯泰因號炮擊但澤港波蘭要塞，入侵行動持續至10月5日[^3]。德國裝甲部隊快速切穿波蘭防線，戰術得名「閃電戰」，英國、法國9月3日對德國宣戰[^3]。蘇聯紅軍9月17日依德蘇密約條款自東面越過波蘭邊境，波蘭被納粹德國、蘇聯瓜分[^3]。

大英百科全書統計，入侵波蘭行動德軍損失14,000人死亡失蹤、30,000人受傷，波蘭軍隊66,000人死亡、130,000人受傷、400,000人被俘[^3]。波蘭流亡政府組建地下抵抗運動，流亡軍隊在海外與同盟國並肩作戰[^3]。

## 歐洲戰場

1940年德國入侵丹麥、挪威、低地國家、法國，法國投降，英國在不列顛空戰中守住本土，成為同盟國反攻基地[^1]。1941年6月22日，德國發動巴巴羅薩行動入侵蘇聯，投入約150個師、300萬兵力、3,000輛戰車、7,000門火炮、2,500架飛機，大英百科全書稱之為人類史上最大規模入侵部隊[^4]。德軍三路進攻列寧格勒、烏克蘭、莫斯科，蘇聯領導層措手不及，紅軍處於未備戰狀態[^4]。

1942年秋至1943年初，史達林格勒戰役扭轉東線戰局，蘇軍勝利摧毀兩支德國軍隊，大英百科全書稱此役標誌第三帝國走向終結的開端，蘇軍守城死亡逾百萬人[^5]。1944年6月6日，同盟國在法國諾曼第登陸，逾15萬名士兵登陸海灘，5,000多艘船隻、11,000架飛機參與行動，開闢歐洲第二戰場[^6]。1945年4月30日希特勒在柏林自殺，5月8日德國無條件投降，歐洲戰爭結束[^5]。

## 太平洋戰場

1941年12月7日清晨7時55分，日本轟炸機、魚雷機攻擊夏威夷珍珠港的美國太平洋艦隊，美國國家檔案館記載攻擊造成美方3,435人傷亡，188架飛機、8艘戰艦、3艘輕巡洋艦、4艘其他艦艇損失或重創[^7]。珍珠港攻擊造成2,403名美國人死亡，總統小羅斯福12月8日向國會要求對日本宣戰，稱12月7日為「遺臭萬年的日子」[^8]。德國、義大利12月11日對[[united-states|美國]]宣戰，美國隨後對兩國宣戰，歐洲、亞洲戰爭合流為全球戰爭[^9]。

1942年6月3日至6日中途島海戰，美軍擊沉日本第一線航空母艦部隊，大英百科全書記載此役配合瓜達康納爾島戰役，終結日本發動攻勢戰爭的能力，太平洋戰局逆轉[^5]。同盟國在太平洋逐島反攻，1945年攻佔硫磺島、沖繩島，逼近日本本土[^1]。

## 屠殺

納粹德國、盟友、合作者在1933年至1945年間系統性迫害屠殺600萬名歐洲猶太人，美國大屠殺紀念館將此定義為大屠殺[^10]。美國國家二戰博物館記載，納粹迫害其他群體，屠殺逾25萬名羅姆人、逾300萬名蘇聯戰俘、近200萬名波蘭人、逾25萬名身心障礙者[^11]。大英百科全書傷亡表將納粹迫害受害者計入平民死亡，波蘭總死亡估計580萬人，約占戰前人口兩成[^12]。

日本在中國戰場犯下南京大屠殺等戰爭罪行，遠東國際軍事法庭認定南京陷落後最初六星期逾20萬名平民、戰俘遭屠殺，中國官方估計約30萬人，日本史學者估計多落在4萬至20萬人之間，各方數字並陳[^1]。戰後紐倫堡審判、東京審判追究德日領導人戰爭罪行[^1]。

## 結束

1945年8月6日、8月9日，美國分別在日本廣島、長崎投下原子彈，截至1945年底合計死亡估計15萬至24.6萬人，廣島9萬至16.6萬人，長崎6萬至8萬人[^13]。蘇聯8月對日宣戰進攻中國東北，日本8月15日宣布接受投降條件[^1]。1945年9月2日上午，日本外務大臣重光葵、參謀總長梅津美治郎在東京灣美國戰艦密蘇里號甲板簽署投降文件，盟軍最高統帥麥克阿瑟隨後簽字，美國國家檔案館典藏投降文件原件[^14]。

1945年10月25日，日本台灣總督安藤利吉在台北公會堂向中華民國受降代表陳儀投降，中華民國政府接管[[taiwan|台灣]]、澎湖，結束日本統治[^15]。台灣光復的法理定位至今有不同解讀，中華民國政府主張台灣光復歸還中華民國，部分學者主張1945年接管屬代表同盟國軍事佔領，雙方說法並陳[^15]。

同盟國領袖多次舉行會議協調戰略、戰後秩序，1943年開羅會議、1945年雅爾達會議、波茨坦會議先後舉行，會議決定影響德國分區佔領、日本投降條件、朝鮮半島處置、聯合國安全理事會架構[^1]。1942年1月1日，26個與軸心國交戰的國家在華盛頓簽署《聯合國家宣言》，「聯合國」名稱首度用於同盟國陣營[^17]。

## 傷亡

大英百科全書指出，二戰傷亡統計不精確，總死亡估計從3,500萬至6,000萬人不等，僅美國、大英國協官方數字較為可靠，主文採用4,000萬至5,000萬人死亡說法，稱二戰為史上最血腥衝突[^12]。美國國家二戰博物館估計全球戰鬥死亡1,500萬人、戰鬥受傷2,500萬人、平民死亡4,500萬人，合計約6,000萬人，博物館註明各來源估計差異極大，中國平民死亡單獨計算可能逾5,000萬人[^16]。

美國國家二戰博物館各國表列出，蘇聯軍人死亡880萬至1,070萬人、總死亡2,400萬人，中國軍人死亡300萬至400萬人、總死亡2,000萬人，德國總死亡660萬至880萬人，日本總死亡260萬至310萬人，美國軍人死亡416,800人[^16]。大英百科全書表列出，蘇聯總死亡估計1,800萬人，德國420萬人，日本197.2萬人，英國35.7萬人，美國29.8萬人，兩套估計數字差距明顯[^12]。大英百科全書記載，蘇聯、中國被認為承受最慘重總傷亡[^12]。

## 影響

1945年4月至6月，50國代表在舊金山完成《[[united-nations|聯合國]]憲章》，10月24日憲章生效，聯合國正式成立，美國國務院歷史辦公室記載憲章設置大會、安全理事會、經濟及社會理事會、國際法院、託管理事會、秘書處[^17]。安全理事會五個常任理事國為美國、英國、蘇聯、中國、法國[^17]。

戰後德國、奧地利、日本、朝鮮遭同盟國佔領，朝鮮半島以北緯38度線分治，德國分裂為東西兩國，歐洲殖民帝國加速瓦解，亞洲、非洲民族獨立運動興起[^1]。美國、蘇聯成為超級大國，雙方對峙形成冷戰，核子武器擴散改變戰爭形態，[[taipei-101|台北101]]所在的台灣海峽兩岸分治格局源於戰後國共內戰結果[^1]。
`,
  sources: [
    { title: 'World War II', url: 'https://www.britannica.com/event/World-War-II', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-22' },
    { title: 'World War II: The war ends', url: 'https://www.britannica.com/event/World-War-II/The-war-ends', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-22' },
    { title: 'Invasion of Poland', url: 'https://www.britannica.com/event/Invasion-of-Poland', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-22' },
    { title: 'World War II: Invasion of the Soviet Union, 1941', url: 'https://www.britannica.com/event/World-War-II/Invasion-of-the-Soviet-Union-1941', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-22' },
    { title: 'What were the turning points of World War II?', url: 'https://mendel-dev.dev-ext.britannica.com/question/What-were-the-turning-points-of-World-War-II', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-22' },
    { title: 'Module 8: World War II - 1939 to 1945, Turning Points in Europe', url: 'https://digitallearning.whro.org/courses/ushistory/mod8/top4/documents/mod8top4_content_turning.pdf', publisher: 'WHRO Digital Learning', accessDate: '2026-12-22' },
    { title: 'See Original Pearl Harbor Records at the National Archives Dec. 7', url: 'https://www.archives.gov/press/press-releases/2001/nr01-68', publisher: 'National Archives', date: '2001-05-24', accessDate: '2026-12-22' },
    { title: 'The Day of Infamy', url: 'https://www.archives.gov/publications/prologue/2016/winter/pearl-harbor', publisher: 'National Archives', date: '2016', accessDate: '2026-12-22' },
    { title: 'Pearl Harbor Attack, December 7, 1941', url: 'https://www.nationalww2museum.org/war/topics/pearl-harbor-december-7-1941?page=2', publisher: 'The National WWII Museum', accessDate: '2026-12-22' },
    { title: 'Learn about the Holocaust', url: 'https://www.ushmm.org/learn/holocaust', publisher: 'United States Holocaust Memorial Museum', accessDate: '2026-12-22' },
    { title: 'The Holocaust', url: 'https://www.nationalww2museum.org/war/articles/holocaust', publisher: 'The National WWII Museum', accessDate: '2026-12-22' },
    { title: 'World War II: Costs of the war', url: 'https://www.britannica.com/event/World-War-II/Costs-of-the-war', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-22' },
    { title: '歷史傷痕的數據真相：兩顆原子彈死多少人？廣島長崎浩劫與被遺忘的倖存者', url: 'https://uptogo.com.tw/%e6%ad%b7%e5%8f%b2/%e8%bb%8d%e4%ba%8b%e8%88%87%e6%88%b0%e7%88%ad/%e5%85%a9%e9%a1%86%e5%8e%9f%e5%ad%90%e5%bd%88%e6%ad%bb%e5%a4%9a%e5%b0%91%e4%ba%ba%ef%bc%9f/', publisher: 'UpToGo', accessDate: '2026-12-22' },
    { title: 'Surrender of Japan (1945)', url: 'https://www.archives.gov/milestone-documents/surrender-of-japan', publisher: 'National Archives', accessDate: '2026-12-22' },
    { title: 'Taiwan Retrocession Day 80th anniversary report', url: 'https://www.ocac.gov.tw/OCAC/SubSites/Pages/Detail.aspx?site=ce8898c3-ef77-41ee-8b0f-2ebce178edcf&nodeid=3775&pid=80789039', publisher: '僑務委員會', date: '2025-10-25', accessDate: '2026-12-22' },
    { title: 'Research Starters: Worldwide Deaths in World War II', url: 'https://www.nationalww2museum.org/students-teachers/student-resources/research-starters/research-starters-worldwide-deaths-world-war', publisher: 'The National WWII Museum', accessDate: '2026-12-22' },
    { title: 'The Formation of the United Nations, 1945', url: 'https://history.state.gov/milestones/1937-1945/un', publisher: 'Office of the Historian, U.S. Department of State', accessDate: '2026-12-22' },
  ],
  relatedIds: [],
};
