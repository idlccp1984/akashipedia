import { HistoryEvent } from '../types';

export const allHistoryEvents: HistoryEvent[] = [
  {
    date: '1947-02-27',
    monthDay: '02-27',
    year: 1947,
    month: 2,
    day: 27,
    title: '臺北天馬茶房發生查緝私菸衝突與誤殺市民事件，成為二二八事件導火線',
    articleId: 'february-28-incident',
    articleTitle: '二二八事件',
    category: '歷史與檔案/轉型正義',
  },
  {
    date: '1947-02-28',
    monthDay: '02-28',
    year: 1947,
    month: 2,
    day: 28,
    title: '臺北市民罷市請願遭長官公署衛兵開槍掃射，全臺抗爭迅速擴大',
    articleId: 'february-28-incident',
    articleTitle: '二二八事件',
    category: '歷史與檔案/轉型正義',
  },
  {
    date: '1990-03-16',
    monthDay: '03-16',
    year: 1990,
    month: 3,
    day: 16,
    title: '全臺大學生於臺北中正紀念堂廣場發起靜坐抗議，揭開野百合學運序幕',
    articleId: 'wild-lily-movement',
    articleTitle: '野百合學運',
    category: '歷史與檔案/臺灣民主化運動',
  },
  {
    date: '1990-03-21',
    monthDay: '03-21',
    year: 1990,
    month: 3,
    day: 21,
    title: '總統李登輝接見野百合學運學生代表，承諾召開國是會議推動憲政改革',
    articleId: 'wild-lily-movement',
    articleTitle: '野百合學運',
    category: '歷史與檔案/臺灣民主化運動',
  },
  {
    date: '1995-02-28',
    monthDay: '02-28',
    year: 1995,
    month: 2,
    day: 28,
    title: '總統李登輝於二二八和平紀念碑落成典禮代表政府向受難者家屬公開致歉',
    articleId: 'february-28-incident',
    articleTitle: '二二八事件',
    category: '歷史與檔案/轉型正義',
  },
  {
    date: '2016-10-01',
    monthDay: '10-01',
    year: 2016,
    month: 10,
    day: 1,
    title: '自由軟體程式設計師唐鳳出任行政院政務委員，推動開放政府與數位治理',
    articleId: 'audrey-tang',
    articleTitle: '唐鳳',
    category: '社會與公民/數位民主與公民科技',
  },
  {
    date: '2022-08-27',
    monthDay: '08-27',
    year: 2022,
    month: 8,
    day: 27,
    title: '中華民國數位發展部（moda）正式掛牌成立，唐鳳就任首任部長',
    articleId: 'audrey-tang',
    articleTitle: '唐鳳',
    category: '社會與公民/數位民主與公民科技',
  },
  {
    date: '2024-02-01',
    monthDay: '02-01',
    year: 2024,
    month: 2,
    day: 1,
    title: '沈伯洋宣誓就任第 11 屆全國不分區立法委員，進入外交及國防委員會問政',
    articleId: 'shen-pao-yang',
    articleTitle: '沈伯洋',
    category: '人物/政治人物',
  },
  {
    date: '2024-06-19',
    monthDay: '06-19',
    year: 2024,
    month: 6,
    day: 19,
    title: '總統府正式宣布設立「全社會防衛韌性委員會」，整合民防、物資與能源韌性',
    articleId: 'whole-of-society-defense',
    articleTitle: '全社會防衛韌性',
    category: '公共政策/國防與民防',
  },
  {
    date: '2024-09-26',
    monthDay: '09-26',
    year: 2024,
    month: 9,
    day: 26,
    title: '總統府全社會防衛韌性委員會召開首次委員會議，確立五大核心工作主軸',
    articleId: 'whole-of-society-defense',
    articleTitle: '全社會防衛韌性',
    category: '公共政策/國防與民防',
  },
  {
    date: '2024-10-14',
    monthDay: '10-14',
    year: 2024,
    month: 10,
    day: 14,
    title: '中共國台辦宣布將沈伯洋、曹興誠及黑熊學院列入所謂懲戒清單，引發跨境鎮壓爭議',
    articleId: 'shen-pao-yang',
    articleTitle: '沈伯洋',
    category: '人物/政治人物',
  },
];

export function formatEventDate(dateStr: string): string {
  const parts = dateStr.split('-');
  if (parts.length < 3) return dateStr;
  return `${parts[0]}年${parseInt(parts[1], 10)}月${parseInt(parts[2], 10)}日`;
}

export interface MonthEventsGroup {
  month: number;
  eventsCount: number;
  days: {
    day: number;
    monthDay: string;
    events: HistoryEvent[];
  }[];
}

export function getAllEventsGroupedByMonth(): MonthEventsGroup[] {
  const monthMap = new Map<number, Map<number, HistoryEvent[]>>();
  for (const event of allHistoryEvents) {
    if (!monthMap.has(event.month)) {
      monthMap.set(event.month, new Map());
    }
    const dayMap = monthMap.get(event.month)!;
    if (!dayMap.has(event.day)) {
      dayMap.set(event.day, []);
    }
    dayMap.get(event.day)!.push(event);
  }

  const result: MonthEventsGroup[] = [];
  for (let m = 1; m <= 12; m++) {
    const dayMap = monthMap.get(m);
    if (!dayMap || dayMap.size === 0) continue;
    const days = Array.from(dayMap.entries())
      .sort(([a], [b]) => a - b)
      .map(([day, events]) => ({
        day,
        monthDay: `${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
        events,
      }));
    const eventsCount = days.reduce((acc, d) => acc + d.events.length, 0);
    result.push({ month: m, eventsCount, days });
  }
  return result;
}

export interface TodayHistoryViewData {
  isExactDate: boolean;
  events: HistoryEvent[];
  mode: 'exact' | 'month-highlight' | 'featured';
  headlineText: string;
  badgeLabel: string;
  note?: string;
}

export function getTodayHistoryData(now = new Date()): TodayHistoryViewData {
  const m = now.getMonth() + 1;
  const d = now.getDate();
  const todayKey = `${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const exactEvents = allHistoryEvents.filter((e) => e.monthDay === todayKey);
  if (exactEvents.length > 0) {
    return {
      isExactDate: true,
      events: exactEvents,
      mode: 'exact',
      headlineText: `歷史上的今天 (${m}月${d}日)`,
      badgeLabel: `今日共 ${exactEvents.length} 則紀錄`,
    };
  }

  const monthEvents = allHistoryEvents.filter((e) => e.month === m);
  if (monthEvents.length > 0) {
    return {
      isExactDate: false,
      events: monthEvents,
      mode: 'month-highlight',
      headlineText: `歷史上的今天 (${m}月${d}日)`,
      badgeLabel: `${m}月重點回顧`,
      note: `${m}月${d}日暫無當日紀錄，顯示本月重點歷史檔案。`,
    };
  }

  return {
    isExactDate: false,
    events: allHistoryEvents.slice(0, 3),
    mode: 'featured',
    headlineText: `歷史上的今天 (${m}月${d}日)`,
    badgeLabel: allHistoryEvents.length > 0 ? '精選檔案回顧' : '目前無事件紀錄',
    note:
      allHistoryEvents.length > 0
        ? `${m}月${d}日暫無當日紀錄，顯示典藏時間軸精選檔案。`
        : '目前尚未收錄任何歷史事件條目。',
  };
}

export function getTodayEvents(now = new Date()): HistoryEvent[] {
  return getTodayHistoryData(now).events;
}
