"use client"

import Link from "next/link"
import { ArrowLeft, Car, Bike, CarFront } from "lucide-react"
import { useRouter } from "next/navigation"

import { useEffect } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import "leaflet-routing-machine"

const GREEN = "#2E7D32"

export default function SelectRidePage() {
  // ✅ Inline RouteMap function
  function RouteMap() {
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

  // ✅ Helper functions
  const toNumber = (p: string) => Number(String(p).replace(/[^\d.]/g, ""))
  const fmt = (n: number) => `₹${Math.round(n)}`
  const estimate = (price: string) => {
    const n = toNumber(price) || 0
    return `${fmt(n * 0.9)} - ${fmt(n * 1.1)}`
  }

  // ✅ Ride options
  const sharedRides = [
    { name: "Shared Go", price: "₹109", note: "4 min", icon: <Car /> },
    { name: "Shared Auto", price: "₹89", note: "4 min", icon: <Bike /> },
    { name: "Shared XL", price: "₹149", note: "5 min", icon: <CarFront /> },
  ].map((r) => ({ ...r, estimate: estimate(r.price) }))

  const soloRides = [
    { name: "Solo Cab", price: "₹199", note: "3 min", icon: <CarFront /> },
    { name: "Solo Sedan", price: "₹249", note: "3 min", icon: <CarFront /> },
    { name: "Solo XL", price: "₹299", note: "5 min", icon: <CarFront /> },
  ].map((r) => ({
    ...r,
    estimate: estimate(r.price),
  }))

  const router = useRouter()

  return (
    <main className="bg-white min-h-dvh">
      {/* ✅ Map + Back Button */}
      <div className="relative">
        <RouteMap />
        <Link
          href="/"
          className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white shadow"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5 text-neutral-700" />
        </Link>
      </div>

      {/* ✅ Ride selection */}
      <section className="relative z-10 mx-auto max-w-xl -mt-8">
        <div className="rounded-t-3xl bg-white px-4 pt-4 pb-6 shadow-[0_-8px_24px_rgba(0,0,0,0.06)]">
          <div
            className="mx-auto mb-2 mt-1 h-1.5 w-10 rounded-full bg-neutral-300"
            aria-hidden="true"
          />
          <h1 className="text-center text-lg font-semibold text-neutral-900 text-balance">
            Choose a ride
          </h1>
          <p className="mb-3 text-center text-xs text-neutral-500">
            Select a shared or solo ride. Tap a card to continue.
          </p>

          {/* Shared rides */}
          <h2 className="mb-2 text-[13px] font-medium text-neutral-600">
            Shared
          </h2>
          <div className="space-y-3">
            {sharedRides.map((r) => (
              <button
                key={r.name}
                className="w-full rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm text-left"
                onClick={() =>
                  router.push(
                    `/searching?ride=${encodeURIComponent(r.name)}&type=shared`
                  )
                }
                aria-label={`Select ${r.name}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-neutral-100 text-[#2E7D32]">
                      {r.icon}
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold">{r.name}</p>
                      <p className="text-[12px] text-neutral-500">
                        ETA {r.note}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[15px] font-semibold">{r.price}</p>
                    <p className="text-[12px] text-neutral-500">
                      Est. {r.estimate}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Solo rides */}
          <h2 className="mt-5 mb-2 text-[13px] font-medium text-neutral-600">
            Solo
          </h2>
          <div className="space-y-3">
            {soloRides.map((r) => (
              <button
                key={r.name}
                className="w-full rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm text-left"
                onClick={() =>
                  router.push(
                    `/searching?ride=${encodeURIComponent(r.name)}&type=solo`
                  )
                }
                aria-label={`Select ${r.name}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-neutral-100 text-[#2E7D32]">
                      {r.icon}
                    </div>
                    <div>
                      <p className="text-[15px] font-semibold">{r.name}</p>
                      <p className="text-[12px] text-neutral-500">
                        ETA {r.note}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[15px] font-semibold">{r.price}</p>
                    <p className="text-[12px] text-neutral-500">
                      Est. {r.estimate}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="h-6" />
        </div>
      </section>
    </main>
  )
}
