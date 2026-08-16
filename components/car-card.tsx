'use client'

import Image from 'next/image'
import { useState } from 'react'
import { MapPin, Check, ArrowRight } from 'lucide-react'
import { type Car, myCar, formatEuro } from '@/lib/cars'

type CarCardProps = {
  car: Car
}

export function CarCard({ car }: CarCardProps) {
  const [sent, setSent] = useState(false)

  const diff = car.price - myCar.price
  const isMatch = car.bodyType === 'SUV' && diff >= 0
  const badgeTone = isMatch ? 'success' : 'info'

  let badgeText: string
  if (diff > 0) {
    badgeText = `Tvoja doplata: ~${formatEuro(diff)}`
  } else if (diff < 0) {
    badgeText = `Vlasnik doplaćuje: ~${formatEuro(Math.abs(diff))}`
  } else {
    badgeText = 'Direktna zamena bez doplate'
  }

  const badgeLabel = isMatch ? 'Odgovara potražnji!' : 'Moguća zamena'

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-lg shadow-black/20">
      <div className="relative aspect-[16/10] w-full">
        <Image
          src={car.image || '/placeholder.svg'}
          alt={car.imageAlt}
          fill
          sizes="(max-width: 448px) 100vw, 448px"
          className="object-cover"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="rounded-full bg-background/70 px-3 py-1 text-xs font-semibold backdrop-blur-md">
            {car.bodyType}
          </span>
          <span className="rounded-full bg-background/70 px-3 py-1 text-xs font-semibold backdrop-blur-md">
            {formatEuro(car.price)}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-heading text-lg font-bold tracking-tight text-balance">
            {car.make} {car.model}
          </h2>
        </div>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {car.year} · {car.engine}
        </p>
        <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {car.location}
        </div>

        <div
          className={`mt-4 flex items-center gap-3 rounded-2xl px-4 py-3 ${
            badgeTone === 'success'
              ? 'bg-success/15 text-success'
              : 'bg-info/15 text-info'
          }`}
        >
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
              badgeTone === 'success'
                ? 'bg-success text-success-foreground'
                : 'bg-info text-info-foreground'
            }`}
          >
            <Check className="h-4.5 w-4.5" strokeWidth={3} />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-bold">{badgeLabel}</p>
            <p className="text-xs opacity-90">{badgeText}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSent(true)}
          disabled={sent}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-bold tracking-wide transition-all active:scale-[0.98] ${
            sent
              ? 'bg-success text-success-foreground'
              : 'bg-primary text-primary-foreground hover:brightness-105'
          }`}
        >
          {sent ? (
            <>
              <Check className="h-4.5 w-4.5" strokeWidth={3} />
              PONUDA POSLATA
            </>
          ) : (
            <>
              POŠALJI PONUDU ZA ZAMENU
              <ArrowRight className="h-4.5 w-4.5" />
            </>
          )}
        </button>
      </div>
    </article>
  )
}
