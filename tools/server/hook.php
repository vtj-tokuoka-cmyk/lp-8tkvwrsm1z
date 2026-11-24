<?php
/* =========================================================================
   GitHub Webhook の受付（yuri-sawamura.com/_deploy/hook.php）
   GitHub の main に変更が入ると GitHub がここへ通知（POST）してくる。
   受け取ったら ~/bin/lp-sync.sh を裏で走らせ、公開リポジトリの最新版を取りに行って反映する。

   ・このページ自身は何も受け取らない（通知の中身は使わない）。反映するのは常に GitHub の main
     （または DEPLOY_REF で指定した版）なので、誰かが勝手に呼んでも「同じ内容で反映し直す」だけ
   ・連続で呼ばれても、反映スクリプト側で同時実行を止める（flock）。ここでも10秒に1回までに制限
   ・原本はリポジトリの tools/server/hook.php。サーバーには public_html/_deploy/ に置く
     （反映スクリプトの rsync で消えないよう除外している）
   ========================================================================= */
header('Content-Type: text/plain; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit("POST only\n");
}

/* GitHub の接続確認（ping）にはそのまま応答 */
$event = $_SERVER['HTTP_X_GITHUB_EVENT'] ?? '';
if ($event === 'ping') {
    exit("pong\n");
}

$home  = '/home/vietrading';
$stamp = "$home/lp-sync/last_hook";
@mkdir("$home/lp-sync", 0700, true);
if (is_file($stamp) && time() - filemtime($stamp) < 10) {
    http_response_code(429);
    exit("too many requests\n");
}
touch($stamp);

/* 反映は裏で実行してすぐ返す（GitHub は10秒で待つのをやめるため） */
$cmd = 'PATH=/usr/local/bin:/usr/bin:/bin HOME=' . $home .
       ' nohup /bin/bash ' . $home . '/bin/lp-sync.sh >> ' . $home . '/lp-sync/hook.log 2>&1 &';
exec($cmd);
file_put_contents("$home/lp-sync/hook.log", date('Y-m-d H:i:s') . " hook $event\n", FILE_APPEND);
echo "accepted\n";
