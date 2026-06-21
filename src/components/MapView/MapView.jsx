import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './MapView.css'

function MapView({ businesses }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef([])

  useEffect(() => {
    if (!mapRef.current) return

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([20, -100], 4)

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(mapInstanceRef.current)
    }

    markersRef.current.forEach((marker) => marker.remove())
    markersRef.current = []

    const businessesWithLocation = businesses.filter(
      (b) => b.clientData?.latitude && b.clientData?.longitude
    )

    businessesWithLocation.forEach((business) => {
      const marker = L.marker([business.clientData.latitude, business.clientData.longitude])
        .addTo(mapInstanceRef.current)
        .bindPopup(
          `<div class="popup-content">
            <strong>${business.clientData.company}</strong><br/>
            ${business.clientData.ownerName}<br/>
            <a href="mailto:${business.clientData.email}">${business.clientData.email}</a><br/>
            <a href="tel:${business.clientData.phone}">${business.clientData.phone}</a><br/>
            <em>${business.clientData.city}</em>
          </div>`,
          { maxWidth: 250 }
        )

      markersRef.current.push(marker)
    })

    if (businessesWithLocation.length > 0) {
      const group = new L.featureGroup(markersRef.current)
      mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1))
    }
  }, [businesses])

  return <div ref={mapRef} className="map-view"></div>
}

export default MapView
