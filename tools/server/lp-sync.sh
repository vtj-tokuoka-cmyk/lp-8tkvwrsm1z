#!/bin/bash
# =========================================================================
# yuri-sawamura.com 反映スクリプト（GitHub の Webhook → _deploy/hook.php から呼ばれる。手動でも可）
#
# GitHub（公開リポジトリ）の main を見に行き、新しい版があれば public_html に反映する。
# サーバーから取りに行く方式なので、GitHub に鍵を置く必要がなく、
# エックスサーバーの SSH 国外アクセス制限もそのままでよい。
#
#   置き場所 : /home/vietrading/bin/lp-sync.sh （このファイルはリポジトリの tools/server/ が原本）
#   起動     : GitHub の main に変更が入ると Webhook が https://yuri-sawamura.com/_deploy/hook.php を呼び、これを実行
#              （原本 tools/server/hook.php。cron の定期実行は使わない）
#   手動     : bash ~/bin/lp-sync.sh          （新しい版があるときだけ反映）
#              bash ~/bin/lp-sync.sh --force  （同じ版でも反映し直す）
#              bash ~/bin/lp-sync.sh --dry-run（何が変わるかだけ表示）
#   記録     : ~/lp-sync/sync.log            （反映したときだけ1行ずつ）
#
# 前の版に戻す：リポジトリ直下の DEPLOY_REF に戻したいコミットID を書いて main に入れる。
#               空（または無い）なら main の最新を公開する。
# =========================================================================
set -eu

REPO_URL="https://github.com/vtj-tokuoka-cmyk/lp-8tkvwrsm1z.git"
BASE="$HOME/lp-sync"
SRC="$BASE/repo"
DEST="$HOME/yuri-sawamura.com/public_html"
LOG="$BASE/sync.log"
STATE="$BASE/deployed_commit"

DRY=""; FORCE=""
for a in "$@"; do
  case "$a" in
    --dry-run) DRY="--dry-run" ;;
    --force)   FORCE=1 ;;
  esac
done

mkdir -p "$BASE"
exec 9>"$BASE/lock"
flock -n 9 || exit 0   # 前回の実行がまだ終わっていなければ何もしない

[ -d "$DEST" ] || { echo "公開先がありません: $DEST" >&2; exit 1; }

if [ ! -d "$SRC/.git" ]; then
  git clone -q "$REPO_URL" "$SRC"
fi
cd "$SRC"
git fetch -q origin main
git checkout -q --detach origin/main

# 公開する版：DEPLOY_REF に書かれていればその版、空なら main の最新
WANT=$(sed -n '/^[[:space:]]*[0-9a-fA-F]\{7,40\}/{s/[[:space:]]//g;p;q}' DEPLOY_REF 2>/dev/null || true)
if [ -n "$WANT" ]; then
  git checkout -q --detach "$WANT"
fi
NOW=$(git rev-parse HEAD)

if [ -z "$FORCE" ] && [ -z "$DRY" ] && [ -f "$STATE" ] && [ "$(cat "$STATE")" = "$NOW" ]; then
  exit 0   # 変更なし
fi

# どの版が公開中かを https://yuri-sawamura.com/version.txt で確かめられるようにする
{
  echo "commit: $NOW"
  echo "date:   $(TZ=Asia/Tokyo date '+%Y-%m-%d %H:%M:%S JST')"
  echo "title:  $(git log -1 --format=%s)"
  [ -n "$WANT" ] && echo "pinned: DEPLOY_REF=$WANT"
} > "$BASE/version.txt"

# 反映。リポジトリに無いファイルは消すが、サーバー固有の設定（.htaccess・.user.ini）と受付（_deploy/）は残す
rsync -rlt --delete $DRY ${DRY:+-i} \
  --exclude-from="$SRC/.deployignore" \
  --exclude='.git/' --exclude='DEPLOY_REF' \
  --exclude='/.htaccess' --exclude='/.user.ini' --exclude='/version.txt' --exclude='/_deploy/' \
  --chmod=D755,F644 \
  "$SRC/" "$DEST/"

if [ -n "$DRY" ]; then
  echo "（お試し：実際には変更していません）公開予定の版 $NOW"
  exit 0
fi

# サーバーのキャッシュ（js・css は7日間）で古い data.js などが返らないよう、
# HTML が読み込む ?v=… を反映した版のコミットIDに付け替える（反映のたびにURLが変わる）
sed -i -E "s/\?v=[0-9A-Za-z]+/?v=${NOW:0:7}/g" "$DEST"/*.html

cp "$BASE/version.txt" "$DEST/version.txt"
chmod 644 "$DEST/version.txt"
echo "$NOW" > "$STATE"
echo "$(TZ=Asia/Tokyo date '+%Y-%m-%d %H:%M:%S') 反映 ${NOW:0:7} $(git log -1 --format=%s | cut -c1-60)" >> "$LOG"
tail -n 300 "$LOG" > "$LOG.tmp" && mv "$LOG.tmp" "$LOG"
