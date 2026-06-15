import { useState } from "react";
import { setData, uid, useData } from "../storage";
import type { FinanceEntry } from "../types";

const EXPENSE_CATS = ["種苗", "肥料", "資材", "農薬", "道具", "燃料", "その他支出"];
const INCOME_CATS = ["売上", "直売所", "自家消費換算", "その他収入"];

const yen = (n: number) => "¥" + n.toLocaleString("ja-JP");

export default function FinanceView() {
  const data = useData();
  const [kind, setKind] = useState<"expense" | "income">("expense");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [category, setCategory] = useState("種苗");
  const [cropName, setCropName] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  function add() {
    const amt = Number(amount);
    if (!amt || amt <= 0) return;
    const entry: FinanceEntry = {
      id: uid(),
      date,
      kind,
      category,
      cropName: cropName.trim() || undefined,
      amount: amt,
      note: note.trim() || undefined,
    };
    setData((d) => ({ ...d, finance: [entry, ...d.finance] }));
    setAmount("");
    setNote("");
  }

  function remove(id: string) {
    setData((d) => ({ ...d, finance: d.finance.filter((f) => f.id !== id) }));
  }

  const income = data.finance.filter((f) => f.kind === "income").reduce((s, f) => s + f.amount, 0);
  const expense = data.finance.filter((f) => f.kind === "expense").reduce((s, f) => s + f.amount, 0);
  const balance = income - expense;

  const cats = kind === "expense" ? EXPENSE_CATS : INCOME_CATS;

  return (
    <>
      <div className="card">
        <h2 className="section">💰 収支サマリー</h2>
        <div className="summary">
          <div className="box">
            収入<b className="amount income">{yen(income)}</b>
          </div>
          <div className="box">
            支出<b className="amount expense">{yen(expense)}</b>
          </div>
          <div className="box">
            収支
            <b className="amount" style={{ color: balance >= 0 ? "var(--income)" : "var(--expense)" }}>
              {yen(balance)}
            </b>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="section">＋ 記録を追加</h2>
        <div className="row">
          <button
            className={"btn " + (kind === "expense" ? "" : "ghost")}
            onClick={() => {
              setKind("expense");
              setCategory(EXPENSE_CATS[0]);
            }}
          >
            支出
          </button>
          <button
            className={"btn " + (kind === "income" ? "" : "ghost")}
            onClick={() => {
              setKind("income");
              setCategory(INCOME_CATS[0]);
            }}
          >
            収入
          </button>
        </div>
        <div className="grid2">
          <div>
            <label>日付</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label>カテゴリ</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {cats.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label>作物（任意）</label>
            <input value={cropName} placeholder="トマト" onChange={(e) => setCropName(e.target.value)} />
          </div>
          <div>
            <label>金額（円）</label>
            <input
              type="number"
              inputMode="numeric"
              value={amount}
              placeholder="500"
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
        </div>
        <label>メモ</label>
        <input value={note} onChange={(e) => setNote(e.target.value)} />
        <button className="btn" style={{ marginTop: 10 }} onClick={add}>
          記録する
        </button>
      </div>

      <div className="card">
        <h2 className="section">🧾 履歴</h2>
        {data.finance.length === 0 && <p className="empty">まだ記録がありません</p>}
        {data.finance.map((f) => (
          <div className="item" key={f.id}>
            <div>
              <h4>
                {f.category}
                {f.cropName ? `／${f.cropName}` : ""}
              </h4>
              <div className="meta">
                {f.date}
                {f.note ? `・${f.note}` : ""}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className={"amount " + f.kind}>
                {f.kind === "expense" ? "-" : "+"}
                {yen(f.amount)}
              </div>
              <button className="btn danger" onClick={() => remove(f.id)}>
                削除
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
