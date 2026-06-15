import { useWeather, weatherEmoji, WEATHER_TEXT } from "../weather";

// 天候から営農アドバイスを生成
function advice(w: ReturnType<typeof useWeather>["weather"]): string[] {
  if (!w) return [];
  const tips: string[] = [];
  const todayRain = w.daily[0]?.precipProb ?? 0;
  const tmax = w.daily[0]?.tMax ?? 0;
  const tmin = w.daily[0]?.tMin ?? 0;
  const next3Rain = w.daily.slice(0, 3).some((d) => d.precipProb >= 60);

  if (todayRain >= 60) tips.push("☔ 今日は雨の可能性が高め。水やりは控えめに。");
  else if (todayRain < 20 && tmax >= 25) tips.push("💧 乾燥＆高温。朝夕の水やりをしっかり。");
  if (tmax >= 30) tips.push("🥵 猛暑日。遮光ネットや敷きわらで地温対策を。");
  if (tmin <= 3) tips.push("🥶 冷え込み注意。霜よけ・トンネル被覆を検討。");
  if (next3Rain) tips.push("🌧 数日内にまとまった雨。収穫・防除は早めに。");
  if (w.current.windSpeed >= 30) tips.push("🌬 強風。支柱・防虫ネットの固定を確認。");
  if (tips.length === 0) tips.push("🌱 穏やかな天候。除草・追肥・間引きなど日常作業に好適。");
  return tips;
}

export default function WeatherView() {
  const { weather, error, loading, locate } = useWeather();

  return (
    <div className="card">
      <h2 className="section">🛰️ 現在地の天気（GPS連動）</h2>

      {loading && <p className="muted">位置情報と天気を取得中…</p>}
      {error && (
        <div>
          <p className="muted">{error}</p>
          <button className="btn sm" onClick={locate}>
            再試行
          </button>
        </div>
      )}

      {weather && (
        <>
          <div className="wx-now">
            <span className="wx-emoji">{weatherEmoji(weather.current.weatherCode)}</span>
            <div>
              <div className="wx-temp">{Math.round(weather.current.temperature)}℃</div>
              <div className="muted">
                {WEATHER_TEXT[weather.current.weatherCode] ?? "—"}／湿度{" "}
                {weather.current.humidity}%／風 {weather.current.windSpeed}km/h
              </div>
            </div>
          </div>

          <div className="wx-week">
            {weather.daily.map((d) => {
              const wd = new Date(d.date).toLocaleDateString("ja-JP", { weekday: "short" });
              return (
                <div className="wx-day" key={d.date}>
                  <div>{wd}</div>
                  <div className="e">{weatherEmoji(d.weatherCode)}</div>
                  <div>
                    <b>{Math.round(d.tMax)}</b>/{Math.round(d.tMin)}℃
                  </div>
                  <div style={{ color: "#3a6ea5" }}>☔{d.precipProb}%</div>
                </div>
              );
            })}
          </div>

          <div className="advice">
            <b>今日の営農アドバイス</b>
            <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>
              {advice(weather).map((t, i) => (
                <li key={i} style={{ marginBottom: 3 }}>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <p className="muted" style={{ marginTop: 10 }}>
            {weather.place}
            <button className="btn ghost sm" onClick={locate}>
              更新
            </button>
          </p>
        </>
      )}
    </div>
  );
}
