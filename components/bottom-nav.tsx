'use client'

import { useState } from 'react'
import { Home, Car, MessageCircle, User } from 'lucide-react'

const items = [
  { id: 'feed', label: 'Feed', icon: Home },
  { id: 'ads', label: 'Moji oglasi', icon: Car },
  { id: 'messages', label: 'Poruke', icon: MessageCircle, badge: 3 },
  { id: 'profile', label: 'Profil', icon: User },
]

export function BottomNav() {
  const [active, setActive] = useState('feed')

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-md items-stretch justify-between px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActive(item.id)}
              className={`relative flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 transition-colors ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <span className="relative">
                <Icon className="h-5.5 w-5.5" strokeWidth={isActive ? 2.5 : 2} />
                {item.badge ? (
                  <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                    {item.badge}
                  </span>
                ) : null}
              </span>
              <span className="text-[11px] font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
