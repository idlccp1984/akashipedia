import { Article } from '../../types';

export const taiwanMdArticle: Article = {
  id: 'taiwan-md',
  title: 'Taiwan.md',
  category: '科技/網站',
  date: '2026-12-16',
  icon: '🌐',
  excerpt: 'Taiwan.md是2026年3月17日由新媒體藝術家吳哲宇發起的開源台灣知識庫，以繁體中文Markdown文章為核心文本。',
  infobox: {
    title: 'Taiwan.md',
    rows: [
      { label: '創辦人', value: '吳哲宇' },
      { label: '推出日期', value: '2026年3月17日' },
      { label: '網站', value: 'taiwan.md' },
      { label: '條目數', value: '1,309篇（2026年12月）' },
      { label: '語言', value: '13種' },
      { label: '內容授權', value: 'CC BY-SA 4.0' },
    ],
  },
  markdown: `**Taiwan.md**是介紹台灣的開源知識庫網站，2026年3月17日由新媒體藝術家吳哲宇發起。網站以繁體中文Markdown文章為核心文本，翻譯為13種語言，2026年12月收錄1,309篇條目。

## 背景

吳哲宇為新媒體藝術工作室MonoLab創辦人[^1]。名稱中的「.md」取自Markdown文件副檔名，摩爾多瓦的國家代碼頂級網域同為「.md」[^1]。

## 架構

每篇文章是GitHub上的Markdown檔案，經過研究、撰寫、查證三個階段，修改紀錄保留在版本歷史[^1]。條目分為14個分類，包含藝術、文化、經濟、飲食、地理、歷史、生活、音樂、自然、人物、政治、社會、科技[^2]。部分條目由人工智慧輔助起草，1,309篇中有196篇標記為人工審核完成[^1]。

## 授權

內容採創用CC姓名標示-相同方式分享4.0授權，程式碼採MIT授權[^2]。原始碼公開於GitHub的frank890417/taiwan-md儲存庫[^3]。`,
  sources: [
    { title: 'About Taiwan.md', url: 'https://taiwan.md/en/about/', publisher: 'Taiwan.md', accessDate: '2026-12-16' },
    { title: 'Taiwan.md llms.txt', url: 'https://taiwan.md/llms.txt', publisher: 'Taiwan.md', accessDate: '2026-12-16' },
    { title: 'frank890417/taiwan-md', url: 'https://github.com/frank890417/taiwan-md', publisher: 'GitHub', accessDate: '2026-12-16' },
  ],
  relatedIds: ['taiwan', 'taihu', 'taide'],
};
