/* =====================================================================
 * 共テ地理 過去問道場 ― 問題パック
 * 2024年 地理B 本試験
 * 作成: tools/make_pack.py  (2026-12-03)
 *
 * ・上半分 QPACK(...) が問題の情報（META）。正解・大問タイトル・分野・
 *   解説URL はここを直接書き換えてよい（JSON の書式は崩さないこと）。
 *     daimon[n]   … 第(n+1)問の {title: タイトル, cat: 分野, explain: 解説URL}
 *     questions   … no: 通し番号 / d: 大問 / q: 問 / marks: [[解答番号, 正解], ...]
 * ・問題画像は questions/img/2024/<番号2桁>.jpg（1問1枚）。
 *   作り直すときは tools/make_pack.py を使う。
 * ・詳しい手順は questions/index.js の先頭を参照。
 * ===================================================================== */
QPACK({
  "id": "2024",
  "img": "img/2024/",
  "short": "2024",
  "label": "地理B",
  "exam": "本試験",
  "minutes": 60,
  "note": "正解の出典: 大学入試センター公表の正解（JS88で照合）",
  "daimon": [
    {"title": "世界の自然環境と自然災害", "cat": "自然環境", "explain": "https://alivevulnerable.com/basic/test-2024-1/"},
    {"title": "世界と日本の資源と産業", "cat": "産業", "explain": "https://alivevulnerable.com/basic/test-2024-2/"},
    {"title": "都市と生活文化", "cat": "人口・都市", "explain": "https://alivevulnerable.com/basic/test-2024-3/"},
    {"title": "環太平洋地域", "cat": "地誌", "explain": "https://alivevulnerable.com/basic/test-2024-4/"},
    {"title": "地域調査（島根県浜田市）", "cat": "地域調査", "explain": "https://alivevulnerable.com/basic/test-2024-5/"}
  ],
  "questions": [
    {"no": 1, "d": 1, "q": 1, "marks": [[1, 3]]},
    {"no": 2, "d": 1, "q": 2, "marks": [[2, 3]]},
    {"no": 3, "d": 1, "q": 3, "marks": [[3, 4]]},
    {"no": 4, "d": 1, "q": 4, "marks": [[4, 4]]},
    {"no": 5, "d": 1, "q": 5, "marks": [[5, 4]]},
    {"no": 6, "d": 1, "q": 6, "marks": [[6, 5]]},
    {"no": 7, "d": 2, "q": 1, "marks": [[7, 5]]},
    {"no": 8, "d": 2, "q": 2, "marks": [[8, 2]]},
    {"no": 9, "d": 2, "q": 3, "marks": [[9, 3]]},
    {"no": 10, "d": 2, "q": 4, "marks": [[10, 3]]},
    {"no": 11, "d": 2, "q": 5, "marks": [[11, 1]]},
    {"no": 12, "d": 2, "q": 6, "marks": [[12, 4]]},
    {"no": 13, "d": 3, "q": 1, "marks": [[13, 5]]},
    {"no": 14, "d": 3, "q": 2, "marks": [[14, 2]]},
    {"no": 15, "d": 3, "q": 3, "marks": [[15, 4]]},
    {"no": 16, "d": 3, "q": 4, "marks": [[16, 3]]},
    {"no": 17, "d": 3, "q": 5, "marks": [[17, 4]]},
    {"no": 18, "d": 3, "q": 6, "marks": [[18, 2]]},
    {"no": 19, "d": 4, "q": 1, "marks": [[19, 4]]},
    {"no": 20, "d": 4, "q": 2, "marks": [[20, 3]]},
    {"no": 21, "d": 4, "q": 3, "marks": [[21, 3]]},
    {"no": 22, "d": 4, "q": 4, "marks": [[22, 2]]},
    {"no": 23, "d": 4, "q": 5, "marks": [[23, 2]]},
    {"no": 24, "d": 4, "q": 6, "marks": [[24, 4]]},
    {"no": 25, "d": 5, "q": 1, "marks": [[25, 5]]},
    {"no": 26, "d": 5, "q": 2, "marks": [[26, 6]]},
    {"no": 27, "d": 5, "q": 3, "marks": [[27, 4]]},
    {"no": 28, "d": 5, "q": 4, "marks": [[28, 2]]},
    {"no": 29, "d": 5, "q": 5, "marks": [[29, 3]]},
    {"no": 30, "d": 5, "q": 6, "marks": [[30, 3]]}
  ]
});
