/* =====================================================================
 * 共テ地理 過去問道場 ― 問題パック
 * 2022年 地理B 本試験
 * 作成: tools/make_pack.py  (2026-12-03)
 *
 * ・上半分 QPACK(...) が問題の情報（META）。正解・大問タイトル・分野・
 *   解説URL はここを直接書き換えてよい（JSON の書式は崩さないこと）。
 *     daimon[n]   … 第(n+1)問の {title: タイトル, cat: 分野, explain: 解説URL}
 *     questions   … no: 通し番号 / d: 大問 / q: 問 / marks: [[解答番号, 正解], ...]
 * ・問題画像は questions/img/2022/<番号2桁>.jpg（1問1枚）。
 *   作り直すときは tools/make_pack.py を使う。
 * ・詳しい手順は questions/index.js の先頭を参照。
 * ===================================================================== */
QPACK({
  "id": "2022",
  "img": "img/2022/",
  "short": "2022",
  "label": "地理B",
  "exam": "本試験",
  "minutes": 60,
  "note": "正解の出典: 東進の解答速報（2資料で照合）",
  "daimon": [
    {"title": "世界の自然環境や自然災害", "cat": "自然環境", "explain": "https://www.toshin.com/kyotsutest/2022/data/637/chiri-b.pdf"},
    {"title": "資源と産業", "cat": "産業", "explain": "https://www.toshin.com/kyotsutest/2022/data/637/chiri-b.pdf"},
    {"title": "村落・都市と人口", "cat": "人口・都市", "explain": "https://www.toshin.com/kyotsutest/2022/data/637/chiri-b.pdf"},
    {"title": "ラテンアメリカ", "cat": "地誌", "explain": "https://www.toshin.com/kyotsutest/2022/data/637/chiri-b.pdf"},
    {"title": "地域調査（北海道苫小牧市）", "cat": "地域調査", "explain": "https://www.toshin.com/kyotsutest/2022/data/637/chiri-b.pdf"}
  ],
  "questions": [
    {"no": 1, "d": 1, "q": 1, "marks": [[1, 3]]},
    {"no": 2, "d": 1, "q": 2, "marks": [[2, 2]]},
    {"no": 3, "d": 1, "q": 3, "marks": [[3, 2]]},
    {"no": 4, "d": 1, "q": 4, "marks": [[4, 1]]},
    {"no": 5, "d": 1, "q": 5, "marks": [[5, 2]]},
    {"no": 6, "d": 1, "q": 6, "marks": [[6, 5]]},
    {"no": 7, "d": 2, "q": 1, "marks": [[7, 4]]},
    {"no": 8, "d": 2, "q": 2, "marks": [[8, 3]]},
    {"no": 9, "d": 2, "q": 3, "marks": [[9, 6]]},
    {"no": 10, "d": 2, "q": 4, "marks": [[10, 2]]},
    {"no": 11, "d": 2, "q": 5, "marks": [[11, 3]]},
    {"no": 12, "d": 2, "q": 6, "marks": [[12, 2]]},
    {"no": 13, "d": 3, "q": 1, "marks": [[13, 2]]},
    {"no": 14, "d": 3, "q": 2, "marks": [[14, 2]]},
    {"no": 15, "d": 3, "q": 3, "marks": [[15, 4]]},
    {"no": 16, "d": 3, "q": 4, "marks": [[16, 3]]},
    {"no": 17, "d": 3, "q": 5, "marks": [[17, 1]]},
    {"no": 18, "d": 3, "q": 6, "marks": [[18, 3]]},
    {"no": 19, "d": 4, "q": 1, "marks": [[19, 2]]},
    {"no": 20, "d": 4, "q": 2, "marks": [[20, 2]]},
    {"no": 21, "d": 4, "q": 3, "marks": [[21, 4]]},
    {"no": 22, "d": 4, "q": 4, "marks": [[22, 1]]},
    {"no": 23, "d": 4, "q": 5, "marks": [[23, 1], [24, 2]]},
    {"no": 24, "d": 4, "q": 6, "marks": [[25, 2]]},
    {"no": 25, "d": 5, "q": 1, "marks": [[26, 3]]},
    {"no": 26, "d": 5, "q": 2, "marks": [[27, 3]]},
    {"no": 27, "d": 5, "q": 3, "marks": [[28, 4]]},
    {"no": 28, "d": 5, "q": 4, "marks": [[29, 6]]},
    {"no": 29, "d": 5, "q": 5, "marks": [[30, 3]]},
    {"no": 30, "d": 5, "q": 6, "marks": [[31, 2]]}
  ]
});
