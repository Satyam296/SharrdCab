"use client"

import type React from "react"
import { Users } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

type Props = {
  name: string
  capacity: number
  price: string
  icon: React.ReactNode
  href?: string
  shared?: boolean
}

const GREEN = "#2E7D32"

export function RideOptionCard({ name, capacity, price, icon, href = "/select-ride", shared }: Props) {
  return (
    <Link href={href} className="block">
      <div
        className={cn(
          "flex items-center justify-between rounded-2xl border bg-white px-4 py-3 shadow-sm",
          "border-neutral-200",
        )}
        style={{ boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="grid h-12 w-12 place-items-center rounded-xl"
            style={{ backgroundColor: "#F5F5F5", color: GREEN }}
            aria-hidden
          >
            <span className="text-[22px]">{icon}</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-[15px] font-semibold text-neutral-900">{name}</p>
              {shared ? (
                <span
                  className="text-[11px] px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "rgba(46,125,50,0.08)", color: GREEN }}
                >
                  Eco
                </span>
              ) : null}
            </div>
            <div className="flex items-center gap-1 text-[12px] text-neutral-500">
              <Users className="h-3.5 w-3.5" />
              <span>{capacity}</span>
              <span>•</span>
              <span>ETA 4–6 min</span>
            </div>
          </div>
        </div>
        <p className="text-[15px] font-semibold text-neutral-900">{price}</p>
      </div>
    </Link>
  )
}
