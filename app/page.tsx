'use client'

import { useMemo, useState } from 'react'
import { StatusHeader } from '@/components/status-header'
import { CarCard } from '@/components/car-card'
import { BottomNav } from '@/components/bottom-nav'
import { carFeed, myCar } from '@/lib/cars'

export default function Page() {
  const [showAll, setShowAll] = useState(true)

  const visibleCars = useMemo(() => {
    if (showAll) return carFeed
    // Only cars that match what the user is seeking: a more expensive SUV.
    return carFeed.filter((car) => car.bodyType === 'SUV' && car.price >= myCar.price)
  }, [showAll])

  return (
    <div className="min-h-dvh bg-background">
      <StatusHeader showAll={showAll} onToggle={setShowAll} />

      <main className="mx-auto w-full max-w-md px-4 pb-28 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Smart Match Feed
          </h1>
          <span className="text-xs text-muted-foreground">
            {visibleCars.length} rezultata
          </span>
        </div>

        <div className="flex flex-col gap-5">
          {visibleCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {visibleCars.length === 0 && (
          <div className="mt-16 text-center text-sm text-muted-foreground text-pretty">
            Nema tačnih poklapanja. Uključi „Prikaži sve moguće trampe" da vidiš više
            opcija.
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
