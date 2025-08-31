"use client"

import Image from "next/image"
import { Package, Car, Siren } from "lucide-react"

const GREEN = "#2E7D32"

const items = [
  { label: "Metro Ticket", img: "https://cdn-icons-png.flaticon.com/512/1034/1034795.png" },
  { label: "Parcel", img: "https://cdn-icons-png.flaticon.com/512/2420/2420464.png" },
  { label: "Cab Economy", img: "https://cdn-icons-png.flaticon.com/512/1023/1023452.png" },
  { label: "Auto", img : "https://cdn-icons-png.flaticon.com/512/3205/3205236.png" },
]

export default function ExploreSection() {
  return (
    <section className="mx-auto max-w-xl px-4 pb-24 pt-2">
      <div className="mt-4 mb-3 flex items-center justify-between">
        <h2 className="text-[16px] font-semibold text-neutral-900">Explore</h2>
        <button
          className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[12px] font-medium"
          style={{ borderColor: GREEN, color: GREEN }}
          aria-label="View all services"
        >
          View all <span aria-hidden>›</span>
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {items.map((it) => (
          <button
            key={it.label}
            type="button"
            aria-label={it.label}
            className="group flex flex-col items-center gap-2 rounded-xl p-1 transition-colors hover:bg-neutral-50 active:bg-neutral-100"
          >
            <div
              className="grid h-14 w-14 place-items-center rounded-xl border shadow-sm transition-all group-hover:shadow"
              style={{ backgroundColor: "#FFFFFF", borderColor: "#E5E5E5", color: GREEN }}
            >
              {it.img ? (
                <Image
                  src={it.img}
                  alt={it.label}
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
              ) : (
                it.icon
              )}
            </div>
            <span className="text-center text-[12px] text-neutral-800">{it.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        <div className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <p className="text-[14px] font-semibold text-neutral-900">
                Pay the lowest price on Cab rides. Pakka!
              </p>
              <p className="text-[12px] text-neutral-500">Try Cab Economy</p>
            </div>
            <Image
              src="/cab-economy-promo.png"
              alt=""
              width={448}
              height={256}
              className="h-16 w-28 rounded-lg object-cover"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
          <p className="text-[15px] font-semibold text-neutral-900">Get 1st Parcel order free</p>
          <p className="mt-1 text-[12px] text-neutral-500">Use code</p>
          <span
            className="mt-2 inline-block rounded-lg border px-3 py-1 text-[13px] font-semibold"
            style={{ borderColor: GREEN, color: GREEN }}
          >
            SAVE100
          </span>
        </div>
      </div>
    </section>
  )
}
