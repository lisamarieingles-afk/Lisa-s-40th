import { motion } from "framer-motion"
import { MapPin, Beer, ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function Venue() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 relative z-10">

      <div className="text-center mb-10">
        <MapPin className="w-12 h-12 text-neon-pink mx-auto mb-4" />
        <h1 className="text-4xl md:text-6xl font-display text-white mb-4">THE VENUE</h1>
        <p className="text-neon-cyan font-display tracking-widest uppercase text-sm">Where the party's at</p>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        {/* Venue Info Card */}
        <Card className="bg-black/60 border-white/10">
          <CardContent className="pt-8 pb-8 flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-full bg-neon-pink/10 border border-neon-pink/30 flex items-center justify-center">
              <Beer className="w-8 h-8 text-neon-pink" />
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-display text-white mb-1">The Greenroof Hotel</h2>
              <p className="text-neon-cyan font-display tracking-wider mb-2">Beer Garden</p>
              <p className="text-muted-foreground mb-4">Hamilton NSW, Australia</p>
              <a
                href="https://www.google.com/maps/search/The+Greenroof+Hotel+Hamilton+NSW"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-neon-pink hover:text-neon-cyan transition-colors duration-300"
              >
                <ExternalLink className="w-4 h-4" />
                Open in Google Maps
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Map Embed */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card className="bg-black/60 border-white/10 overflow-hidden">
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                title="The Greenroof Hotel, Hamilton NSW"
                src="https://maps.google.com/maps?q=The+Greenroof+Hotel+Hamilton+NSW+Australia&output=embed&z=16"
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Card>
        </motion.div>


      </motion.div>
    </div>
  )
}
