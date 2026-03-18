import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { motion } from "framer-motion"
import confetti from "canvas-confetti"
import { useSubmitRsvp } from "@workspace/api-client-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { PartyPopper, CheckCircle2, AlertCircle } from "lucide-react"

const rsvpSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  attending: z.enum(["yes", "no"], { required_error: "Please let us know if you can make it" }),
  guestCount: z.coerce.number().min(1, "Must be at least 1").optional(),
  dietaryRequirements: z.string().optional(),
})

type RsvpFormValues = z.infer<typeof rsvpSchema>

export default function Rsvp() {
  const [submitted, setSubmitted] = useState(false)
  const { mutate, isPending, error } = useSubmitRsvp()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RsvpFormValues>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      attending: "yes",
      guestCount: 1,
    },
  })

  const isAttending = watch("attending") === "yes"

  const onSubmit = (data: RsvpFormValues) => {
    const payload = {
      name: data.name,
      attending: data.attending === "yes",
      guestCount: data.attending === "yes" ? data.guestCount : undefined,
      dietaryRequirements: data.attending === "yes" ? data.dietaryRequirements : undefined,
    }

    mutate(
      { data: payload },
      {
        onSuccess: () => {
          setSubmitted(true)
          if (data.attending === "yes") {
            triggerConfetti()
          }
        },
      }
    )
  }

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff00ff', '#00ffff', '#ffd700']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff00ff', '#00ffff', '#ffd700']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full"
        >
          <Card className="text-center bg-black/60 border-primary/50 box-neon-pink">
            <CardContent className="pt-12 pb-12 flex flex-col items-center">
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl font-display text-white mb-4">Right On!</h2>
              <p className="text-lg text-muted-foreground mb-8">
                {isAttending 
                  ? "Your RSVP has been saved. We can't wait to see you there! Don't forget your sparkles." 
                  : "We're bummed you can't make it, but we've got your RSVP. We'll miss you!"}
              </p>
              <Button onClick={() => setSubmitted(false)} variant="outline">
                Submit Another RSVP
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4 relative z-10">
      
      <div className="text-center mb-10">
        <PartyPopper className="w-12 h-12 text-primary mx-auto mb-4 animate-bounce" />
        <h1 className="text-4xl md:text-6xl font-display text-white mb-4">YOU'RE INVITED</h1>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-black/60 backdrop-blur-xl border-t-primary/50 border-b-secondary/50 border-l-primary/30 border-r-secondary/30">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-white">Guest Details</CardTitle>
            <CardDescription className="text-center text-muted-foreground">Fill out the form below to confirm your attendance.</CardDescription>
          </CardHeader>
          <CardContent>
            
            {error && (
              <div className="mb-6 p-4 bg-destructive/20 border border-destructive rounded-md flex items-start gap-3 text-destructive-foreground">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <p className="text-sm">Something went wrong saving your RSVP. Please try again.</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              
              <div className="space-y-2">
                <Label htmlFor="name">Full Name <span className="text-primary">*</span></Label>
                <Input id="name" placeholder="Marty McFly" {...register("name")} />
                {errors.name && <p className="text-destructive text-xs font-semibold">{errors.name.message}</p>}
              </div>

              <div className="pt-4 pb-2 border-y border-white/10 my-6">
                <Label className="block mb-4 text-base">Will you be attending? <span className="text-primary">*</span></Label>
                <div className="flex gap-4">
                  <label className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${watch('attending') === 'yes' ? 'bg-primary/20 border-primary box-neon-pink' : 'bg-black/40 border-border hover:border-primary/50'}`}>
                    <input type="radio" value="yes" className="sr-only" {...register("attending")} />
                    <span className="font-display text-xl text-white">HECK YES!</span>
                    <span className="text-xs text-muted-foreground mt-1">I'll be there</span>
                  </label>
                  
                  <label className={`flex-1 flex flex-col items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${watch('attending') === 'no' ? 'bg-muted border-muted-foreground' : 'bg-black/40 border-border hover:border-muted-foreground'}`}>
                    <input type="radio" value="no" className="sr-only" {...register("attending")} />
                    <span className="font-display text-xl text-white">BUMMER</span>
                    <span className="text-xs text-muted-foreground mt-1">Sorry I can't make it</span>
                  </label>
                </div>
                {errors.attending && <p className="text-destructive text-xs font-semibold mt-2">{errors.attending.message}</p>}
              </div>

              {/* Conditional Fields if attending */}
              {isAttending && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="space-y-6 overflow-hidden"
                >
                  <div className="space-y-2">
                    <Label htmlFor="guestCount">Number of Guests (including yourself)</Label>
                    <Input id="guestCount" type="number" min="1" {...register("guestCount")} />
                    {errors.guestCount && <p className="text-destructive text-xs font-semibold">{errors.guestCount.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dietaryRequirements">Dietary Requirements</Label>
                    <Input id="dietaryRequirements" placeholder="Vegetarian, gluten-free, etc." {...register("dietaryRequirements")} />
                  </div>
                </motion.div>
              )}

              <Button type="submit" size="lg" className="w-full mt-8" disabled={isPending}>
                {isPending ? "SENDING..." : "SUBMIT RSVP"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
