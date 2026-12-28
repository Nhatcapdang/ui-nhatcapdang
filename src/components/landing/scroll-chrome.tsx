"use client"

import {
  ScrollProgress,
  ScrollProgressProvider,
} from "@animate-ui/react/primitives/scroll-progress"
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll/scroll-based-velocity"

const phrases = [
  "Open source",
  "MIT license",
  "Copy the source",
  "Own the code",
  "No runtime package",
  "Built with shadcn/ui",
]

export function ScrollChrome() {
  return (
    <ScrollProgressProvider global>
      <ScrollProgress
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-primary"
        mode="scaleX"
      />
    </ScrollProgressProvider>
  )
}

export function ScrollStrip() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y py-4">
      <ScrollVelocityContainer className="flex flex-col gap-2">
        <ScrollVelocityRow baseVelocity={8}>
          {phrases.map((phrase) => (
            <span
              key={phrase}
              className="px-6 text-2xl font-medium tracking-tight sm:text-3xl"
            >
              {phrase}
              <span className="ms-6 text-primary">/</span>
            </span>
          ))}
        </ScrollVelocityRow>
        <ScrollVelocityRow baseVelocity={8} direction={-1}>
          {phrases.map((phrase) => (
            <span
              key={`rev-${phrase}`}
              className="px-6 text-2xl font-medium tracking-tight text-muted-foreground sm:text-3xl"
            >
              {phrase}
              <span className="ms-6 text-primary">/</span>
            </span>
          ))}
        </ScrollVelocityRow>
      </ScrollVelocityContainer>
    </div>
  )
}
