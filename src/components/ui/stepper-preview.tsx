"use client"

import { Button } from "./button"
import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "./skeleton"

const steps = [
  { value: "account", title: "Account", description: "Name and email" },
  { value: "profile", title: "Profile", description: "A short bio" },
  { value: "review", title: "Review", description: "Confirm and create" },
]

const previewSkeleton = (
  <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
)

function loadStepper() {
  return import("@/components/ui/stepper")
}

export const StepperHorizontalDemo = dynamic(
  () =>
    loadStepper().then((mod) => {
      const {
        Stepper,
        StepperContent,
        StepperDescription,
        StepperIndicator,
        StepperItem,
        StepperList,
        StepperNext,
        StepperPrev,
        StepperSeparator,
        StepperTitle,
        StepperTrigger,
      } = mod

      function StepperHorizontalDemo() {
        return (
          <Stepper defaultValue="account" className="w-full px-10">
            <StepperList>
              {steps.map((step) => (
                <StepperItem key={step.value} value={step.value}>
                  <StepperTrigger>
                    <StepperIndicator />
                    <span className="flex flex-col">
                      <StepperTitle>{step.title}</StepperTitle>
                      <StepperDescription>
                        {step.description}
                      </StepperDescription>
                    </span>
                  </StepperTrigger>
                  <StepperSeparator />
                </StepperItem>
              ))}
            </StepperList>
            {steps.map((step) => (
              <StepperContent
                key={step.value}
                value={step.value}
                className="flex flex-col gap-4 rounded-lg border bg-card p-6 text-card-foreground"
              >
                <div className="flex flex-col gap-px">
                  <h4 className="font-semibold">{step.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                <p className="text-sm">
                  This is the content for {step.title}. You can add forms,
                  information, or any other content here.
                </p>
              </StepperContent>
            ))}
            <div className="flex justify-between">
              <StepperPrev
                render={(props) => (
                  <Button size="lg" variant="outline" {...props}>
                    Back
                  </Button>
                )}
              />
              <StepperNext
                render={(props) => (
                  <Button size="lg" {...props}>
                    Continue
                  </Button>
                )}
              />
            </div>
          </Stepper>
        )
      }

      return StepperHorizontalDemo
    }),
  {
    loading: () => previewSkeleton,
  }
)

export const StepperVerticalDemo = dynamic(
  () =>
    loadStepper().then((mod) => {
      const {
        Stepper,
        StepperContent,
        StepperDescription,
        StepperIndicator,
        StepperItem,
        StepperList,
        StepperSeparator,
        StepperTitle,
        StepperTrigger,
      } = mod

      function StepperVerticalDemo() {
        return (
          <Stepper defaultValue="account" orientation="vertical">
            <StepperList>
              {steps.map((step) => (
                <StepperItem key={step.value} value={step.value}>
                  <StepperTrigger className="not-last:pb-6">
                    <StepperIndicator />
                    <div className="flex flex-col gap-1">
                      <StepperTitle>{step.title}</StepperTitle>
                      <StepperDescription>
                        {step.description}
                      </StepperDescription>
                    </div>
                  </StepperTrigger>
                  <StepperSeparator className="absolute inset-y-0 top-5 left-3.5 -z-10 -order-1 h-full -translate-x-1/2" />
                </StepperItem>
              ))}
            </StepperList>
            {steps.map((step) => (
              <StepperContent
                key={step.value}
                value={step.value}
                className="flex flex-col gap-4 rounded-lg border bg-card p-6 text-card-foreground"
              >
                <div className="flex flex-col gap-px">
                  <h4 className="font-semibold">{step.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                <p className="text-sm">
                  This is the content for {step.title}. You can add forms,
                  information, or any other content here.
                </p>
              </StepperContent>
            ))}
          </Stepper>
        )
      }

      return StepperVerticalDemo
    }),
  {
    loading: () => previewSkeleton,
  }
)

const controls = {
  orientation: {
    type: "select" as const,
    options: ["Horizontal", "Vertical"] as const,
    label: "Orientation",
    defaultValue: "Horizontal",
  },
}

export function StepperPreview() {
  const { orientation } = useControls(controls)
  return (
    <>
      {orientation === "Horizontal" ? (
        <StepperHorizontalDemo />
      ) : (
        <StepperVerticalDemo />
      )}
    </>
  )
}
