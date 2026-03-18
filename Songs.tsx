import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion } from "framer-motion"
import { useSubmitSongRequest, useListSongRequests } from "@workspace/api-client-react"
import { useQueryClient } from "@tanstack/react-query"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Disc, Music, User, HeadphonesIcon, Loader2 } from "lucide-react"
import { DiscoBall } from "@/components/DiscoBall"

const songSchema = z.object({
  songTitle: z.string().min(1, "Please enter a song title"),
  artist: z.string().min(1, "Please enter an artist name"),
  requestedBy: z.string().optional(),
})

type SongFormValues = z.infer<typeof songSchema>

export default function Songs() {
  const queryClient = useQueryClient()
  const { mutate, isPending, isSuccess, reset: resetMutation } = useSubmitSongRequest()
  
  const { data: songs, isLoading } = useListSongRequests()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SongFormValues>({
    resolver: zodResolver(songSchema),
  })

  const onSubmit = (data: SongFormValues) => {
    mutate(
      { data },
      {
        onSuccess: () => {
          reset()
          queryClient.invalidateQueries({ queryKey: [`/api/songs`] })
          setTimeout(() => resetMutation(), 3000)
        }
      }
    )
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 relative z-10">
      
      <div className="text-center mb-12">
        <div className="flex justify-center">
          <DiscoBall size={100} />
        </div>
        <h1 className="text-4xl md:text-6xl font-display text-white mb-4">MUSIC REQUESTS</h1>
        <p className="text-neon-cyan font-display tracking-widest uppercase text-lg">Build the ultimate playlist</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Request Form */}
        <div className="lg:col-span-2">
          <Card className="bg-black/60 backdrop-blur-xl border-secondary/50 sticky top-24">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <HeadphonesIcon className="w-6 h-6 text-secondary" />
                Drop a Track
              </CardTitle>
              <CardDescription>
                What song will get you on the dance floor?
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                
                <div className="space-y-2">
                  <Label htmlFor="songTitle">Song Title <span className="text-primary">*</span></Label>
                  <div className="relative">
                    <Music className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                    <Input id="songTitle" placeholder="e.g. I Wanna Dance With Somebody" className="pl-10" {...register("songTitle")} />
                  </div>
                  {errors.songTitle && <p className="text-destructive text-xs font-semibold">{errors.songTitle.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="artist">Artist <span className="text-primary">*</span></Label>
                  <div className="relative">
                    <Disc className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                    <Input id="artist" placeholder="e.g. Whitney Houston" className="pl-10" {...register("artist")} />
                  </div>
                  {errors.artist && <p className="text-destructive text-xs font-semibold">{errors.artist.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="requestedBy">Your Name (Optional)</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 w-5 h-5 text-muted-foreground" />
                    <Input id="requestedBy" placeholder="Who's asking?" className="pl-10" {...register("requestedBy")} />
                  </div>
                </div>

                <Button type="submit" variant="secondary" size="lg" className="w-full mt-4" disabled={isPending}>
                  {isPending ? "ADDING..." : isSuccess ? "ADDED! 🎵" : "Music Requests"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Playlist / List of requests */}
        <div className="lg:col-span-3">
          <Card className="bg-black/40 border-white/10 min-h-[500px]">
            <CardHeader>
              <CardTitle className="text-xl text-white font-display tracking-widest border-b border-white/10 pb-4">
                RECENT REQUESTS
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                  <Loader2 className="w-8 h-8 animate-spin mb-4 text-secondary" />
                  <p className="font-display tracking-widest uppercase">Loading Tape...</p>
                </div>
              ) : !songs || songs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <Disc className="w-16 h-16 text-white/10 mb-4" />
                  <p className="text-lg text-muted-foreground font-light">The playlist is empty.</p>
                  <p className="text-neon-pink font-display mt-2">Be the first to request a song!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {songs.map((song, i) => (
                    <motion.div 
                      key={song.id || i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center p-4 rounded-xl bg-white/5 border border-white/10 hover:border-secondary/50 hover:bg-white/10 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center mr-4 shrink-0">
                        <Music className="w-5 h-5 text-secondary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-lg font-bold text-white truncate">
                          {song.songTitle}
                        </h4>
                        <p className="text-sm text-muted-foreground truncate">
                          {song.artist ? `by ${song.artist}` : 'Unknown Artist'}
                        </p>
                      </div>
                      {song.requestedBy && (
                        <div className="text-right ml-4 shrink-0">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Requested by</p>
                          <p className="text-sm font-display text-neon-pink">{song.requestedBy}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  )
}
