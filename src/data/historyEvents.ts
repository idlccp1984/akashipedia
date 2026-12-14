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
  return [];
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

  return {
    isExactDate: false,
    events: [],
    mode: 'featured',
    headlineText: `歷史上的今天 (${m}月${d}日)`,
    badgeLabel: '目前無事件紀錄',
    note: '目前尚未收錄任何歷史事件條目。',
  };
}

export function getTodayEvents(now = new Date()): HistoryEvent[] {
  return getTodayHistoryData(now).events;
}
