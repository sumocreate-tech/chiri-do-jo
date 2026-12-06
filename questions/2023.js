/* =====================================================================
 * 共テ地理 過去問道場 ― 問題パック
 * 2023年 地理B 本試験
 * 作成: tools/make_pack.py  (2026-12-03)
 *
 * ・上半分 QPACK(...) が問題の情報（META）。正解・大問タイトル・分野・
 *   解説URL はここを直接書き換えてよい（JSON の書式は崩さないこと）。
 *     daimon[n]   … 第(n+1)問の {title: タイトル, cat: 分野, explain: 解説URL}
 *     questions   … no: 通し番号 / d: 大問 / q: 問 / marks: [[解答番号, 正解], ...]
 * ・問題画像は questions/img/2023/<番号2桁>.jpg（1問1枚）。
 *   作り直すときは tools/make_pack.py を使う。
 * ・詳しい手順は questions/index.js の先頭を参照。
 * ===================================================================== */
QPACK({
  "id": "2023",
  "img": "img/2023/",
  "short": "2023",
  "label": "地理B",
  "exam": "本試験",
  "minutes": 60,
  "note": "正解の出典: 東進の解答速報＋地理ラボで照合",
  "daimon": [
    {"title": "自然環境と自然災害", "cat": "自然環境", "explain": "https://alivevulnerable.com/basic/test-2023-1/"},
    {"title": "資源と産業", "cat": "産業", "explain": "https://alivevulnerable.com/basic/test-2023-2/"},
    {"title": "日本の人口や都市", "cat": "人口・都市", "explain": "https://alivevulnerable.com/basic/test-2023-3/"},
    {"title": "インドと中国", "cat": "地誌", "explain": "https://alivevulnerable.com/basic/test-2023-4/"},
    {"title": "地域調査（利根川下流域）", "cat": "地域調査", "explain": "https://alivevulnerable.com/basic/test-2023-5/"}
  ],
  "questions": [
    {"no": 1, "d": 1, "q": 1, "marks": [[1, 2]]},
    {"no": 2, "d": 1, "q": 2, "marks": [[2, 1]]},
    {"no": 3, "d": 1, "q": 3, "marks": [[3, 2]]},
    {"no": 4, "d": 1, "q": 4, "marks": [[4, 1], [5, 5]]},
    {"no": 5, "d": 1, "q": 5, "marks": [[6, 5]]},
    {"no": 6, "d": 1, "q": 6, "marks": [[7, 4]]},
    {"no": 7, "d": 2, "q": 1, "marks": [[8, 2]]},
    {"no": 8, "d": 2, "q": 2, "marks": [[9, 3]]},
    {"no": 9, "d": 2, "q": 3, "marks": [[10, 4]]},
    {"no": 10, "d": 2, "q": 4, "marks": [[11, 4]]},
    {"no": 11, "d": 2, "q": 5, "marks": [[12, 3]]},
    {"no": 12, "d": 2, "q": 6, "marks": [[13, 3]]},
    {"no": 13, "d": 3, "q": 1, "marks": [[14, 1]]},
    {"no": 14, "d": 3, "q": 2, "marks": [[15, 5]]},
    {"no": 15, "d": 3, "q": 3, "marks": [[16, 6]]},
    {"no": 16, "d": 3, "q": 4, "marks": [[17, 2]]},
    {"no": 17, "d": 3, "q": 5, "marks": [[18, 1]]},
    {"no": 18, "d": 3, "q": 6, "marks": [[19, 1]]},
    {"no": 19, "d": 4, "q": 1, "marks": [[20, 3]]},
    {"no": 20, "d": 4, "q": 2, "marks": [[21, 3]]},
    {"no": 21, "d": 4, "q": 3, "marks": [[22, 3]]},
    {"no": 22, "d": 4, "q": 4, "marks": [[23, 2]]},
    {"no": 23, "d": 4, "q": 5, "marks": [[24, 4]]},
    {"no": 24, "d": 4, "q": 6, "marks": [[25, 1]]},
    {"no": 25, "d": 5, "q": 1, "marks": [[26, 5]]},
    {"no": 26, "d": 5, "q": 2, "marks": [[27, 2]]},
    {"no": 27, "d": 5, "q": 3, "marks": [[28, 5]]},
    {"no": 28, "d": 5, "q": 4, "marks": [[29, 3]]},
    {"no": 29, "d": 5, "q": 5, "marks": [[30, 2]]},
    {"no": 30, "d": 5, "q": 6, "marks": [[31, 3]]}
  ]
});
