import { useState } from "react"
import { Link, useLocation } from "wouter"
import { motion } from "framer-motion"
import Countdown from "react-countdown"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, MapPin, Sparkles, Music, ShieldCheck, X } from "lucide-react"

export default function Home() {
  // May 30, 2026 6:30 PM Sydney (AEST = UTC+10)
  const partyDate = new Date("2026-05-30T18:30:00+10:00").getTime()

  const [showAdminModal, setShowAdminModal] = useState(false)
  const [passcode, setPasscode] = useState("")
  const [passcodeError, setPasscodeError] = useState(false)
  const [, navigate] = useLocation()

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (passcode === "2179") {
      setShowAdminModal(false)
      setPasscode("")
      setPasscodeError(false)
      navigate("/admin")
    } else {
      setPasscodeError(true)
      setPasscode("")
    }
  }

  // Custom renderer for countdown
  const countdownRenderer = ({ days, hours, minutes, seconds, completed }: any) => {
    if (completed) {
      return <div className="text-2xl font-display text-neon-pink animate-pulse">IT'S PARTY TIME!</div>
    } else {
      return (
        <div className="flex gap-3 md:gap-5 justify-center">
          {[
            { label: "Days", value: days },
            { label: "Hrs", value: hours },
            { label: "Mins", value: minutes },
            { label: "Secs", value: seconds },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="bg-black/40 backdrop-blur-md border border-secondary/50 rounded-lg w-14 md:w-20 h-14 md:h-20 flex items-center justify-center box-neon-cyan mb-1">
                <span className="text-xl md:text-3xl font-display text-neon-cyan font-bold">{String(item.value).padStart(2, '0')}</span>
              </div>
              <span className="text-xs font-display text-muted-foreground uppercase tracking-widest">{item.label}</span>
            </div>
          ))}
        </div>
      )
    }
  }

  return (
    <div className="flex flex-col items-center pb-20 overflow-hidden">
      
      {/* Countdown at top */}
      <section className="w-full pt-8 pb-2 flex flex-col items-center text-center">
        <p className="text-xs font-display text-muted-foreground uppercase tracking-widest mb-3">The Party Starts In</p>
        <Countdown date={partyDate} renderer={countdownRenderer} />
      </section>

      {/* Hero Section */}
      <section className="w-full pt-4 pb-4 md:pt-6 md:pb-6 flex flex-col items-center text-center relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 w-full max-w-lg mx-auto mb-12"
        >
          <img 
            src="/invitation.png" 
            alt="Lisa's 40th Birthday Invitation" 
            className="w-full h-auto rounded-xl shadow-2xl relative z-10"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1541086095944-f4b5412d3666?auto=format&fit=crop&q=80&w=800";
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/rsvp" className="w-full sm:w-auto">
            <Button size="lg" className="w-full">
              RSVP Now
              <Sparkles className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/songs" className="w-full sm:w-auto">
            <Button size="lg" variant="secondary" className="w-full">
              Request a Song
              <Music className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Details Section */}
      <section className="w-full max-w-5xl mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        
        <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
          <Card className="h-full bg-black/50 border-primary/30">
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4 box-neon-pink">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-display text-white mb-2 uppercase">When</h3>
              <p className="text-muted-foreground font-light text-lg">Saturday, May 30th</p>
              <p className="text-primary font-bold mt-1">6:30 PM</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
          <Card className="h-full bg-black/50 border-secondary/30">
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-4 box-neon-cyan">
                <MapPin className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-display text-white mb-2 uppercase">Where</h3>
              <p className="text-muted-foreground font-light text-lg">The Greenroof Hotel</p>
              <p className="text-secondary font-bold mt-1">71 Tudor St Hamilton</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300 }}>
          <Card className="h-full bg-black/50 border-accent/30">
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4" style={{ boxShadow: '0 0 15px #ffd700, inset 0 0 10px #ffd700' }}>
                <Sparkles className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-display text-white mb-2 uppercase">Dress Code</h3>
              <p className="text-muted-foreground font-light text-lg">Sparkle &amp; Shine!</p>
            </CardContent>
          </Card>
        </motion.div>

      </section>

      {/* Admin button at the bottom */}
      <div className="mt-24">
        <button
          onClick={() => { setShowAdminModal(true); setPasscodeError(false); setPasscode("") }}
          className="flex items-center gap-1 text-white/15 hover:text-white/35 transition-colors text-xs"
        >
          <ShieldCheck className="w-3 h-3" />
          <span>Admin</span>
        </button>
      </div>

      {/* Admin Passcode Modal */}
      {showAdminModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-black/90 border border-white/20 rounded-xl p-8 w-full max-w-sm mx-4 relative"
          >
            <button
              onClick={() => setShowAdminModal(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white/80 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <ShieldCheck className="w-8 h-8 text-neon-pink mx-auto mb-4" />
            <h2 className="text-xl font-display text-white text-center mb-6 uppercase tracking-widest">Admin Access</h2>
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <input
                type="password"
                value={passcode}
                onChange={(e) => { setPasscode(e.target.value); setPasscodeError(false) }}
                placeholder="Enter passcode"
                className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white text-center tracking-widest font-display focus:outline-none focus:border-neon-pink"
                autoFocus
              />
              {passcodeError && (
                <p className="text-red-400 text-xs text-center font-display tracking-wider">Incorrect passcode</p>
              )}
              <Button type="submit" className="w-full">Enter</Button>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  )
}
