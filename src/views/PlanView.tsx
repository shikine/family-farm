import { useState } from "react";
import { setData, uid, useData } from "../storage";
import type { CropTask } from "../types";

const blank = (): Omit<CropTask, "id" | "done"> => ({
  cropName: "",
  variety: "",
  bed: "",
  sowDate: "",
  harvestDate: "",
  note: "",
});

export default function PlanView() {
  const data = useData();
  const [form, setForm] = useState(blank());

  function add() {
    if (!form.cropName.trim()) return;
    setData((d) => ({
      ...d,
      tasks: [...d.tasks, { ...form, id: uid(), done: false }],
    }));
    setForm(blank());
  }

  function toggle(id: string) {
    setData((d) => ({
      ...d,
      tasks: d.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  }

  function remove(id: string) {
    setData((d) => ({ ...d, tasks: d.tasks.filter((t) => t.id !== id) }));
  }

  // 収穫予定日でソート
  const sorted = [...data.tasks].sort((a, b) =>
    (a.harvestDate || "9999").localeCompare(b.harvestDate || "9999")
  );

  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <div className="card">
        <h2 className="section">🌱 作付け計画を追加</h2>
        <div className="grid2">
          <div>
            <label>作物名 *</label>
            <input
              value={form.cropName}
              placeholder="トマト"
              onChange={(e) => setForm({ ...form, cropName: e.target.value })}
            />
          </div>
          <div>
            <label>品種</label>
            <input
              value={form.variety}
              placeholder="桃太郎"
              onChange={(e) => setForm({ ...form, variety: e.target.value })}
            />
          </div>
          <div>
            <label>区画・畝</label>
            <input
              value={form.bed}
              placeholder="A畝"
              onChange={(e) => setForm({ ...form, bed: e.target.value })}
            />
          </div>
          <div></div>
          <div>
            <label>播種・定植日</label>
            <input
              type="date"
              value={form.sowDate}
              onChange={(e) => setForm({ ...form, sowDate: e.target.value })}
            />
          </div>
          <div>
            <label>収穫予定日</label>
            <input
              type="date"
              value={form.harvestDate}
              onChange={(e) => setForm({ ...form, harvestDate: e.target.value })}
            />
          </div>
        </div>
        <label>メモ</label>
        <textarea
          value={form.note}
          placeholder="株間40cm、追肥は2週間ごと"
          onChange={(e) => setForm({ ...form, note: e.target.value })}
        />
        <button className="btn" style={{ marginTop: 10 }} onClick={add}>
          ＋ 計画に追加
        </button>
      </div>

      <div className="card">
        <h2 className="section">📅 営農カレンダー（収穫予定順）</h2>
        {sorted.length === 0 && <p className="empty">まだ計画がありません</p>}
        {sorted.map((t) => {
          const soon =
            t.harvestDate && !t.done && t.harvestDate >= today &&
            (new Date(t.harvestDate).getTime() - Date.now()) / 86400000 <= 7;
          return (
            <div className={"item" + (t.done ? " done" : "")} key={t.id}>
              <div onClick={() => toggle(t.id)} style={{ cursor: "pointer", flex: 1 }}>
                <h4>
                  {t.done ? "✅ " : "🌿 "}
                  {t.cropName}
                  {t.variety ? `（${t.variety}）` : ""}
                  {soon && <span className="pill" style={{ marginLeft: 6 }}>収穫間近</span>}
                </h4>
                <div className="meta">
                  {t.bed && `${t.bed}・`}
                  {t.sowDate && `植 ${t.sowDate}`}
                  {t.harvestDate && ` → 収穫 ${t.harvestDate}`}
                </div>
                {t.note && <div className="meta">📝 {t.note}</div>}
              </div>
              <button className="btn danger" onClick={() => remove(t.id)}>
                削除
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
