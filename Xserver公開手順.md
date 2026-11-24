# yuri-sawamura.com の公開と更新（GitHub → エックスサーバー）

GitHub の `main` に変更が入る（PCから push、または GitHub の画面で編集して Commit）と、
**エックスサーバーが5分おきに GitHub を見に行き**、新しい版があれば
`/home/vietrading/yuri-sawamura.com/public_html` に反映します。

- 変更の履歴はすべて GitHub に残ります（誰が・いつ・何を変えたか）
- どの版が公開中かは `https://yuri-sawamura.com/version.txt` で確かめられます
- 前の版に戻すのも GitHub の画面だけでできます（下の「3. 前の版に戻す」）

> 以前は GitHub Actions から SSH で送り込む方式でしたが、エックスサーバーの SSH は
> 国外アクセス制限がオンのため、アメリカにある GitHub のサーバーからは接続を切られました（2026-11-24）。
> 制限を外さずに済むよう、サーバー側から取りに行く方式に変えています。

---

## 現在の状況（2026-11-24）

| 項目 | 状態 |
|---|---|
| ドメイン yuri-sawamura.com | 取得済み（2026-11-16・エックスサーバー、期限 2027-11-16） |
| サーバーへのドメイン追加 | 済み（2026-11-24・無料SSL） |
| 反映スクリプト | サーバーの `~/bin/lp-sync.sh` に設置済み（原本はリポジトリの `tools/server/lp-sync.sh`） |
| 5分おきの自動実行（cron） | **サーバーパネルでの登録が必要**（下の 1.） |
| 検索よけ（noindex・robots.txt） | 付けたまま。一般公開の合図で外す（下の 4.） |

---

## 1. サーバーパネルで Cron を登録する（1回だけ）

サーバーパネル → **「Cron設定」** →「Cron設定追加」

| 項目 | 入れる値 |
|---|---|
| 分 | `*/5` |
| 時間 | `*` |
| 日 | `*` |
| 月 | `*` |
| 曜日 | `*` |
| コマンド | `/bin/bash /home/vietrading/bin/lp-sync.sh >/dev/null 2>&1` |

「確認画面へ進む」→「追加する」。すでにある会社HPのキャッシュ掃除の Cron はそのまま残してください。

## 2. GitHub の画面で文章を直す（日常の更新）

1. https://github.com/vtj-tokuoka-cmyk/lp-8tkvwrsm1z を開き、`data.js` をクリック
2. 右上の鉛筆マーク（Edit this file）で直す
3. 「Commit changes…」→ 何を直したか一言書いて「Commit changes」
4. **5分以内**に yuri-sawamura.com に反映。`/version.txt` のコミットIDが変われば反映済み

写真は `img` フォルダを開き「Add file」→「Upload files」で追加できます。

## 3. 前の版に戻す

1. GitHub の Code タブ →「◯ commits」で、戻したい時点のコミットID（左の英数字7桁）を控える
2. リポジトリ直下の `DEPLOY_REF` を開いて鉛筆マーク → 空行にそのコミットIDを1行書いて Commit
3. 5分以内にその版に切り替わります（`/version.txt` に `pinned:` と出ます）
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
- リポジトリに無いファイルはサーバーから消えます。ただしサーバー固有の `.htaccess`（https への転送）と `.user.ini` は残します
- スクリプトを直したら、`tools/server/lp-sync.sh` を直してから `ssh xserver 'cat > ~/bin/lp-sync.sh' < tools/server/lp-sync.sh` でサーバーに上げます

## うまくいかないとき

| 症状 | 見るところ |
|---|---|
| 直したのに変わらない | `/version.txt` のコミットID。古ければ Cron 登録（1.）と `DEPLOY_REF` が空か。ブラウザのキャッシュなら Ctrl+F5 |
| Cron が動いているか分からない | SSH で `tail ~/lp-sync/sync.log`（反映したときだけ記録されます） |
| すぐ反映したい | SSH で `bash ~/bin/lp-sync.sh` |
