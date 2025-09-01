import "./WeatherCard.css"

export default function WeatherCard({ weather }) {
  const {
    temp_c,
    condition,
    humidity,
    wind_kph,
    vis_km,
    pressure_mb,
    feelslike_c,
  } = weather.current
  const { name, country, region } = weather.location

  return (
    <div className="weather-card-container">
      <div className="weather-card-wrapper">
        <div className="weather-card-glow"></div>
        <div className="weather-card">
          <div className="weather-header">
            <div className="location-info">
              <span className="location-icon">📍</span>
              <h2 className="location-name">{name}</h2>
            </div>
            <p className="location-details">
              {region && `${region}, `}
              {country}
            </p>
          </div>

          <div className="weather-main">
            <div className="condition-info">
              <img
                src={condition.icon || "/placeholder.svg"}
                alt={condition.text}
                className="condition-icon"
              />
              <p className="condition-text">{condition.text}</p>
            </div>

            <div className="temperature-info">
              <div className="temperature">{temp_c}°</div>
              <p className="feels-like">Feels like {feelslike_c}°C</p>
            </div>
          </div>

          <div className="weather-details">
            <div className="detail-item">
              <span className="detail-icon">💧</span>
              <p className="detail-label">Humidity</p>
              <p className="detail-value">{humidity}%</p>
            </div>

            <div className="detail-item">
              <span className="detail-icon">💨</span>
              <p className="detail-label">Wind</p>
              <p className="detail-value">{wind_kph} km/h</p>
            </div>

            <div className="detail-item">
              <span className="detail-icon">👁️</span>
              <p className="detail-label">Visibility</p>
              <p className="detail-value">{vis_km} km</p>
            </div>

            <div className="detail-item">
              <span className="detail-icon">📊</span>
              <p className="detail-label">Pressure</p>
              <p className="detail-value">{pressure_mb} mb</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
