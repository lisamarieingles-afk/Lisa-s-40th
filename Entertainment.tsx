import { motion } from "framer-motion"
import { Mic2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function Entertainment() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 relative z-10">

      <div className="text-center mb-10">
        <Mic2 className="w-12 h-12 text-neon-pink mx-auto mb-4" />
        <h1 className="text-4xl md:text-6xl font-display text-white mb-4">THE ENTERTAINMENT</h1>
        <p className="text-neon-cyan font-display tracking-widest uppercase text-sm">Live on the night</p>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-black/60 border-white/10">
          <CardContent className="pt-8 pb-8 space-y-5">
            <p className="text-muted-foreground text-lg leading-relaxed">
              Taking the stage are two absolute legends: <span className="text-neon-pink font-semibold">Paige</span> (from Misbehave) and <span className="text-neon-cyan font-semibold">Jake</span> (from Aubrey). Together they'll be bringing the soundtrack to the night with big vocals, crowd favourites, and all the sing-along classics you forgot you knew every word to.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Expect spontaneous singalongs, hands-in-the-air moments, and a dance floor that fills up fast. If you love a good chorus, a cheeky request, or a reason to bust out your best moves, you're in exactly the right place.
            </p>
            <p className="text-white font-display text-lg tracking-wide text-center pt-2">
              Warm up those vocal cords and your dancing shoes…{" "}
              <span className="text-neon-pink">it's going to be a big one!</span>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
