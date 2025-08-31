"use client"

import Link from "next/link"

const GREEN = "#2E7D32"

export default function DriverAcceptedPage() {
  return (
    <main className="min-h-dvh bg-white">
      <div className="mx-auto max-w-xl px-4 py-6">
        <h1 className="text-[20px] font-bold text-neutral-900">Driver is on the way</h1>
        <p className="mt-1 text-[14px] text-neutral-600">Arriving in 4 minutes</p>

        <div className="mt-5 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="h-16 w-16 rounded-xl bg-neutral-100" aria-label="Driver profile picture" />
            <div className="flex-1">
              <p className="text-[16px] font-semibold text-neutral-900">Aman Verma</p>
              <p className="text-[13px] text-neutral-600">WagonR • DL 3C AB 4321</p>
            </div>
            <span
              className="rounded-lg px-3 py-2 text-[13px] font-bold"
              style={{ backgroundColor: "rgba(46,125,50,0.08)", color: GREEN }}
              aria-label="OTP code"
            >
              OTP 8426
            </span>
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          <Link
            href="/track"
            className="rounded-xl px-4 py-3 text-center font-semibold text-white"
            style={{ backgroundColor: GREEN }}
          >
            Start Ride & Track
          </Link>
          <Link href="/" className="text-center text-[13px] text-neutral-600">
            Cancel
          </Link>
        </div>
      </div>
    </main>
  )
}
