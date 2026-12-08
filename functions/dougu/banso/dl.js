// 伴走のダウンロードの口（2026年10月21日に works で作り、10月24日に今のHPへ移した）
// 2026年12月1日（重いタスク194）：試作版0.9の無料配布は11/30で終えた。zip へは送らず、数えずに、伴走のページの配布の段へ送る
// （/dougu/banso/ は、11/30〜12/7は _redirects で全国版HPの伴走のページへ移っていた。2026年12月8日から高島の伴走のページ（重いの299）。# はブラウザが持っていく）
// （それまでは KV「works-downloads」（変数名 DL）の banso-0.9 に1つ足してから zip へ送っていた。数はそのまま残っている＝/dougu/count）
export async function onRequest({ request }) {
  return Response.redirect(new URL("/dougu/banso/#dl", request.url).toString(), 302);
}
