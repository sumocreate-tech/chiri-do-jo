/* =========================================================================
 *  共テ地理 過去問道場 ― 問題の目録 ＆ 更新手順書
 *  （このファイルの先頭のコメントが「手順書」。いちばん下の数行が実際の設定）
 * =========================================================================
 *
 * ■ ファイル構成
 *
 *   index.html                 … ゲーム本体。問題の追加では触らない
 *   questions/
 *     index.js                 … このファイル。読み込む問題パックの一覧
 *     2016.js 〜 2026.js       … 問題パック（1年分 = 1ファイル。正解データ＋問題画像）
 *   tools/
 *     make_pack.py             … PDF → 問題パックを作るスクリプト
 *     configs/2016.json 〜     … 各パックの設定（正解・大問タイトル・分野・解説URLなど）
 *     out/                     … スクリプトが作る確認用画像（GitHub に上げなくてよい）
 *   pdf/                       … 元の PDF 置き場（GitHub に上げなくてよい）
 *
 *   GitHub Pages に置くのは index.html と questions/ フォルダだけで動く。
 *   tools/ と pdf/ は手元（作業用）に残しておけばよい。
 *
 *
 * ■ A. 新しい年度（例: 2027年）を追加する
 *
 *   A-1. 材料をそろえる
 *        ・問題冊子の PDF → pdf/2027.pdf として保存
 *        ・正解 → 大学入試センター「過去問題・正解」
 *            https://www.dnc.ac.jp/kyotsu/kakomondai/
 *          の「本試験の正解」→ 該当科目の PDF。解答番号 1 から順に正解の数字を並べる
 *        ・大問ごとのタイトル（予備校の速報「全体概観」などに載っている）
 *
 *   A-2. 設定ファイルを作る
 *        tools/configs/2026.json をコピーして tools/configs/2027.json にし、書き換える。
 *          "id"        : "2027"          ← パックの名前。ファイル名にもなる。一度決めたら変えない
 *          "short"     : "2027"          ← 画面に出る短い名前（4桁の数字なら「2027年」と表示）
 *          "label"     : "地理総合，地理探究"
 *          "exam"      : "本試験"        ← 追試なら "追試験" など
 *          "minutes"   : 60              ← 本番演習の制限時間（分）
 *          "note"      : "正解の出典: …" ← ホーム下に表示されるメモ（空でもよい）
 *          "pdf"       : "pdf/2027.pdf"
 *          "answers"   : "4,5,2,3,…"     ← 解答番号 1 から順に全部
 *          "marks_per_question": {}       ← 1つの問に解答番号が2つある問がある時だけ
 *                                           例 {"4": 2} = 通し4問目はマーク2つ
 *          "daimon"    : 第1問から順に {"title": …, "cat": 分野, "explain": 解説URL}
 *              分野(cat)は 自然環境 / 産業 / 人口・都市 / 生活文化 / 地誌 / 地域調査
 *              のどれかにすると成績画面できれいにまとまる（新しい名前でも動く）
 *          "add_headings" / "ignore_headings" / "append_pages" / "skip_pages"
 *              → 最初は空のまま [] でよい。うまく切れなかった時に使う（A-4）
 *
 *   A-3. スクリプトを実行する（Mac / Linux / Windows の WSL など）
 *          python3 tools/make_pack.py tools/configs/2027.json
 *        必要なもの: poppler（pdftoppm）, tesseract ＋ 日本語データ, Python の pillow と numpy
 *          Mac:    brew install poppler tesseract tesseract-lang && pip3 install pillow numpy
 *          Ubuntu: sudo apt install poppler-utils tesseract-ocr tesseract-ocr-jpn && pip3 install pillow numpy
 *        → questions/2027.js ができる
 *        → 「大問ごとの問題数: 第1問=4 第2問=4 …」が試験の構成と合っているか見る
 *        → tools/out/2027_preview.jpg を開き、全部の問題が「問N」から始まっているか見る
 *
 *   A-4. うまく切れなかったとき（エラー「マーク数が合いません」もこれ）
 *        実行ログに「検出した見出し」が p(ページ) y(高さ) 付きで全部出るので、それを見て
 *          ・見出しの読み落とし → "add_headings":   [{"page": 25, "y": 135, "text": "問5"}]
 *          ・関係ない行を拾った → "ignore_headings": [{"page": 29, "y": 233}]
 *          ・表紙や訂正ページを除く → "skip_pages": [1]
 *          ・訂正ページを問題の後ろにつける → "append_pages": [{"q": 26, "page": 1}]
 *                                             （q は通し番号。2024.json に実例あり）
 *          ・選択肢や表の下が切れる → "auto_footer": true と "crop": {"bottom": 1480}
 *            （ページ下端のページ番号を自動で見つけ、その手前まで切り出す。
 *              見開きなら bottom は 1200。2016〜2026.json はすべてこの設定）
 *          ・「B …の問い(問5・6)に答えよ」などのリード文が前の問に入る
 *            → add_headings でリード文の行を「問5」の位置にし、
 *              本当の「問5」の行は ignore_headings で消す（2021・2022.json に実例）
 *          ・見開き（A4横に2ページ並び）の PDF → "spread": true を足す
 *            （左→右の順に半分ずつ1ページとして数える。page 番号も割った後の通し番号。
 *              2016〜2020.json に実例あり。表紙・注意事項の2ページ分は skip_pages [1, 2]）
 *        y は 150dpi で画像にした時の上からの位置（ページ全体の高さは約 1500）。
 *        ログに出た近くの行の y を参考にすればよい。直したらもう一度 A-3。
 *
 *   A-5. このファイルの一番下 QUESTION_PACKS に "2027.js" を1行足す
 *
 *   A-6. 動作確認 → GitHub に上げる（■ D、■ E）
 *
 *   ★ 自分でスクリプトを動かせないときは、Claude に PDF と一緒にこう頼めばよい:
 *     「共テ地理 過去問道場に 2027年 の問題パックを追加して。
 *       tools/make_pack.py と tools/configs/2026.json を参考に、正解は大学入試センターの
 *       公表値を調べて設定ファイルを作り、questions/2027.js を作って。
 *       questions/index.js の QUESTION_PACKS への追加もお願い」
 *     （このとき tools/ フォルダ一式も渡すと話が早い）
 *
 *
 * ■ B. 正解・大問タイトル・分野・解説リンクだけを直す
 *
 *   方法1（スクリプトが使える時・おすすめ）
 *     tools/configs/<id>.json を直して
 *       python3 tools/make_pack.py tools/configs/<id>.json --meta-only
 *     （画像は作り直さないので一瞬で終わる）
 *
 *   方法2（GitHub の画面などで直接直す）
 *     questions/<id>.js の上の方、QPACK({ … }) の中を書き換える。
 *       daimon の 1 行 = 第1問, 第2問 … の順。explain が「解説を読む」のリンク先
 *       questions の 1 行 = 1 問。marks の [[解答番号, 正解]] の正解の数字を直す
 *     ※ 下の QIMG（長い英数字の行）は触らない
 *     ※ あとでスクリプトで作り直すと configs の内容で上書きされるので、
 *        tools/configs/<id>.json にも同じ修正を入れておく
 *
 *
 * ■ C. 年度以外の問題集を足す（追試験・模試・自作プリントなど）
 *
 *   A と同じ手順で、id を "2026tsui" のように別の名前にするだけ。
 *   short を "2026追試" にすれば画面にもそう出る。本番演習の一覧にも自動で並ぶ。
 *   PDF のレイアウトが共通テストと違う場合は、設定の "crop"
 *     {"top": 138, "bottom": 1352, "left": 112, "right": 960}
 *   （切り出す範囲。150dpi のピクセル）を調整する。
 *
 *
 * ■ D. 動作確認
 *
 *   ・index.html をブラウザで開く（パソコンならダブルクリックでも動く）
 *   ・ホーム画面のいちばん下「読み込んだ問題パック」に新しいパックと問題数が出るか
 *   ・赤字の「⚠ 読み込みの問題」が出ていないか
 *       「○○.js を読み込めませんでした」→ ファイル名と QUESTION_PACKS の綴りが違う
 *       「no.N：画像なし」など           → パックが壊れている。スクリプトで作り直す
 *   ・本番演習でその年を選び、最初と最後の問題の画像・正解がおかしくないか
 *
 *
 * ■ E. GitHub に上げる
 *
 *   リポジトリに questions/2027.js を追加し、questions/index.js を更新するだけ
 *   （index.html は変更なし）。反映されないときはブラウザを再読み込み
 *   （iPad の Safari はタブを閉じて開き直す）。
 *
 *
 * ■ F. 「間違いを報告」ボタンの送り先を設定する
 *
 *   答え合わせのあとに出る「🚩 間違いを報告」（問題ごと）と、ホームの「💬 ご意見・不具合を送る」（全体）を押すと、問題番号・今の正解データ・自分の解答・
 *   気づいたことが自動で入った報告が作られる。送り先はこのファイルの一番下の
 *   window.FEEDBACK で決める（どれか1つ。複数書いたら form → github → email の順に優先）。
 *
 *     form: {action, entry}  … Googleフォーム（おすすめ。送る人のログイン不要・誰でも送れる）
 *         1) Google フォームを新規作成 →「段落」の質問を1つだけ作る（必須にしておく）
 *         2) 右上「︙」→「事前入力したURLを取得」→ 質問に「test」と入れて「リンクを取得」→ コピー
 *            URL は https://docs.google.com/forms/d/e/【長いID】/viewform?usp=pp_url&entry.123456789=test
 *         3) action = https://docs.google.com/forms/d/e/【長いID】/formResponse
 *            entry  = entry.123456789（URL の「=test」の前の部分）
 *         4) 「回答」タブ → スプレッドシートにリンク。通知は「︙」→「新しい回答についてのメール通知」
 *         ※ フォームの設定で「回答を1回に制限」「ログイン必須」は OFF にする
 *     github: "ユーザー名/リポジトリ名"  … GitHub の Issues に報告が溜まる（おすすめ）
 *         ・報告する人にも GitHub のログインが必要（自分1人で使うなら問題なし）
 *         ・リポジトリの Settings → Features で Issues が ON になっているか確認
 *         ・label: "報告" を付けると Issue にラベルが付く（ラベルは先に作っておく）
 *     email: "xxx@example.com"        … 端末のメールアプリが開く
 *     どちらも空 …… 「共有」またはクリップボードにコピー（LINE などに貼って送れる）
 *
 *   「コピー」ボタンはどの設定でも使える。報告した問題は「🚩 報告済み」と表示される。
 *   直すときは ■ B の手順で正解を修正する。
 *
 *
 * ■ G. オフラインで使う（PWA）
 *
 *   ・ホームの sw.js / manifest.json / icons/ があれば、一度オンラインで開くだけで端末に保存され、
 *     次からは圏外でも動く。iPhone は Safari の共有メニュー →「ホーム画面に追加」。
 *   ・問題パックを追加・修正しても sw.js は触らなくてよい（オンライン時に自動で新しいものを取り直す）。
 *   ・保存されたデータを完全に作り直したいときだけ、sw.js の VERSION の数字を上げる。
 *   ・記録は「ホーム画面から開いたアプリ」と「ブラウザで開いたページ」で別々になる点に注意。
 *
 * ■ 注意
 *
 *   ・成績の記録は「パックid-通し番号」（例 2026-07）で問題を区別している。
 *     id や問題の順番を後から変えると、その問題の過去の記録が別の問題に付いてしまう。
 *   ・1 パックの画像は 2MB 前後。全部で 15MB 程度なので、増やしすぎると
 *     古い端末で最初の読み込みが重くなる。使わないパックは QUESTION_PACKS から
 *     外すだけで無効にできる（ファイルは消さなくてよい）。
 *   ・問題画像は大学入試センターの問題冊子のスキャン。自分の学習用として使う。
 *
 *
 * ■ 解説リンク（daimon の explain）の現状
 *
 *   2021・2022 … 東進「共通テスト解答速報」の解説 PDF（年度まるごと1本）
 *   2023〜2026 … 地理ラボ「詳しすぎる高校地理」の大問ごとの解説ページ
 *                 https://alivevulnerable.com/basic/test-<年>-<大問>/
 *   好きなサイトに変えたいときは ■ B の手順で explain の URL を書き換える。
 *
 * ========================================================================= */

