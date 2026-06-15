// 作物名から料理・レシピを提案するための簡易ナレッジ。
// 完全一致でなくても部分一致でヒットさせる。
// 各作物に定番料理を数件、さらにクックパッド検索リンクを動的生成する。

type RecipeIdea = { dish: string; desc: string };

const TABLE: Record<string, RecipeIdea[]> = {
  トマト: [
    { dish: "カプレーゼ", desc: "完熟トマト＋モッツァレラ＋バジル" },
    { dish: "トマトソースパスタ", desc: "煮込んで冷凍保存も可" },
    { dish: "ガスパチョ", desc: "夏の大量消費に冷製スープ" },
  ],
  ナス: [
    { dish: "麻婆茄子", desc: "油との相性抜群" },
    { dish: "焼きナス", desc: "シンプルに生姜醤油で" },
    { dish: "ナスの揚げ浸し", desc: "作り置きに最適" },
  ],
  キュウリ: [
    { dish: "たたきキュウリ", desc: "ごま油と塩で即席" },
    { dish: "ピクルス", desc: "豊作時の保存食に" },
  ],
  ピーマン: [
    { dish: "無限ピーマン", desc: "ツナと和えるだけ" },
    { dish: "肉詰め", desc: "弁当にも" },
  ],
  ジャガイモ: [
    { dish: "ポテトサラダ", desc: "定番常備菜" },
    { dish: "肉じゃが", desc: "新じゃがで" },
  ],
  サツマイモ: [
    { dish: "焼き芋", desc: "低温長時間で甘く" },
    { dish: "大学芋", desc: "おやつに" },
  ],
  ダイコン: [
    { dish: "ふろふき大根", desc: "冬の定番" },
    { dish: "切り干し大根", desc: "干して保存" },
  ],
  ニンジン: [
    { dish: "キャロットラペ", desc: "作り置きサラダ" },
    { dish: "きんぴら", desc: "ごぼうと一緒に" },
  ],
  タマネギ: [
    { dish: "オニオンスープ", desc: "飴色まで炒めて" },
    { dish: "新玉スライス", desc: "生で甘みを楽しむ" },
  ],
  ホウレンソウ: [
    { dish: "おひたし", desc: "さっと茹でて" },
    { dish: "バターソテー", desc: "付け合わせに" },
  ],
  カボチャ: [
    { dish: "煮物", desc: "ほくほくに" },
    { dish: "ポタージュ", desc: "なめらかに裏ごし" },
  ],
  オクラ: [{ dish: "オクラのおひたし", desc: "ネバネバを生かす" }],
  エダマメ: [{ dish: "塩茹で枝豆", desc: "採れたてが一番" }],
  バジル: [{ dish: "ジェノベーゼ", desc: "大量収穫はペーストで冷凍" }],
  イチゴ: [{ dish: "ジャム", desc: "完熟を煮詰めて保存" }],
};

export function recipeIdeasFor(cropName: string): RecipeIdea[] {
  const name = cropName.trim();
  for (const key of Object.keys(TABLE)) {
    if (name.includes(key) || key.includes(name)) return TABLE[key];
  }
  return [];
}

export function cookpadSearchUrl(cropName: string): string {
  return `https://cookpad.com/search/${encodeURIComponent(cropName.trim())}`;
}
