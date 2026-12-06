// 売り場（Brain）への短いリンク（2026年12月6日・重いの290の㋐）
// /brain/banso?from=radio … 伴走の売る版1.0の商品ページへ。品が増えたら、下の TO に1行足す
//   （公式LINEのスキルは、Brainに出て住所が決まった日に1行足す：line: "https://brain-market.com/…" のように）
// 全国版HPの functions/brain/[name].js（11/29）と同じ数え方。これから貼る短いリンクを高島の住所にして、
//   全国版を残してもなくしても切れないようにする（相談の記録 12/6夜（4）の続き1の②・こーせん「全部★で」）
// 数え方は /line と同じ（go/lib.js）：残すのは数だけ。数えられなくても行き先へは必ず送る
// 鍵の名前は go:日付:brain-banso:印。数は /go/count に出る（数字の画面がそこから読む）
import { go } from "../go/lib.js";

const TO = {
  banso: "https://brain-market.com/u/hoo263930/a/bzEjN4cjMgoTZsNWa0JXY",
};

export function onRequest(ctx) {
  const { name } = ctx.params;
  // 知らない名前は数えずに、制作のページの「自分でやりたい方へ」の段へ（お店のページは全国版にしかないため）
  if (!Object.hasOwn(TO, name)) return Response.redirect(new URL("/tsukuru/#jibunde", ctx.request.url).toString(), 302);
  return go(ctx, `brain-${name}`, () => TO[name]);
}
