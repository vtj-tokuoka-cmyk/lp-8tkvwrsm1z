# yuri-sawamura.com の公開と更新（GitHub → エックスサーバー）

GitHub の `main` に変更が入る（PCから push、または GitHub の画面で編集して Commit）と、
**GitHub がサーバーに通知（Webhook）し、サーバーが GitHub の最新版を取りに行って**
`/home/vietrading/yuri-sawamura.com/public_html` に反映します。Commit から1分ほどで本番に出ます。

```
GitHubで編集・Commit → GitHubが https://yuri-sawamura.com/_deploy/hook.php に通知
  → サーバーの ~/bin/lp-sync.sh が GitHub(main) を取得 → public_html に反映 → version.txt 更新
```

- 変更の履歴はすべて GitHub に残ります（誰が・いつ・何を変えたか）
- どの版が公開中かは `https://yuri-sawamura.com/version.txt` で確かめられます
- 前の版に戻すのも GitHub の画面だけでできます（下の「3. 前の版に戻す」）

> 以前は GitHub Actions から SSH で送り込む方式でしたが、エックスサーバーの SSH は
> 国外アクセス制限がオンのため、アメリカにある GitHub のサーバーからは接続を切られました（2026-11-24）。
> 制限を外さずに済むよう、GitHub からは「通知」だけを受け、サーバー側から取りに行く方式に変えています
> （通知は https なので SSH の制限とは関係なし。5分おきの定期確認は使わない）。

---

## 現在の状況（2026-11-24）

| 項目 | 状態 |
|---|---|
| ドメイン yuri-sawamura.com | 取得済み（2026-11-16・エックスサーバー、期限 2027-11-16） |
| サーバーへのドメイン追加 | 済み（2026-11-24・無料SSL） |
| 反映スクリプト | サーバーの `~/bin/lp-sync.sh` に設置済み（原本はリポジトリの `tools/server/lp-sync.sh`） |
| 通知の受付 | `https://yuri-sawamura.com/_deploy/hook.php`（原本 `tools/server/hook.php`） |
| GitHub の Webhook | **登録が必要**（下の 1.） |
| 定期実行（cron） | 使わない |
| 検索よけ（noindex・robots.txt） | 付けたまま。一般公開の合図で外す（下の 4.） |

---

## 1. GitHub に Webhook を登録する（1回だけ）

GitHub → リポジトリの **Settings → Webhooks → Add webhook**

| 項目 | 入れる値 |
|---|---|
| Payload URL | `https://yuri-sawamura.com/_deploy/hook.php` |
| Content type | `application/json` |
| Secret | 空のまま |
| SSL verification | Enable |
| Which events | Just the push event |
| Active | チェック |

「Add webhook」を押すと GitHub が接続確認（ping）を送り、緑のチェックが付けば完了です。

> 受付ページは通知の中身を使わず「GitHub の最新版を取りに行く」だけなので、Secret は不要です。
> 誰かが勝手に呼んでも、GitHub と同じ内容で反映し直されるだけです（10秒に1回までに制限）。

**手動で反映したいとき**：`ssh xserver 'bash ~/bin/lp-sync.sh'`（新しい版があるときだけ反映）

## 2. GitHub の画面で文章を直す（日常の更新）

1. https://github.com/vtj-tokuoka-cmyk/lp-8tkvwrsm1z を開き、`data.js` をクリック
2. 右上の鉛筆マーク（Edit this file）で直す
3. 「Commit changes…」→ 何を直したか一言書いて「Commit changes」
4. 1分ほどで yuri-sawamura.com に反映。`/version.txt` のコミットIDが変われば反映済み

写真は `img` フォルダを開き「Add file」→「Upload files」で追加できます。

## 3. 前の版に戻す

1. GitHub の Code タブ →「◯ commits」で、戻したい時点のコミットID（左の英数字7桁）を控える
2. リポジトリ直下の `DEPLOY_REF` を開いて鉛筆マーク → 空行にそのコミットIDを1行書いて Commit
3. 1分ほどでその版に切り替わります（`/version.txt` に `pinned:` と出ます）
4. 最新に戻すときは、`DEPLOY_REF` に書いた行を消して Commit

`DEPLOY_REF` に版が書いてある間は、ほかのファイルを直しても公開ページは変わりません。

## 4. 一般公開にする（社長の赤入れ反映後）

検索に出るようにするには、次の2つを変えて main に入れます。

- 全HTMLの `<meta name="robots" content="noindex, nofollow, noarchive">` を消す
- `robots.txt` を `User-agent: *` と `Allow: /` に変える

あわせて、GitHub Pages（`vtj-tokuoka-cmyk.github.io/lp-8tkvwrsm1z`）を止めるか yuri-sawamura.com へ転送するかを決めます。

## サーバー側の仕組み（SSHで入ったとき）

| 場所 | 中身 |
|---|---|
| `~/bin/lp-sync.sh` | 反映スクリプト。手動なら `bash ~/bin/lp-sync.sh`、同じ版でもやり直すなら `--force`、変わる内容だけ見るなら `--dry-run` |
| `~/lp-sync/repo/` | GitHub から取ってきた作業用のコピー（消しても次回取り直します） |
| `~/lp-sync/sync.log` | 反映した記録（反映したときだけ1行） |
| `~/lp-sync/deployed_commit` | いま公開中のコミットID |

- 反映しないファイルは `.deployignore` に書きます（README・手順書・社長確認事項・tools・DEPLOY_REF など）
- エックスサーバーは js・css・画像を7日間キャッシュします。古い data.js が返らないよう、反映のたびに HTML の `?v=…` を反映した版のコミットIDに付け替えています（手元の `?v=` の数字を揃える作業は不要になりました）
- リポジトリに無いファイルはサーバーから消えます。ただしサーバー固有の `.htaccess`（https への転送）・`.user.ini`・受付の `_deploy/` は残します
- スクリプトを直したら、`tools/server/lp-sync.sh` を直してから `ssh xserver 'cat > ~/bin/lp-sync.sh' < tools/server/lp-sync.sh` でサーバーに上げます。受付を直したときは `ssh xserver 'cat > ~/yuri-sawamura.com/public_html/_deploy/hook.php' < tools/server/hook.php`

## うまくいかないとき

| 症状 | 見るところ |
|---|---|
| 直したのに変わらない | `/version.txt` のコミットIDと `DEPLOY_REF` が空かを確認。GitHub の Settings → Webhooks → Recent Deliveries で通知が届いているか（緑のチェック）。届いていなければ手動で反映。ブラウザのキャッシュなら Ctrl+F5 |
| いつ反映したか知りたい | SSH で `tail ~/lp-sync/sync.log`（反映したとき）・`tail ~/lp-sync/hook.log`（通知が来たとき） |
