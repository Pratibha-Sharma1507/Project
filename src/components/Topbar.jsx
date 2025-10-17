import React from 'react'

export function Topbar() {
  return (
    <header className="h-14 flex items-center justify-between px-3 sm:px-4 lg:px-6 border-b border-outline/60 bg-neutral-950/60 glass sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <button className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-md border border-outline/60 text-neutral-300">≡</button>
        <div className="hidden sm:flex items-center gap-2 text-neutral-400 text-sm">
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <select className="hidden md:block bg-neutral-900 border border-outline/60 rounded-md px-2 py-1.5 text-xs text-neutral-300">
          <option>Portrait</option>
          <option>Landscape</option>
        </select>
        <select className="hidden md:block bg-neutral-900 border border-outline/60 rounded-md px-2 py-1.5 text-xs text-neutral-300">
          <option>System</option>
          <option>Dark</option>
          <option>Light</option>
        </select>
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-600" />
      </div>
    </header>
  )
}


