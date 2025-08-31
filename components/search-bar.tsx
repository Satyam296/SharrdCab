"use client"

import { Search, Clock } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

const RECENTS = [
  { title: "Police Station Delhi Cantonment", subtitle: "Sardar Patel Marg, Dhaula Kuan, Delhi" },
  { title: "Kashmere Gate", subtitle: "Delhi, India" },
  { title: "Rajouri Garden", subtitle: "Delhi, India" },
]

export default function SearchBar() {
  const [destination, setDestination] = useState("")
  const router = useRouter()

  const goToRideSelection = (where?: string) => {
    const value = (where ?? destination).trim()
    if (!value) return
    router.push(`/select-ride?to=${encodeURIComponent(value)}&rideType=eco`)
  }

  return (
    <section className="mx-auto max-w-xl px-4 pt-4 pb-2">
      <label htmlFor="where" className="sr-only">
        Where are you going?
      </label>
      <div className="flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-3 shadow-sm focus-within:ring-2 focus-within:ring-[#2E7D32]/20">
        <Search className="h-5 w-5 text-neutral-500" />
        <input
          id="where"
          placeholder="Where are you going?"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault()
              goToRideSelection()
            }
          }}
          className="w-full bg-transparent outline-none text-[16px] leading-5 placeholder:text-neutral-400"
        />
        <Button
          type="button"
          size="sm"
          onClick={goToRideSelection}
          disabled={!destination.trim()}
          aria-label="Proceed to ride selection"
          className="rounded-xl bg-[#2E7D32] hover:bg-[#26662A] text-white px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Book
        </Button>
      </div>

      <div className="mt-4 space-y-3">
        {RECENTS.map((r, i) => (
          <div
            key={i}
            role="button"
            tabIndex={0}
            onClick={() => {
              setDestination(r.title)
              goToRideSelection(r.title)
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                setDestination(r.title)
                goToRideSelection(r.title)
              }
            }}
            className="flex items-start gap-3 rounded-xl p-3 hover:bg-neutral-50 active:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20 cursor-pointer"
          >
            <Clock className="mt-1 h-4 w-4 text-neutral-400" />
            <div className="flex-1">
              <p className="text-[15px] font-medium text-neutral-900 text-pretty">{r.title}</p>
              <p className="text-[13px] text-neutral-500">{r.subtitle}</p>
            </div>
            <button aria-label="Save" className="h-5 w-5 rounded-full border border-neutral-200" />
          </div>
        ))}
      </div>
    </section>
  )
}
