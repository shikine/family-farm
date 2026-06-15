// アプリ全体で使うデータ型

export type CropTask = {
  id: string;
  cropName: string; // 作物名
  variety?: string; // 品種
  bed?: string; // 畝・区画
  sowDate?: string; // 播種・定植日 (YYYY-MM-DD)
  harvestDate?: string; // 収穫予定日 (YYYY-MM-DD)
  done: boolean;
  note?: string;
};

export type FinanceEntry = {
  id: string;
  date: string; // YYYY-MM-DD
  kind: "income" | "expense";
  category: string; // 種苗 / 資材 / 肥料 / 売上 / 自家消費 など
  cropName?: string;
  amount: number; // 円
  note?: string;
};

export type HarvestEntry = {
  id: string;
  date: string; // YYYY-MM-DD
  cropName: string;
  amount: number; // 量
  unit: string; // kg / 個 / 束 など
  note?: string;
};

export type AppData = {
  tasks: CropTask[];
  finance: FinanceEntry[];
  harvests: HarvestEntry[];
};
