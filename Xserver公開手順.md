# yuri-sawamura.com で公開する手順（GitHub → エックスサーバー自動転送）

GitHub の `main` に変更が入る（PCから push、または GitHub の画面で編集して Commit）と、
GitHub Actions がエックスサーバーへ SSH でつなぎ、`rsync` で差分を
`/home/vietrading/yuri-sawamura.com/public_html` に転送します。

- 変更の履歴はすべて GitHub に残ります（誰が・いつ・何を変えたか）
- どの版が公開中かは `https://yuri-sawamura.com/version.txt` で確かめられます
- 過去の版に戻すのも GitHub の画面から操作できます（下の「6. 前の版に戻す」）

---

## 現在の状況（2026-11-24）

| 項目 | 状態 |
|---|---|
| サーバーへのドメイン追加 | 済み（2026-11-24・無料SSL） |
| ドメイン yuri-sawamura.com | 取得済み（2026-11-16・エックスサーバー、期限 2027-11-16）。ネームサーバーはエックスサーバー |
| 転送用の鍵（サーバー側） | 登録済み。yuri-sawamura.com/public_html への rsync だけに制限 |
| 転送用の鍵（GitHub 側 Secret） | 登録済み（名前は `YURILP`。Workflow は `XSERVER_SSH_KEY` と `YURILP` のどちらでも読みます） |
| 自動転送の Workflow | 用意済み（`.github/workflows/deploy-xserver.yml`） |
| 検索よけ（noindex・robots.txt） | 付けたまま。一般公開の合図で外す（下の 5.） |

---

## 1. サーバーパネルでドメインを追加する（徳岡さん）

サーバーパネル → **「ドメイン設定」** → 「ドメイン設定追加」

- ドメイン名：`yuri-sawamura.com`
- 「無料独自SSLを利用する」：**オン**
- 「高速化・アクセス数拡張機能 Xアクセラレータを有効にする」：既定のままでよい
- 「確認画面へ進む」→「追加する」

追加すると `/home/vietrading/yuri-sawamura.com/public_html` ができ、DNS も自動で設定されます。
**SSL（https）が使えるまで最大1時間ほど**かかります。

> 追加したら Claude に「ドメイン追加した」と伝えてください。フォルダの確認・お試し転送・本番転送まで進めます。

## 2. GitHub に秘密鍵を登録する（徳岡さん・1回だけ）

鍵の中身は人が貼り付けます（Claude は秘密鍵を入力しません）。

1. この PC の `C:\Users\vtj-t\.ssh\xserver_deploy`（拡張子なし）をメモ帳で開き、**全部**コピー
   （`-----BEGIN OPENSSH PRIVATE KEY-----` から `-----END OPENSSH PRIVATE KEY-----` まで）
2. https://github.com/vtj-tokuoka-cmyk/lp-8tkvwrsm1z/settings/secrets/actions を開く
3. 「New repository secret」→ Name：`XSERVER_SSH_KEY`、Secret：貼り付け →「Add secret」
4. 以前の Secret（`XSERVER_HOST`・`XSERVER_USER`・`XSERVER_PATH`）があれば、もう使っていないので消してかまいません

`xserver_deploy.pub`（.pub が付いている方）は公開鍵です。間違えないでください。

## 3. お試し転送 → 本番転送

1. GitHub → **Actions** → 「Deploy to Xserver (yuri-sawamura.com)」→ **Run workflow**
2. `dry_run`（お試し）にチェックが入ったまま実行 → ログに送られるファイルの一覧が出る
3. 問題なければ、`dry_run` のチェックを外して実行（本番転送）
4. `https://yuri-sawamura.com/` と `https://yuri-sawamura.com/version.txt` を開いて確認

以後は、main に変更が入るたびに自動で本番転送されます。

## 4. GitHub の画面で文章を直す（日常の更新）

1. https://github.com/vtj-tokuoka-cmyk/lp-8tkvwrsm1z を開き、`data.js` をクリック
2. 右上の鉛筆マーク（Edit this file）で直す
3. 「Commit changes…」→ 何を直したか一言書いて「Commit changes」
4. 1〜2分で yuri-sawamura.com に反映（Actions タブで進み具合が見られます。緑のチェックで完了）

写真は `img` フォルダを開き「Add file」→「Upload files」で追加できます。

## 5. 一般公開にする（社長の赤入れ反映後）

検索に出るようにするには、次の2つを変えて main に入れます。

- 全HTMLの `<meta name="robots" content="noindex, nofollow, noarchive">` を消す
- `robots.txt` を `User-agent: *` と `Allow: /` に変える

あわせて、GitHub Pages（`vtj-tokuoka-cmyk.github.io/lp-8tkvwrsm1z`）を止めるか yuri-sawamura.com へ転送するかを決めます。
同じ内容が2か所にあると、検索エンジンにどちらが本物か伝わりにくくなります。

## 6. 前の版に戻す

**方法A（いちばん確実）**：Actions → Run workflow で
- `ref`：戻したい時点のコミットID（Code タブ →「◯ commits」で一覧。左の英数字7桁で可）
- `dry_run`：外す
- `delete`：**入れる**（その版に無いファイルをサーバーから消す）

→ サーバーがその時点の内容になります。ただし main は新しいままなので、
次に main へ変更が入ると最新の内容で上書きされます。ずっと戻したままにするなら方法Bも行います。

**方法B**：GitHub でその変更を取り消すコミットを作る（PCなら `git revert コミットID` → push）。
履歴は消えずに「取り消した」記録が残ります。

## 覚えておくこと

- **転送用の鍵はサーバー側で制限しています。** `~/.ssh/authorized_keys` の `github-actions-deploy-lp` の行は
  `command="/home/vietrading/bin/rrsync /home/vietrading/yuri-sawamura.com/public_html"` 付きで、
  この鍵では yuri-sawamura.com のフォルダへのファイル転送しかできません（会社HP `vietnamtrading.co.jp` には書き込めません）。
  無効にしたいときはこの1行を消すだけです。登録前の状態は `~/.ssh/authorized_keys.bak-20261124` に残しています。
- サーバーパネルの「SSH設定」で公開鍵を登録・削除すると、`authorized_keys` が書き直されてこの1行が消えることがあります。
  自動転送が「Permission denied」で失敗したら、この行が残っているか確認してください。
- `~/bin/rrsync` はサーバーに入っている rsync 付属のスクリプト（`/usr/share/doc/rsync/support/rrsync`）のコピーです。
- 転送しないファイルは `.deployignore` に書きます（README・手順書・社長確認事項・tools など）。
- サーバーの鍵（なりすまし防止）は Workflow の `XS_HOSTKEY` に固定しています。サーバー移転などで変わったら更新します。

## うまくいかないとき

| 症状 | 見るところ |
|---|---|
| 「XSERVER_SSH_KEY 未設定のため転送しません」 | 2. の Secret 登録 |
| `Permission denied (publickey)` | authorized_keys に `github-actions-deploy-lp` の行があるか／Secret に秘密鍵（.pub でない方）を全部貼ったか |
| `Restricted directory does not exist!` | 1. のドメイン追加がまだ |
| `Host key verification failed` | サーバーの鍵が変わった → Workflow の `XS_HOSTKEY` を更新 |
| ページが古いまま | `version.txt` のコミットIDを確認。ブラウザのキャッシュなら Ctrl+F5 |
