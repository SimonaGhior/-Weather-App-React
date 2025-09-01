import { useRef, useEffect } from "react"
import "./Forecast.css"

export default function Forecast({ forecast }) {
  const scrollRef = useRef(null)
  const hourlyData = forecast.forecast.forecastday[0].hour
  const currentHour = new Date().getHours()
  const next12Hours = hourlyData.slice(currentHour, currentHour + 12)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const handleWheel = (e) => {
      e.preventDefault()
      scrollContainer.scrollLeft += e.deltaY
    }

    scrollContainer.addEventListener("wheel", handleWheel, { passive: false })
    return () => scrollContainer.removeEventListener("wheel", handleWheel)
  }, [])

  return (
    <div className="forecast-section">
      <div className="forecast-header">
        <div className="forecast-title-wrapper">
          <span className="clock-icon">⏰</span>
          <h3 className="forecast-title">Hourly Forecast</h3>
        </div>
        <p className="forecast-subtitle">Next 12 hours weather conditions</p>
      </div>

      <div className="forecast-wrapper">
        <div className="forecast-glow"></div>
        <div className="forecast-container">
          <div className="forecast-scroll" ref={scrollRef}>
            <div className="forecast-grid">
              {next12Hours.map((hourData, index) => {
                const time = new Date(hourData.time).toLocaleTimeString(
                  "en-US",
                  {
                    hour: "numeric",
                    hour12: true,
                  }
                )
                const isNow = index === 0

                return (
                  <div
                    key={hourData.time_epoch}
                    className={`forecast-item ${
                      isNow ? "forecast-item-current" : ""
                    }`}
                  >
                    <p
                      className={`forecast-time ${
                        isNow ? "forecast-time-current" : ""
                      }`}
                    >
                      {isNow ? "Now" : time}
                    </p>

                    <div className="forecast-icon-wrapper">
                      <img
                        src={hourData.condition.icon || "/placeholder.svg"}
                        alt={hourData.condition.text}
                        className="forecast-icon"
                      />
                    </div>

                    <div className="forecast-details">
                      <div className="forecast-temp-wrapper">
                        <span className="thermometer-icon">🌡️</span>
                        <p
                          className={`forecast-temp ${
                            isNow ? "forecast-temp-current" : ""
                          }`}
                        >
                          {hourData.temp_c}°
                        </p>
                      </div>

                      <p
                        className={`forecast-condition ${
                          isNow ? "forecast-condition-current" : ""
                        }`}
                      >
                        {hourData.condition.text}
                      </p>

                      <div className="forecast-metrics">
                        <span
                          className={
                            isNow
                              ? "forecast-metric-current"
                              : "forecast-metric"
                          }
                        >
                          💧 {hourData.chance_of_rain}%
                        </span>
                        <span
                          className={
                            isNow
                              ? "forecast-metric-current"
                              : "forecast-metric"
                          }
                        >
                          💨 {hourData.wind_kph}km/h
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          <div className="scroll-hint">
            <span>🖱️ Scroll horizontally to see more</span>
          </div>
        </div>
      </div>
    </div>
  )
}
