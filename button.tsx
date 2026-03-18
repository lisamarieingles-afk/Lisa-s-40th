import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    
    const variants = {
      primary: "bg-primary text-primary-foreground border-primary box-neon-pink hover:bg-primary/90",
      secondary: "bg-secondary text-secondary-foreground border-secondary box-neon-cyan hover:bg-secondary/90",
      accent: "bg-accent text-accent-foreground border-accent hover:bg-accent/90",
      outline: "bg-transparent border-primary text-primary box-neon-pink hover:bg-primary/10",
      ghost: "bg-transparent border-transparent text-foreground hover:bg-white/10 hover:text-white"
    }

    const sizes = {
      sm: "h-9 px-4 text-sm",
      md: "h-12 px-6 text-base",
      lg: "h-14 px-8 text-lg font-bold uppercase tracking-wider"
    }

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-md border-2 font-display transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-95",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
