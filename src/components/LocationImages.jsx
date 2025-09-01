import "./LocationImages.css"

export default function LocationImages({ images }) {
  return (
    <div className="images-section">
      <div className="images-header">
        <div className="images-title-wrapper">
          <span className="camera-icon">📸</span>
          <h3 className="images-title">Location Gallery</h3>
        </div>
        <p className="images-subtitle">Beautiful views from this location</p>
      </div>

      <div className="images-grid">
        {images.slice(0, 6).map((img, index) => (
          <div key={img.id} className="image-item">
            <div className="image-glow"></div>
            <div className="image-container">
              <img
                src={img.urls.regular || "/placeholder.svg"}
                alt={img.alt_description || `Location view ${index + 1}`}
                className="location-image"
                loading="lazy"
              />
              <div className="image-overlay"></div>
              <div className="image-info">
                <p className="image-description">
                  {img.alt_description || "Beautiful location view"}
                </p>
                <p className="image-credit">📷 {img.user.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
