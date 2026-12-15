# 阿卡西百科（Akashipedia）

![阿卡西百科封面](public/IMG_0203.jpeg)

基於事實與客觀底線的自由民主百科全書。收錄多元公共議題、歷史紀錄與文獻考證，拒絕各打五十大板的假中立。

**網站：https://idlccp1984.github.io/akashipedia/**

## 特色

- 條目、分類索引、事實檔案與時間軸、關鍵數字、「你知道嗎」
- 全文搜尋，支援條目別名與直接以條目名稱開啟頁面
- 深色模式、字體與字級等顯示偏好設定
- Firebase 登入，同步個人顯示偏好
- 每個頁面的標題與分享資訊隨頁面名稱自動更新

## 編輯規範

撰寫條目前請先閱讀：

- [核心紅線和方針準則](docs/CORE_PRINCIPLES.md)：封閉事實庫、來源分級、評價實名歸屬、詞彙與導言規範、AI 腔防範
- [格式手冊](docs/STYLE_GUIDE.md)
- [如何增加條目](docs/HOW_TO_ADD_ARTICLE.md)

規範之間有衝突時，以核心紅線為準。

## 技術架構

- Vite + React + TypeScript + Tailwind CSS
- 條目資料存放在 repo 內（`src/data/articles/`），使用 hash 路由
- Firebase Authentication 與 Firestore（使用者資料與顯示偏好）
- GitHub Actions 自動建置，GitHub Pages 發布

## 本機開發

```bash
bun install
bun run dev
```

建置：

```bash
bun run build
```

## 發布

推送到 `main` 分支後，GitHub Actions 會自動建置並部署到 GitHub Pages：

https://idlccp1984.github.io/akashipedia/

## 目錄結構

```text
src/
  components/   頁面與介面元件
  data/         條目、分類、關鍵數字、歷史時間軸資料
  utils/        SEO 等工具
docs/           編輯規範與指南
public/         封面圖、favicon 等靜態檔案
```
