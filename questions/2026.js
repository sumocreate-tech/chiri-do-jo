/* =====================================================================
 * 共テ地理 過去問道場 ― 問題パック
 * 2026年 地理総合，地理探究 本試験
 * 作成: tools/make_pack.py  (2026-12-03)
 *
 * ・上半分 QPACK(...) が問題の情報（META）。正解・大問タイトル・分野・
 *   解説URL はここを直接書き換えてよい（JSON の書式は崩さないこと）。
 *     daimon[n]   … 第(n+1)問の {title: タイトル, cat: 分野, explain: 解説URL}
 *     questions   … no: 通し番号 / d: 大問 / q: 問 / marks: [[解答番号, 正解], ...]
 * ・問題画像は questions/img/2026/<番号2桁>.jpg（1問1枚）。
 *   作り直すときは tools/make_pack.py を使う。
 * ・詳しい手順は questions/index.js の先頭を参照。
 * ===================================================================== */
QPACK({
  "id": "2026",
  "img": "img/2026/",
  "short": "2026",
  "label": "地理総合，地理探究",
  "exam": "本試験",
  "minutes": 60,
  "note": "正解の出典: 大学入試センター公表の正解（地理ラボで照合）",
  "daimon": [
    {"title": "乾燥・半乾燥地域の生活文化", "cat": "生活文化", "explain": "https://alivevulnerable.com/basic/test-2026-1/"},
    {"title": "地域調査（津軽平野）", "cat": "地域調査", "explain": "https://alivevulnerable.com/basic/test-2026-2/"},
    {"title": "世界の自然環境と自然災害", "cat": "自然環境", "explain": "https://alivevulnerable.com/basic/test-2026-3/"},
    {"title": "衣料品の生産・流通・再利用", "cat": "産業", "explain": "https://alivevulnerable.com/basic/test-2026-4/"},
    {"title": "人口と都市", "cat": "人口・都市", "explain": "https://alivevulnerable.com/basic/test-2026-5/"},
    {"title": "国際河川の流域", "cat": "地誌", "explain": "https://alivevulnerable.com/basic/test-2026-6/"}
  ],
  "questions": [
    {"no": 1, "d": 1, "q": 1, "marks": [[1, 4]]},
    {"no": 2, "d": 1, "q": 2, "marks": [[2, 5]]},
    {"no": 3, "d": 1, "q": 3, "marks": [[3, 2]]},
    {"no": 4, "d": 1, "q": 4, "marks": [[4, 3]]},
    {"no": 5, "d": 2, "q": 1, "marks": [[5, 2]]},
    {"no": 6, "d": 2, "q": 2, "marks": [[6, 2]]},
    {"no": 7, "d": 2, "q": 3, "marks": [[7, 4]]},
    {"no": 8, "d": 2, "q": 4, "marks": [[8, 2]]},
    {"no": 9, "d": 3, "q": 1, "marks": [[9, 4]]},
    {"no": 10, "d": 3, "q": 2, "marks": [[10, 3]]},
    {"no": 11, "d": 3, "q": 3, "marks": [[11, 1]]},
    {"no": 12, "d": 3, "q": 4, "marks": [[12, 3]]},
    {"no": 13, "d": 3, "q": 5, "marks": [[13, 5]]},
    {"no": 14, "d": 3, "q": 6, "marks": [[14, 4]]},
    {"no": 15, "d": 4, "q": 1, "marks": [[15, 3]]},
    {"no": 16, "d": 4, "q": 2, "marks": [[16, 2]]},
    {"no": 17, "d": 4, "q": 3, "marks": [[17, 1]]},
    {"no": 18, "d": 4, "q": 4, "marks": [[18, 1]]},
    {"no": 19, "d": 4, "q": 5, "marks": [[19, 4]]},
    {"no": 20, "d": 5, "q": 1, "marks": [[20, 4]]},
    {"no": 21, "d": 5, "q": 2, "marks": [[21, 2]]},
    {"no": 22, "d": 5, "q": 3, "marks": [[22, 5]]},
    {"no": 23, "d": 5, "q": 4, "marks": [[23, 2]]},
    {"no": 24, "d": 5, "q": 5, "marks": [[24, 3]]},
    {"no": 25, "d": 5, "q": 6, "marks": [[25, 2]]},
    {"no": 26, "d": 6, "q": 1, "marks": [[26, 2]]},
    {"no": 27, "d": 6, "q": 2, "marks": [[27, 1]]},
    {"no": 28, "d": 6, "q": 3, "marks": [[28, 4]]},
    {"no": 29, "d": 6, "q": 4, "marks": [[29, 2]]},
    {"no": 30, "d": 6, "q": 5, "marks": [[30, 4]]}
  ]
});
