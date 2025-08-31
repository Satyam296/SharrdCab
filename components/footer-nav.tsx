"use client"

import Link from "next/link"
import { Home, Car, WalletMinimal, UserRound } from "lucide-react"

const GREEN = "#2E7D32"

export default function FooterNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-xl px-6 py-2 grid grid-cols-4">
        <Link href="/" className="flex flex-col items-center gap-1">
          <Home className="h-5 w-5 text-neutral-700" />
          <span className="text-[11px] text-neutral-700">Home</span>
        </Link>
        <Link href="/select-ride" className="flex flex-col items-center gap-1">
          <Car className="h-5 w-5" style={{ color: GREEN }} />
          <span className="text-[11px]" style={{ color: GREEN }}>
            Rides
          </span>
        </Link>
        <button className="flex flex-col items-center gap-1">
          <WalletMinimal className="h-5 w-5 text-neutral-700" />
          <span className="text-[11px] text-neutral-700">Wallet</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <UserRound className="h-5 w-5 text-neutral-700" />
          <span className="text-[11px] text-neutral-700">Profile</span>
        </button>
      </div>
    </nav>
  )
}
