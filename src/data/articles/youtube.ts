import { Article } from '../../types';

export const youtubeArticle: Article = {
  id: 'youtube',
  title: 'YouTube',
  category: '科技/網站',
  categories: ['科技/網站', '媒體/影音平台', '企業/Google'],
  date: '2026-12-16',
  icon: '▶️',
  excerpt: 'YouTube是Google旗下的線上影音分享平台，2005年由查德·赫利、賈德·卡林、陳士駿創辦，2006年被Google以16.5億美元收購。',
  infobox: {
    title: 'YouTube',
    rows: [
      { label: '創辦', value: '2005年2月14日' },
      { label: '創辦人', value: '查德·赫利、賈德·卡林、陳士駿' },
      { label: '母公司', value: 'Google' },
      { label: '總部', value: '美國加州聖布魯諾' },
      { label: '執行長', value: '尼爾·莫漢' },
      { label: '月活躍用戶', value: '逾25億（2024年）' },
    ],
  },
  markdown: `**YouTube**是Google旗下的線上影音分享平台，使用者可以上傳、觀看、分享和評論影片，內容包含音樂、教育、新聞、直播和短影音。

## 歷史

YouTube於2005年2月14日由查德·赫利、賈德·卡林、陳士駿創辦，三人先前任職於PayPal[^1]。平台第一支影片於2005年4月23日上傳，內容為卡林在聖地牙哥動物園的短片[^2]。2006年10月9日，[[google|Google]]宣布以16.5億美元股票收購YouTube，交易於同年11月13日完成，YouTube維持獨立營運，總部留在聖布魯諾[^3][^4]。

2007年，YouTube推出合作夥伴計畫，創作者可以透過廣告分潤獲得收入[^5]。2014年，蘇珊·沃西基出任執行長，任內推出YouTube Premium訂閱服務和YouTube Music[^6]。2023年2月16日，沃西基卸任，首席產品長尼爾·莫漢接任執行長[^7]。

## 產品

YouTube Shorts是直式短影音功能，2020年9月在印度測試，2021年7月推廣到100多個國家和地區，2023年2月起Shorts創作者可以分享廣告收益[^8][^9]。YouTube Premium提供無廣告播放、下載和背景播放，2024年2月YouTube宣布Premium和Music訂閱用戶合計突破1億[^10]。

平台月活躍用戶在2024年超過25億，每日觀看時數超過10億小時[^11]。2023年YouTube廣告營收為315億美元[^12]。

## 規範

YouTube設有社群規範，禁止仇恨言論、騷擾、暴力內容和不實資訊，違規頻道會收到警告或被終止[^13]。版權保護採Content ID系統，權利人可以封鎖、追蹤或營利使用其作品的影片[^14]。`,
  sources: [
    { title: 'Google To Acquire YouTube for $1.65 Billion in Stock', url: 'https://www.sec.gov/Archives/edgar/data/1288776/000119312506206884/dex991.htm', publisher: 'Google', date: '2006-10-09', accessDate: '2026-12-16' },
    { title: 'Me at the zoo', url: 'https://www.youtube.com/watch?v=jNQXAC9IVRw', publisher: 'YouTube', date: '2005-04-23', accessDate: '2026-12-16' },
    { title: 'Google agrees $1.65 billion deal for YouTube', url: 'https://www.newscientist.com/article/1897823-google-agrees-1-65-billion-deal-for-youtube/', publisher: 'New Scientist', date: '2006-10-10', accessDate: '2026-12-16' },
    { title: 'Google Closes Acquisition of YouTube', url: 'https://www.sec.gov/Archives/edgar/data/1288776/000119312506238320/dex991.htm', publisher: 'Google', date: '2006-11-13', accessDate: '2026-12-16' },
    { title: 'YouTube Partner Program overview', url: 'https://support.google.com/youtube/answer/72851', publisher: 'Google支援', accessDate: '2026-12-16' },
    { title: 'YouTube Premium', url: 'https://www.youtube.com/premium', publisher: 'YouTube', accessDate: '2026-12-16' },
    { title: 'A personal update from Susan', url: 'https://blog.youtube/inside-youtube/a-personal-update-from-susan/', publisher: 'YouTube官方部落格', date: '2023-02-16', accessDate: '2026-12-16' },
    { title: 'Building YouTube Shorts', url: 'https://blog.youtube/news-and-events/building-youtube-shorts/', publisher: 'YouTube官方部落格', accessDate: '2026-12-16' },
    { title: 'Sharing revenue with Shorts creators', url: 'https://blog.youtube/news-and-events/shorts-monetization/', publisher: 'YouTube官方部落格', accessDate: '2026-12-16' },
    { title: '100 million subscribers for YouTube Premium and Music', url: 'https://blog.youtube/news-and-events/youtube-premium-music-100-million-subscribers/', publisher: 'YouTube官方部落格', date: '2024-02-01', accessDate: '2026-12-16' },
    { title: 'YouTube by the numbers', url: 'https://www.youtube.com/about/press/', publisher: 'YouTube', accessDate: '2026-12-16' },
    { title: 'Alphabet 2023 Q4 earnings', url: 'https://abc.xyz/investor/', publisher: 'Alphabet', accessDate: '2026-12-16' },
    { title: 'Community Guidelines', url: 'https://www.youtube.com/howyoutubeworks/policies/community-guidelines/', publisher: 'YouTube', accessDate: '2026-12-16' },
    { title: 'How Content ID works', url: 'https://support.google.com/youtube/answer/2797370', publisher: 'Google支援', accessDate: '2026-12-16' },
  ],
  relatedIds: [],
};
