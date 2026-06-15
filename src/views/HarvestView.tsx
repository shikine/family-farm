import { useState } from "react";
import { setData, uid, useData } from "../storage";
import type { HarvestEntry } from "../types";
import { cookpadSearchUrl, recipeIdeasFor } from "../recipes";

const UNITS = ["kg", "g", "個", "本", "束", "袋"];

export default function HarvestView() {
  const data = useData();
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [cropName, setCropName] = useState("");
  const [amount, setAmount] = useState("");
  const [unit, setUnit] = useState("kg");
  const [note, setNote] = useState("");

  function add() {
    const amt = Number(amount);
    if (!cropName.trim() || !amt || amt <= 0) return;
    const entry: HarvestEntry = {
      id: uid(),
      date,
      cropName: cropName.trim(),
      amount: amt,
      unit,
      note: note.trim() || undefined,
    };
    setData((d) => ({ ...d, harvests: [entry, ...d.harvests] }));
    setAmount("");
    setNote("");
  }

  function remove(id: string) {
    setData((d) => ({ ...d, harvests: d.harvests.filter((h) => h.id !== id) }));
  }

  // 作物ごとの合計（単位ごと）
  const totals: Record<string, Record<string, number>> = {};
  for (const h of data.harvests) {
    totals[h.cropName] ??= {};
    totals[h.cropName][h.unit] = (totals[h.cropName][h.unit] ?? 0) + h.amount;
  }
  const cropNames = Object.keys(totals);

  return (
    <>
      <div className="card">
        <h2 className="section">🧺 収穫を記録</h2>
        <div className="grid2">
          <div>
            <label>日付</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label>作物名 *</label>
            <input value={cropName} placeholder="ナス" onChange={(e) => setCropName(e.target.value)} />
          </div>
          <div>
            <label>量 *</label>
            <input
              type="number"
              inputMode="decimal"
              value={amount}
              placeholder="2.5"
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div>
            <label>単位</label>
            <select value={unit} onChange={(e) => setUnit(e.target.value)}>
              {UNITS.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </div>
        </div>
        <label>メモ</label>
        <input value={note} onChange={(e) => setNote(e.target.value)} />
        <button className="btn" style={{ marginTop: 10 }} onClick={add}>
          収穫を記録
        </button>
      </div>

      <div className="card">
        <h2 className="section">📊 作物別の収穫量と献立</h2>
        {cropNames.length === 0 && <p className="empty">まだ収穫記録がありません</p>}
        {cropNames.map((name) => {
          const ideas = recipeIdeasFor(name);
          const totalStr = Object.entries(totals[name])
            .map(([u, v]) => `${Math.round(v * 100) / 100}${u}`)
            .join(" / ");
          return (
            <div className="item" key={name} style={{ flexDirection: "column", alignItems: "stretch" }}>
              <div>
                <h4>
                  🥬 {name} <span className="pill">累計 {totalStr}</span>
                </h4>
              </div>
              <div className="recipe">
                <b>🍽 この作物の料理アイデア</b>
                {ideas.length > 0 ? (
                  <ul style={{ margin: "6px 0", paddingLeft: 18 }}>
                    {ideas.map((r) => (
                      <li key={r.dish}>
                        <b>{r.dish}</b> — <span className="muted">{r.desc}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted" style={{ margin: "6px 0" }}>
                    定番データはまだありません。検索で探してみましょう。
                  </p>
                )}
                <a href={cookpadSearchUrl(name)} target="_blank" rel="noreferrer">
                  🔍 「{name}」のレシピをクックパッドで探す →
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <h2 className="section">🗓 収穫履歴</h2>
        {data.harvests.length === 0 && <p className="empty">記録なし</p>}
        {data.harvests.map((h) => (
          <div className="item" key={h.id}>
            <div>
              <h4>
                {h.cropName} {h.amount}
                {h.unit}
              </h4>
              <div className="meta">
                {h.date}
                {h.note ? `・${h.note}` : ""}
              </div>
            </div>
            <button className="btn danger" onClick={() => remove(h.id)}>
              削除
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
