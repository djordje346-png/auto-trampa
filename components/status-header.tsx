'use client'

import { SlidersHorizontal, ArrowLeftRight } from 'lucide-react'
import { myCar, formatEuro } from '@/lib/cars'

type StatusHeaderProps = {
  showAll: boolean
  onToggle: (value: boolean) => void
}

export function StatusHeader({ showAll, onToggle }: StatusHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-md px-4 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ArrowLeftRight className="h-5 w-5" strokeWidth={2.5} />
            </div>
            <span className="font-heading text-lg font-bold tracking-tight">
              Auto<span className="text-primary">Trampa</span>
            </span>
          </div>
          <button
            type="button"
            aria-label="Izmeni filtere"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
          >
            <SlidersHorizontal className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="mt-3 rounded-2xl border border-border bg-card px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Tvoj auto
              </p>
              <p className="truncate font-heading text-sm font-semibold">
                {myCar.label}{' '}
                <span className="text-primary">({formatEuro(myCar.price)})</span>
              </p>
            </div>
            <div className="h-8 w-px shrink-0 bg-border" />
            <div className="min-w-0 text-right">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Tražiš
              </p>
              <p className="truncate font-heading text-sm font-semibold text-success">
                {myCar.seeking}
              </p>
            </div>
          </div>
        </div>

        <label className="mt-3 flex cursor-pointer items-center justify-between rounded-2xl bg-secondary px-4 py-3">
          <span className="text-sm font-medium text-secondary-foreground">
            Prikaži sve moguće trampe
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={showAll}
            onClick={() => onToggle(!showAll)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
              showAll ? 'bg-primary' : 'bg-muted-foreground/40'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-background shadow-sm transition-transform ${
                showAll ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </label>
      </div>
    </header>
  )
}
