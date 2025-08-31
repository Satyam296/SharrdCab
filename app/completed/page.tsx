"use client"

import Link from "next/link"
import { useState } from "react"
import { Leaf, Instagram, Twitter } from "lucide-react"

const GREEN = "#2E7D32"

export default function CompletedPage() {
  const [shareOpen, setShareOpen] = useState(false)

  function buildSharePayload() {
    const text = "I just shared a ride with Shared Cab and reduced my carbon footprint. #ClimateWarrior #SharedCab"
    const url = typeof window !== "undefined" ? window.location.origin : "https://shared-cab.example"
    return { text, url }
  }

  async function handleShare(dest: "instagram" | "twitter") {
    const { text, url } = buildSharePayload()

    // Prefer the native Web Share API for a clean UX (mobile-first)
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: "Shared Cab", text, url })
        setShareOpen(false)
        return
      } catch {
        // fall through to specific handlers
      }
    }

    if (dest === "twitter") {
      const tUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
      window.open(tUrl, "_blank", "noopener,noreferrer")
    } else {
      // Instagram has no public web intent; open app/website as a graceful fallback
      window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer")
    }
    setShareOpen(false)
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-white px-6">
      <div className="w-full max-w-sm text-center">
        {/* Celebration ring */}
        <div className="relative mx-auto h-32 w-32">
          <div className="absolute inset-0 rounded-full" style={{ backgroundColor: "rgba(46,125,50,0.08)" }} />
          <div
            className="absolute inset-0 animate-pulse rounded-full"
            style={{ boxShadow: `0 0 0 12px rgba(46,125,50,0.06)` }}
          />
          <div className="relative z-10 grid h-32 w-32 place-items-center rounded-full">
            <Leaf
              className="h-10 w-10"
              style={{ color: GREEN, animation: "leaf 1.6s ease-in-out infinite" }}
              aria-hidden="true"
            />
            <span className="sr-only">Eco achievement</span>
          </div>
        </div>

        {/* Climate Warrior pill */}
        <div
          className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full px-3 py-1"
          style={{ backgroundColor: "rgba(46,125,50,0.08)", color: GREEN }}
          aria-label="Climate Warrior badge"
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: GREEN }} />
          <span className="text-[12px] font-semibold">Climate Warrior</span>
        </div>

        <h1 className="mt-4 text-[22px] font-extrabold text-neutral-900 text-balance">
          You made the planet greener today!
        </h1>
        <p className="mt-2 text-[14px] text-neutral-600">
          Thanks for sharing a ride and cutting traffic and emissions.
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <Stat label="Distance" value="4.2 km" />
          <Stat label="CO₂ saved" value="0.7 kg" />
          <Stat label="Time" value="16 min" />
        </div>
        <div className="mt-3">
          <p className="text-[13px] text-neutral-600">Shared with 2 people • Eco-badge earned</p>
        </div>

        <div className="mt-6 grid gap-3">
          <button
            onClick={() => setShareOpen(true)}
            className="rounded-xl px-4 py-3 font-semibold text-white transition-colors"
            style={{ backgroundColor: GREEN }}
          >
            Share your achievement
          </button>
          <Link href="/" className="text-[13px] text-neutral-600 underline-offset-4 hover:underline">
            Back to home
          </Link>
        </div>
      </div>

      {/* Share sheet */}
      {shareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Share your achievement"
          className="fixed inset-0 z-50 grid place-items-end md:place-items-center"
        >
          <div className="absolute inset-0 bg-black/30" onClick={() => setShareOpen(false)} />
          <div className="relative z-10 w-full max-w-sm rounded-t-2xl bg-white p-5 shadow-lg md:rounded-2xl">
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-neutral-200" />
            <h2 className="text-center text-[16px] font-semibold text-neutral-900">Share achievement</h2>
            <p className="mt-1 text-center text-[13px] text-neutral-600">Tell your friends you’re a Climate Warrior.</p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                onClick={() => handleShare("instagram")}
                className="flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3"
                aria-label="Share on Instagram"
              >
                <Instagram className="h-5 w-5" style={{ color: GREEN }} />
                <span className="text-[14px] font-medium text-neutral-900">Instagram</span>
              </button>
              <button
                onClick={() => handleShare("twitter")}
                className="flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3"
                aria-label="Share on Twitter"
              >
                <Twitter className="h-5 w-5" style={{ color: GREEN }} />
                <span className="text-[14px] font-medium text-neutral-900">Twitter</span>
              </button>
            </div>

            <button
              onClick={() => setShareOpen(false)}
              className="mt-5 w-full rounded-xl border border-neutral-200 bg-white px-4 py-2 text-[13px] font-medium text-neutral-700"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes leaf {
          0%,
          100% {
            transform: rotate(-8deg) translateY(0);
          }
          50% {
            transform: rotate(8deg) translateY(-3px);
          }
        }
      `}</style>
    </main>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-neutral-200 bg-white p-3">
      <p className="text-[12px] text-neutral-500">{label}</p>
      <p className="text-[15px] font-semibold text-neutral-900">{value}</p>
    </div>
  )
}