// ↓↓↓ ここが実際の設定。読み込む問題パックのファイル名（questions/ フォルダ内）↓↓↓
window.QUESTION_PACKS = [
  "2016.js",
  "2017.js",
  "2018.js",
  "2019.js",
  "2020.js",
  "2021.js",
  "2022.js",
  "2023.js",
  "2024.js",
  "2025.js",
  "2026.js"
];

// ↓↓↓ 「間違いを報告」の送り先（■ F 参照）。使わない項目は "" のままにする ↓↓↓
window.FEEDBACK = {
  form:   { action: "https://docs.google.com/forms/d/e/1FAIpQLSfBk70lY4yQH37KUWqwdaCFUF-_FT_sL_kumVp7TkZJPQ018w/formResponse",
           entry: "entry.1735814009" },   // Googleフォーム（■ F 参照）
  github: "",   // 例: "ek-user/kyoute-chiri-dojo"
  label:  "",   // 例: "報告"
  email:  ""    // 例: "xxx@example.com"
};

// ↓↓↓ お知らせ（右上の🔔）の読み込み元。tools/sync/README.md 参照 ↓↓↓
//   url … スプレッドシートの「ウェブに公開(CSV)」のURL、またはJSONのURL。
//         空 "" のときは同じフォルダの notices.json を読む。
var _isGhPages = (typeof location !== "undefined" && location.hostname.endsWith(".github.io"));
window.NOTICES = { url: _isGhPages ? "" : "api?a=notices" };

// ↓↓↓ クラウド保存（アカウント）。GitHub Pages では GAS、Cloudflare Pages では api を使う ↓↓↓
window.SYNC = { url: _isGhPages ? "https://script.google.com/macros/s/AKfycbx74W5XalW-iCyt5VBP7xyXShJy8sPMXTNShjh8RubP84aMob6qlV_alUnlQL2lopvOkw/exec" : "api" };

// ↓↓↓ 「間違いを報告」「ご意見」を Cloudflare の D1 に直接送る（管理画面 admin.html の「📮 フィードバック」で見られる）。
//     GitHub Pages では api が使えないので、上の Googleフォームに送る。api に送れなかったときも Googleフォームに送る。
window.FEEDBACK.api  = _isGhPages ? "" : "api";
window.FEEDBACK.site = "chiri";   // どちらの道場からの報告か（kagaku / chiri）
