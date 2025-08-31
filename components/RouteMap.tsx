"use client"

import { useEffect } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import "leaflet-routing-machine"

export default function RouteMap() {
  useEffect(() => {
    const map = L.map("map").setView([28.6271, 77.2832], 13) // Vishwasnagar

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map)

    L.Routing.control({
      waypoints: [
        L.latLng(28.6271, 77.2832), // Vishwasnagar
        L.latLng(28.6676, 77.2274), // Kashmere Gate
      ],
      routeWhileDragging: true,
      show: false,
    }).addTo(map)

    return () => {
      map.remove()
    }
  }, [])

  return <div id="map" className="h-56 w-full rounded-lg shadow" />
}
