// 短いリンク /line → 高島の公式LINE（遊べるお寺プロジェクト）の友だち追加
//   2026年12月8日（重いの299・棚のK182）：行き先を全国版の公式LINE（https://lin.ee/Z4hBJBe）から高島の公式LINEに替えた。
//   サイトを高島の1つにして、全国版LINEは閉じていくため（フッターの公式LINEと同じ先）。数え方（go()・印）はそのまま
//   （もと＝2026年10月30日に作った、全国版の公式LINEへの短いリンク）
// 投稿に貼るときは印をつける：/line?from=threads など（印の一覧は go/lib.js）
import { go } from "./go/lib.js";

export const onRequest = (ctx) => go(ctx, "line", () => "https://lin.ee/FKUeKVH");
