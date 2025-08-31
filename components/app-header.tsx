"use client"

import Image from "next/image"
import Link from "next/link"
import { Menu } from "lucide-react"

const GREEN = "#2E7D32"

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-neutral-200">
      <div className="mx-auto max-w-xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/shared-cab-logo.jpg"
            alt="Shared Cab logo"
            width={28}
            height={28}
            className="rounded"
            priority
          />
          <span className="font-semibold text-[17px] leading-none text-neutral-900">Shared Cab</span>
        </Link>
        <button aria-label="Open menu" className="p-2 rounded-lg border border-neutral-200 hover:bg-neutral-50">
          <Menu className="h-5 w-5" style={{ color: GREEN }} />
        </button>
      </div>
    </header>
  )
}
