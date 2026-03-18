import { Link, useLocation } from "wouter"
import { cn } from "@/lib/utils"
import { Music, Star, PartyPopper, MapPin, Mic2 } from "lucide-react"

export function Navbar() {
  const [location] = useLocation()

  const links = [
    { href: "/", label: "Info", icon: Star },
    { href: "/rsvp", label: "RSVP", icon: PartyPopper },
    { href: "/entertainment", label: "Entertainment", icon: Mic2 },
    { href: "/songs", label: "Music Requests", icon: Music },
    { href: "/venue", label: "Venue", icon: MapPin },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-display text-2xl font-bold text-white group-hover:text-neon-cyan transition-colors duration-300" style={{ textShadow: '0 0 8px rgba(255,100,200,0.8), 0 0 20px rgba(255,0,180,0.4)' }}>
              LISA'S 40TH
            </span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center space-x-1 sm:space-x-4">
            {links.map(({ href, label, icon: Icon }) => {
              const isActive = location === href
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md font-display text-sm sm:text-base transition-all duration-300",
                    isActive 
                      ? "text-neon-cyan bg-secondary/10 box-neon-cyan" 
                      : "text-muted-foreground hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon className={cn("w-4 h-4", isActive ? "animate-pulse" : "")} />
                  <span className="hidden sm:inline-block tracking-wider">{label}</span>
                </Link>
              )
            })}

          </div>
        </div>
      </div>
    </nav>
  )
}
