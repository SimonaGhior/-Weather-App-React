import { useState } from "react"
import SearchBar from "./components/SearchBar"
import WeatherCard from "./components/WeatherCard"
import LocationImages from "./components/LocationImages"
import Forecast from "./components/Forecast"
import "./App.css"

const WEATHER_API_KEY = "408f90fab2b84eaebcc104219250608"
const UNSPLASH_KEY = "xQJJbdlRG7h_P0rSRLYw3XDEMODLvFwmop8n9mqWFEk"

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)

  const fetchWeather = async (location) => {
    setLoading(true)
    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=${location}&days=1`
      )
      const data = await res.json()
      setWeatherData(data)
      fetchImages(location)
    } catch (error) {
      console.error("Error fetching weather:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchImages = async (query) => {
    try {
      const res = await fetch(
        `https://api.unsplash.com/search/photos?query=${query}&client_id=${UNSPLASH_KEY}&per_page=6`
      )
      const data = await res.json()
      setImages(data.results)
    } catch (error) {
      console.error("Error fetching images:", error)
    }
  }

  return (
    <div className="app-container">
      <div className="app-overlay"></div>
      <div className="app-content">
        <div className="container">
          <div className="app-header">
            <h1 className="app-title">🌤️ Weather App</h1>
            <p className="app-subtitle">
              Discover weather conditions around the world
            </p>
          </div>

          <SearchBar onSearch={fetchWeather} loading={loading} />

          <div className="app-sections">
            {weatherData && <WeatherCard weather={weatherData} />}
            {weatherData && <Forecast forecast={weatherData} />}
            {images.length > 0 && <LocationImages images={images} />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
