"use client"

import { Star } from "lucide-react"
import Link from "next/link"

const GREEN = "#2E7D32"

export default function TrackPage() {
  return (
    <main className="min-h-dvh bg-white">
      <div className="relative">
        <img src="/live-city-map.png" alt="Live map" className="h-[420px] w-full object-cover bg-neutral-100" />

        {/* Route with animated green progress */}
        <svg className="pointer-events-none absolute inset-0" viewBox="0 0 800 420" preserveAspectRatio="none">
          <path d="M40 360 C160 300, 220 240, 300 260 S480 340, 620 210" stroke="#E5E7EB" strokeWidth="6" fill="none" />
          <path
            d="M40 360 C160 300, 220 240, 300 260 S480 340, 620 210"
            stroke={GREEN}
            strokeWidth="6"
            fill="none"
            strokeDasharray="600"
            strokeDashoffset="600"
          >
            <animate attributeName="stroke-dashoffset" from="600" to="0" dur="4s" repeatCount="indefinite" />
          </path>
        </svg>

        <section className="relative z-10 mx-auto -mt-4 max-w-xl px-4 pb-6">
          <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[15px] font-semibold text-neutral-900">Aman Verma</p>
                <div className="mt-1 flex items-center gap-1 text-[12px] text-neutral-600">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>4.9</span>
                  <span>•</span>
                  <span>DL 3C AB 4321</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[13px] text-neutral-600">ETA</p>
                <p className="text-[18px] font-bold">08 min</p>
              </div>
            </div>
            <div className="mt-3 text-[13px] text-neutral-600">
              <p>Distance: 4.2 km • Destination: Kashmere Gate</p>
            </div>

            <div className="mt-4 grid gap-3">
              <Link
                href="/completed"
                className="rounded-xl px-4 py-3 text-center font-semibold text-white"
                style={{ backgroundColor: GREEN }}
              >
                Complete (Demo)
              </Link>
            </div>
          </div>

          <div className="h-24" />
        </section>
      </div>
    </main>
  )
}
