import { Article } from '../../types';

export const koreanWarArticle: Article = {
  id: 'korean-war',
  title: '韓戰',
  category: '歷史/戰爭史',
  categories: ['歷史/戰爭史', '歷史/東亞史', '政治/冷戰', '軍事/朝鮮半島軍事', '社會/戰爭傷亡'],
  date: '2026-12-22',
  icon: '🪖',
  excerpt: '韓戰是1950年6月25日至1953年7月27日在朝鮮半島爆發的戰爭，北朝鮮進攻韓國後，聯合國軍與中國人民志願軍先後參戰，最終以停戰協定收場，半島分裂延續至今。',
  infobox: {
    title: '韓戰',
    subtitle: '朝鮮戰爭',
    rows: [
      { label: '別名', value: '朝鮮戰爭、抗美援朝戰爭、祖國解放戰爭' },
      { label: '爆發日期', value: '1950年6月25日' },
      { label: '停戰日期', value: '1953年7月27日' },
      { label: '地點', value: '朝鮮半島' },
      { label: '交戰方', value: '韓國、聯合國軍／北朝鮮、中國人民志願軍' },
      { label: '主要指揮官', value: '麥克阿瑟、李奇威／金日成、彭德懷' },
      { label: '結果', value: '簽署停戰協定，未簽和平條約' },
      { label: '軍事分界線', value: '北緯38度線附近的非軍事區' },
    ],
  },
  markdown: `**韓戰**是1950年6月25日至1953年7月27日在[[korean-peninsula|朝鮮半島]]爆發的戰爭，又稱朝鮮戰爭。[[north-korea|北朝鮮]]軍隊越過北緯38度線進攻[[south-korea|韓國]]後，以[[united-states|美國]]為首的聯合國軍介入，[[china|中國]]人民志願軍隨後參戰。戰爭以停戰協定收場，雙方沒有簽署和平條約，半島分裂狀態延續至今。

## 背景

第二次世界大戰結束時，美國、蘇聯以北緯38度線劃分[[korean-peninsula|朝鮮半島]]受降區，北邊由蘇聯占領，南邊由美國占領，原本屬於臨時安排[^1]。1948年，南邊成立[[south-korea|大韓民國]]，北邊成立[[north-korea|朝鮮民主主義人民共和國]]，兩個政權都主張自己是半島唯一合法政府[^1]。1949年美軍、蘇軍先後撤離半島，南北之間的邊界衝突、游擊活動卻沒有停止[^1]。

北朝鮮領導人[[kim-il-sung|金日成]]多次向蘇聯領導人[[joseph-stalin|史達林]]請求支持以武力統一半島，1949年遭到拒絕，1950年4月史達林改變態度，同意提供裝備，條件是蘇聯軍隊不直接參戰[^2]。歷史學者Kathryn Weathersby根據1990年代解密的蘇聯檔案指出，蘇聯在戰爭爆發中扮演促成者角色，發動進攻的主動權來自金日成[^3]。中國釋放了曾在中國人民解放軍服役的朝鮮族士兵返回北朝鮮，補充北朝鮮軍隊兵力[^2]。

## 爆發

1950年6月25日凌晨，北朝鮮人民軍越過38度線向南進攻，裝備蘇製坦克的北朝鮮部隊推進迅速，6月28日攻占[[seoul|首爾]][^1]。聯合國安全理事會在6月25日通過第82號決議，要求立即停火、北朝鮮軍隊撤回38度線以北；6月27日通過第83號決議，建議會員國向韓國提供擊退武裝攻擊所需的援助[^4]。蘇聯代表當時為了抗議聯合國由中華民國代表中國席位，抵制安理會會議，沒有出席投票行使否決權[^1]。

美國總統[[harry-truman|杜魯門]]在6月27日下令美軍支援韓國，同時派遣第七艦隊進入[[taiwan-strait|台灣海峽]]，阻止中國人民解放軍攻台，並要求[[taiwan|台灣]]的國民黨軍隊停止攻擊中國大陸[^5]。7月7日安理會通過第84號決議，設立由美國指揮的聯合國軍司令部，共有16個國家派遣作戰部隊參戰[^1]。北朝鮮軍隊一路推進到半島東南角，聯合國軍退守釜山周邊的防禦圈，戰局在1950年8月到9月初陷入僵持[^1]。

## 仁川登陸

聯合國軍總司令[[douglas-macarthur|麥克阿瑟]]策劃在北朝鮮軍隊後方的仁川登陸，1950年9月15日約7萬5千名部隊在261艘艦艇支援下登陸成功，9月25日收復[[seoul|首爾]][^6]。北朝鮮南進部隊補給線被切斷，大批部隊潰散，聯合國軍隨即越過38度線北進，10月19日攻占[[pyongyang|平壤]][^1]。中國總理[[zhou-enlai|周恩來]]在9月30日公開警告，中國不會坐視鄰國遭到侵略，美國判斷中國大規模參戰的可能性不高[^6]。

## 中國參戰

1950年10月19日，中國人民志願軍跨過鴨綠江進入北朝鮮，初期夜間行軍躲避空中偵察，10月25日首次與韓國部隊交火，11月1日在雲山與美軍交戰[^6]。11月25日志願軍發動第二次戰役，在清川江一帶擊潰美軍第八軍團；東線約12萬名志願軍包圍長津湖周邊約3萬名聯合國軍部隊，聯合國軍被迫從北朝鮮全境撤退[^6]。1951年1月4日，中國、北朝鮮聯軍再度攻占[[seoul|首爾]]，聯合國軍退到37度線附近重整[^1]。

中國官方將參戰稱為抗美援朝，理由是保家衛國、援助北朝鮮；美國政府則認定中國參戰屬於侵略，雙方對戰爭性質的定性至今不同[^5]。蘇聯提供飛機、裝備給中國、北朝鮮，蘇聯飛行員在戰爭初期駕駛米格-15戰機在北朝鮮上空與聯合國軍交戰，對外宣稱是中國、北朝鮮飛行員[^2]。

## 僵持

1951年春季，聯合國軍在李奇威指揮下反攻，3月收復[[seoul|首爾]]，戰線回到38度線附近，雙方轉入陣地戰[^1]。麥克阿瑟公開主張轟炸中國東北、封鎖中國海岸、動用台灣的國民黨軍隊，與杜魯門的有限戰爭政策衝突，杜魯門在1951年4月11日解除麥克阿瑟全部職務，由李奇威接任[^7]。杜魯門在聲明中表示，麥克阿瑟無法全心支持美國政府、聯合國的政策，軍事指揮官必須服從憲法、法律規定的政策與指令[^8]。

停戰談判在1951年7月10日在開城展開，後來移往板門店，談判持續兩年，期間前線戰鬥沒有停止[^9]。最難解決的議題是戰俘遣返：聯合國軍俘虜約17萬人，其中約5萬人不願返回共產國家，中國、北朝鮮要求全部遣返，美國堅持自願遣返原則[^9]。歷史學者指出，戰俘問題讓戰爭延長超過一年，停戰線在1951年7月到1953年7月之間只移動了幾英里[^10]。

## 停戰

1953年3月5日[[joseph-stalin|史達林]]逝世，蘇聯新領導層態度轉趨緩和；美國新總統[[dwight-eisenhower|艾森豪]]在競選時承諾結束韓戰，談判僵局逐步鬆動[^9]。1953年4月雙方先交換傷病戰俘，6月達成戰俘遣返協議，不願遣返的戰俘交由中立國遣返委員會處理[^9]。韓國總統[[syngman-rhee|李承晚]]反對留下分裂局面，6月18日未經聯合國軍同意釋放約2萬7千名反共北朝鮮戰俘，談判一度中斷，美國承諾提供經濟援助、締結共同防禦條約後，李承晚同意支持停戰，但拒絕在協定上簽字[^9]。

1953年7月27日，聯合國軍代表哈里森中將、北朝鮮代表南日大將在板門店簽署停戰協定，協定劃設約4公里寬的非軍事區，分界線大致沿著停戰時的戰線，穿越38度線[^6][^14]。最終有21,809名中國、北朝鮮戰俘選擇留在韓國或前往[[taiwan|台灣]]，其中中國戰俘14,227人、北朝鮮戰俘7,582人[^9]。雙方原定在1954年日內瓦會議談判和平協議，會議沒有達成結果，和平條約至今沒有簽署，兩韓在技術上仍處於戰爭狀態[^11]。

## 傷亡

韓戰死亡人數沒有單一公認數字，各方統計口徑差距很大。大英百科全書估計全戰爭死亡至少250萬人，包含大量平民[^12]。美國國防部統計美軍戰鬥死亡、失蹤33,739人，其他原因死亡2,835人[^13]。韓國國防部統計韓軍陣亡137,899人、失蹤24,495人[^18]。中國官方確認的志願軍烈士為197,653人，包含支前人員、停戰後犧牲者；抗美援朝紀念館2010年公布的戰場陣亡數字為183,108人[^15]。北朝鮮軍隊死亡人數沒有官方公布數字，西方估計從約29萬人到40萬人不等[^12]。平民死亡估計從150萬人到300萬人，澳洲退伍軍人事務部估計韓國平民約70萬人、北朝鮮平民約90萬人死於戰爭[^16]。

## 影響

韓戰是[[cold-war|冷戰]]期間第一場大規模熱戰，美國把圍堵政策從歐洲擴展到亞洲，在韓國、日本、[[taiwan|台灣]]建立軍事同盟體系，駐韓美軍延續至今[^5]。中國參戰後，美國對中國實施貿易禁運，兩國關係凍結二十多年；中國官方敘事把抗美援朝視為立國之戰，丹東抗美援朝紀念館在2020年擴建重新開放，展出志願軍參戰完整歷史[^17]。北朝鮮把韓戰稱為祖國解放戰爭，官方敘事宣稱擊退美國侵略；美國社會常把韓戰稱為被遺忘的戰爭，歷史學者James Matray指出，韓戰長期受到美國公眾、學界忽視，1990年代蘇聯、中國檔案解密後，研究才大幅增加[^3]。`,
  sources: [
    { title: 'The Korean War', url: 'https://press-files.anu.edu.au/downloads/press/n9414/pdf/ch04.pdf', publisher: 'Australian National University Press', accessDate: '2026-12-22' },
    { title: 'The Forgotten Forever War: Korea', url: 'https://coldwarstudies.com/2024/03/14/the-forgotten-forever-war-korea/', publisher: 'Cold War Studies', date: '2024-03-14', accessDate: '2026-12-22' },
    { title: 'Revisiting Korea: Exposing Myths of the Forgotten War', url: 'https://www.archives.gov/publications/prologue/2002/summer/korean-myths-1', publisher: 'National Archives', date: '2002', accessDate: '2026-12-22' },
    { title: 'Security Council resolution 83 (1950)', url: 'https://www.refworld.org/legal/resolution/unsc/1950/en/88476', publisher: 'United Nations Security Council', date: '1950-06-27', accessDate: '2026-12-22' },
    { title: 'Truman Responds', url: 'https://www.usni.org/magazines/naval-history/2000/june/truman-responds', publisher: 'Naval History Magazine', date: '2000-06', accessDate: '2026-12-22' },
    { title: 'The Korean War (1945–1953): Interactive Map Tour', url: 'https://www.bordersoftime.com/tour/korean-war', publisher: 'Borders of Time', accessDate: '2026-12-22' },
    { title: 'The Firing of MacArthur', url: 'https://www.trumanlibrary.gov/education/presidential-inquiries/firing-macarthur', publisher: 'Harry S. Truman Library', accessDate: '2026-12-22' },
    { title: 'Statement and Order by the President on Relieving General MacArthur of His Commands', url: 'https://www.presidency.ucsb.edu/documents/statement-and-order-the-president-relieving-general-macarthur-his-commands', publisher: 'The American Presidency Project', date: '1951-04-11', accessDate: '2026-12-22' },
    { title: 'Korea: Armistice, Aid, Division', url: 'https://www.britannica.com/place/Korea/Armistice-and-aid', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-22' },
    { title: 'The Korean War of Prisoners', url: 'https://www.historytoday.com/archive/feature/koreas-war-prisoners', publisher: 'History Today', accessDate: '2026-12-22' },
    { title: '兩韓達和平協議前 技術上仍處戰時狀態', url: 'https://www.nownews.com/news/2743475', publisher: '中央社', date: '2018-04-27', accessDate: '2026-12-22' },
    { title: 'Battle casualties of the Korean War (1950–53)', url: 'https://cdn.britannica.com/99/72799-184-A9A72ADC/default.html', publisher: 'Encyclopaedia Britannica', accessDate: '2026-12-22' },
    { title: 'Korean War Fast Facts', url: 'https://www.cnn.com/world/asia/korean-war-fast-facts?cid=external-feeds_iluminar_meta', publisher: 'CNN', accessDate: '2026-12-22' },
    { title: '南北韓風雨70載 歷年關鍵事件一覽', url: 'https://www.cna.com.tw/news/firstnews/201804275006.aspx', publisher: '中央社', date: '2018-04-27', accessDate: '2026-12-22' },
    { title: '抗美援朝烈士最新確認人數為197653名', url: 'https://hkcd.com/content/2014-10/30/content_883133.html', publisher: '香港商報', date: '2014-10-30', accessDate: '2026-12-22' },
    { title: 'Aftermath of the war', url: 'https://anzacportal.dva.gov.au/wars-and-missions/korean-war/politics/aftermath', publisher: 'Australian Government Department of Veterans Affairs', accessDate: '2026-12-22' },
    { title: 'Memorial hall commemorating Korean War reopens in China', url: 'http://eng.chinamil.com.cn/2020special/2020-09/20/content_9917927.htm', publisher: 'China Military', date: '2020-09-20', accessDate: '2026-12-22' },
    { title: 'Korean War Map and Timeline: 1950–1953', url: 'https://warsonmap.com/korean-war-map/', publisher: 'Wars on Map', accessDate: '2026-12-22' },
  ],
  relatedIds: [],
};
