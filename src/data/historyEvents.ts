import { HistoryEvent } from '../types';

export const allHistoryEvents: HistoryEvent[] = [];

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

