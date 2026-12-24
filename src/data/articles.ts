// 輕量條目索引（不含全文）。條目全文請用 loadArticle(id) 延遲載入，
// 不要直接匯入 articles/index，那會把全部條目打包進首頁。
export { articleMeta as articles } from './articleMeta.generated';
