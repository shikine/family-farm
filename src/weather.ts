import { useEffect, useState } from "react";

// Open-Meteo（無料・APIキー不要）で現在地の天気を取得する。
// https://open-meteo.com/

export type Weather = {
  current: {
    temperature: number;
    humidity: number;
    precipitation: number;
    weatherCode: number;
    windSpeed: number;
  };
  daily: {
    date: string;
    tMax: number;
    tMin: number;
    precipSum: number;
    precipProb: number;
    weatherCode: number;
  }[];
  place: string;
};

export const WEATHER_TEXT: Record<number, string> = {
  0: "快晴",
  1: "晴れ",
  2: "薄曇り",
  3: "曇り",
  45: "霧",
  48: "霧氷",
  51: "霧雨(弱)",
  53: "霧雨",
  55: "霧雨(強)",
  61: "雨(弱)",
  63: "雨",
  65: "雨(強)",
  71: "雪(弱)",
  73: "雪",
  75: "雪(強)",
  80: "にわか雨",
  81: "にわか雨",
  82: "激しいにわか雨",
  95: "雷雨",
  96: "雷雨(雹)",
  99: "激しい雷雨",
};

export function weatherEmoji(code: number): string {
  if (code === 0 || code === 1) return "☀️";
  if (code === 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code >= 45 && code <= 48) return "🌫️";
  if (code >= 51 && code <= 65) return "🌧️";
  if (code >= 71 && code <= 75) return "❄️";
  if (code >= 80 && code <= 82) return "🌦️";
  if (code >= 95) return "⛈️";
  return "🌡️";
}

async function fetchWeather(lat: number, lon: number): Promise<Weather> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max` +
    `&timezone=auto&forecast_days=7`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("天気の取得に失敗しました");
  const j = await res.json();
  return {
    place: `緯度 ${lat.toFixed(2)}, 経度 ${lon.toFixed(2)}`,
    current: {
      temperature: j.current.temperature_2m,
      humidity: j.current.relative_humidity_2m,
      precipitation: j.current.precipitation,
      weatherCode: j.current.weather_code,
      windSpeed: j.current.wind_speed_10m,
    },
    daily: j.daily.time.map((d: string, i: number) => ({
      date: d,
      tMax: j.daily.temperature_2m_max[i],
      tMin: j.daily.temperature_2m_min[i],
      precipSum: j.daily.precipitation_sum[i],
      precipProb: j.daily.precipitation_probability_max[i],
      weatherCode: j.daily.weather_code[i],
    })),
  };
}

export function useWeather() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function locate() {
    setError(null);
    setLoading(true);
    if (!("geolocation" in navigator)) {
      setError("この端末はGPS(位置情報)に対応していません");
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const w = await fetchWeather(pos.coords.latitude, pos.coords.longitude);
          setWeather(w);
        } catch (e) {
          setError((e as Error).message);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError("位置情報を取得できませんでした: " + err.message);
        setLoading(false);
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  }

  // 初回自動取得（許可済みなら即取得）
  useEffect(() => {
    locate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { weather, error, loading, locate };
}
