import { cn } from "@/lib/utils"

interface CohortLogoProps {
  className?: string
  height?: number
}

export function CohortLogo({ className, height = 28 }: CohortLogoProps) {
  // Aspect ratio based on Newsreader Bold "Cohort" text (~3.6:1)
  const width = Math.round(height * 3.6)

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 130 36"
      width={width}
      height={height}
      className={cn("fill-current", className)}
      aria-label="Cohort"
      role="img"
    >
      <text
        x="0"
        y="28"
        fontFamily="'Newsreader', Georgia, serif"
        fontWeight="700"
        fontSize="32"
        letterSpacing="-0.02em"
      >
        Cohort
      </text>
    </svg>
  )
}
