"use client"

import Link from "next/link"
import { Car } from "lucide-react"

const GREEN = "#2E7D32"

export default function SearchingPage() {
  return (
    <main className="grid min-h-dvh place-items-center bg-white px-6 text-center">
      <div className="max-w-sm w-full">
        <div className="mx-auto mb-6 h-44 w-full">
          <DriveAnimation />
        </div>
        <h1 className="text-[20px] font-bold text-neutral-900">Searching for your eco-friendly cab…</h1>
        <p className="mt-2 text-[14px] text-neutral-600">We’re matching you with nearby shared drivers.</p>

        <div className="mt-8 grid gap-3">
          <Link
            href="/driver"
            className="rounded-xl px-4 py-3 font-semibold text-white"
            style={{ backgroundColor: GREEN }}
          >
            Simulate Driver Accept
          </Link>
          <Link href="/" className="text-[13px] text-neutral-600">
            Cancel and go back
          </Link>
        </div>
      </div>
    </main>
  )
}

function DriveAnimation() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2">
        <div className="flex items-center justify-between">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="h-1 w-6 rounded-full bg-neutral-200" />
          ))}
        </div>
      </div>
      <div className="absolute left-4 top-1/2 -translate-y-1/2" style={{ animation: "drive 2.2s linear infinite" }}>
        <div
          className="grid h-10 w-10 place-items-center rounded-full"
          style={{ backgroundColor: "rgba(46,125,50,0.12)" }}
        >
          <Car className="h-5 w-5" style={{ color: GREEN }} />
        </div>
      </div>
      <style jsx>{`
        @keyframes drive {
          0% { transform: translate(0, -50%); }
          100% { transform: translate(calc(100% - 3rem), -50%); }
        }
      `}</style>
    </div>
  )
}
