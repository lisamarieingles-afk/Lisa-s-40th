import { useListRsvps, useListSongRequests } from "@workspace/api-client-react"
import { motion } from "framer-motion"
import { Users, Music, CheckCircle2, XCircle, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export default function Admin() {
  const { data: rsvps, isLoading: rsvpsLoading } = useListRsvps()
  const { data: songs, isLoading: songsLoading } = useListSongRequests()

  const attending = rsvps?.filter((r) => r.attending) ?? []
  const notAttending = rsvps?.filter((r) => !r.attending) ?? []
  const totalGuests = attending.reduce((sum, r) => sum + (r.guestCount ?? 1), 0)

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 relative z-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-display text-white mb-2">ADMIN PANEL</h1>
        <p className="text-neon-cyan font-display tracking-widest uppercase text-sm">Lisa's 40th — Response Overview</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Total RSVPs", value: rsvps?.length ?? 0, icon: Users, color: "text-neon-pink" },
          { label: "Attending", value: attending.length, icon: CheckCircle2, color: "text-green-400" },
          { label: "Not Attending", value: notAttending.length, icon: XCircle, color: "text-red-400" },
          { label: "Total Guests", value: totalGuests, icon: Clock, color: "text-neon-cyan" },
        ].map(({ label, value, icon: Icon, color }) => (
          <motion.div
            key={label}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <Card className="bg-black/60 border-white/10 text-center">
              <CardContent className="pt-6 pb-4">
                <Icon className={`w-8 h-8 mx-auto mb-2 ${color}`} />
                <p className={`text-3xl font-display font-bold ${color}`}>{value}</p>
                <p className="text-xs text-muted-foreground mt-1 tracking-wider uppercase">{label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* RSVPs Table */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-10"
      >
        <Card className="bg-black/60 border-white/10">
          <CardHeader>
            <CardTitle className="text-white font-display flex items-center gap-2">
              <Users className="w-5 h-5 text-neon-pink" />
              RSVPs ({rsvps?.length ?? 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {rsvpsLoading ? (
              <p className="text-muted-foreground text-center py-8">Loading...</p>
            ) : !rsvps?.length ? (
              <p className="text-muted-foreground text-center py-8">No RSVPs yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-left">
                      <th className="pb-3 pr-4 text-neon-cyan font-display tracking-wider uppercase text-xs">Name</th>
                      <th className="pb-3 pr-4 text-neon-cyan font-display tracking-wider uppercase text-xs">Status</th>
                      <th className="pb-3 pr-4 text-neon-cyan font-display tracking-wider uppercase text-xs">Guests</th>
                      <th className="pb-3 pr-4 text-neon-cyan font-display tracking-wider uppercase text-xs">Email</th>
                      <th className="pb-3 pr-4 text-neon-cyan font-display tracking-wider uppercase text-xs">Dietary</th>
                      <th className="pb-3 pr-4 text-neon-cyan font-display tracking-wider uppercase text-xs">Message</th>
                      <th className="pb-3 text-neon-cyan font-display tracking-wider uppercase text-xs">Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rsvps.map((rsvp, i) => (
                      <tr
                        key={rsvp.id}
                        className={`border-b border-white/5 ${i % 2 === 0 ? "bg-white/2" : ""}`}
                      >
                        <td className="py-3 pr-4 text-white font-semibold">{rsvp.name}</td>
                        <td className="py-3 pr-4">
                          {rsvp.attending ? (
                            <span className="flex items-center gap-1 text-green-400 font-display text-xs uppercase tracking-wider">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Attending
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-red-400 font-display text-xs uppercase tracking-wider">
                              <XCircle className="w-3.5 h-3.5" /> Declined
                            </span>
                          )}
                        </td>
                        <td className="py-3 pr-4 text-muted-foreground">{rsvp.attending ? (rsvp.guestCount ?? 1) : "—"}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{rsvp.email ?? "—"}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{rsvp.dietaryRequirements ?? "—"}</td>
                        <td className="py-3 pr-4 text-muted-foreground max-w-[200px] truncate" title={rsvp.message ?? ""}>{rsvp.message ?? "—"}</td>
                        <td className="py-3 text-muted-foreground text-xs whitespace-nowrap">{formatDate(rsvp.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Song Requests Table */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-black/60 border-white/10">
          <CardHeader>
            <CardTitle className="text-white font-display flex items-center gap-2">
              <Music className="w-5 h-5 text-neon-pink" />
              Song Requests ({songs?.length ?? 0})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {songsLoading ? (
              <p className="text-muted-foreground text-center py-8">Loading...</p>
            ) : !songs?.length ? (
              <p className="text-muted-foreground text-center py-8">No song requests yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-left">
                      <th className="pb-3 pr-4 text-neon-cyan font-display tracking-wider uppercase text-xs">Song</th>
                      <th className="pb-3 pr-4 text-neon-cyan font-display tracking-wider uppercase text-xs">Artist</th>
                      <th className="pb-3 pr-4 text-neon-cyan font-display tracking-wider uppercase text-xs">Requested By</th>
                      <th className="pb-3 text-neon-cyan font-display tracking-wider uppercase text-xs">Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {songs.map((song, i) => (
                      <tr
                        key={song.id}
                        className={`border-b border-white/5 ${i % 2 === 0 ? "bg-white/2" : ""}`}
                      >
                        <td className="py-3 pr-4 text-white font-semibold">{song.songTitle}</td>
                        <td className="py-3 pr-4 text-muted-foreground">{song.artist ?? "—"}</td>
                        <td className="py-3 pr-4 text-neon-pink">{song.requestedBy}</td>
                        <td className="py-3 text-muted-foreground text-xs whitespace-nowrap">{formatDate(song.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
