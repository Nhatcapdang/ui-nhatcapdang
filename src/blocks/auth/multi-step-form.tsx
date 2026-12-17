"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import * as React from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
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
  type StepperProps,
} from "@/components/ui/stepper"
import { Textarea } from "@/components/ui/textarea"

const formSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.email("Please enter a valid email address"),
  bio: z.string().min(10, "Bio must be at least 10 characters"),
  company: z.string().min(2, "Company name must be at least 2 characters"),
  website: z.url("Please enter a valid URL").optional().or(z.literal("")),
})

type FormSchema = z.infer<typeof formSchema>

const steps = [
  {
    value: "personal",
    title: "Personal Details",
    description: "Enter your basic information",
    fields: ["firstName", "lastName", "email"] as const,
  },
  {
    value: "about",
    title: "About You",
    description: "Tell us more about yourself",
    fields: ["bio"] as const,
  },
  {
    value: "professional",
    title: "Professional Info",
    description: "Add your professional details",
    fields: ["company", "website"] as const,
  },
]

export function StepperFormDemo() {
  const [step, setStep] = React.useState("personal")

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      bio: "",
      company: "",
      website: "",
    },
  })

  const stepIndex = steps.findIndex((s) => s.value === step)

  const onValidate: NonNullable<StepperProps["onValidate"]> = React.useCallback(
    async (_value, direction) => {
      if (direction === "prev") return true

      const stepData = steps.find((s) => s.value === step)
      if (!stepData) return true

      const isValid = await form.trigger(stepData.fields)

      if (!isValid) {
        toast.info("Please complete all required fields to continue")
      }

      return isValid
    },
    [form, step]
  )

  const onSubmit = React.useCallback((input: FormSchema) => {
    toast.success(
      <pre className="w-full">{JSON.stringify(input, null, 2)}</pre>
    )
  }, [])

  return (
    <div className="not-prose w-full">
      <div className="w-full rounded-xl bg-card text-card-foreground ring-1 ring-foreground/10">
        <div className="border-b px-6 py-6 sm:px-8">
          <h2 className="font-heading text-2xl font-medium tracking-tight">
            Create your account
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
            Three steps. You can go back and change anything before you sign in.
          </p>
        </div>
        <Form
          className="px-6 py-6 sm:px-8"
          form={form}
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <Stepper
            className="w-full flex-col gap-8 lg:flex-row lg:items-start"
            onValidate={onValidate}
            onValueChange={setStep}
            orientation="vertical"
            value={step}
          >
            <StepperList className="w-full shrink-0 gap-1 lg:w-56">
              {steps.map((item) => (
                <StepperItem
                  className="w-full flex-none"
                  key={item.value}
                  value={item.value}
                >
                  <StepperTrigger className="w-full justify-start rounded-lg px-2 py-2 data-[state=active]:bg-muted">
                    <StepperIndicator />
                    <div className="flex min-w-0 flex-col gap-px">
                      <StepperTitle>{item.title}</StepperTitle>
                      <StepperDescription>
                        {item.description}
                      </StepperDescription>
                    </div>
                  </StepperTrigger>
                  <StepperSeparator className="hidden" />
                </StepperItem>
              ))}
            </StepperList>
            <div className="flex min-w-0 flex-1 flex-col">
              <StepperContent value="personal">
                <div className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First name</FormLabel>
                          <FormControl>
                            <Input
                              autoComplete="given-name"
                              placeholder="John"
                              type="text"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last name</FormLabel>
                          <FormControl>
                            <Input
                              autoComplete="family-name"
                              placeholder="Doe"
                              type="text"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input
                            autoComplete="email"
                            placeholder="john.doe@example.com"
                            type="email"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          We use this address to sign you in.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </StepperContent>
              <StepperContent value="about">
                <FormField
                  control={form.control}
                  name="bio"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bio</FormLabel>
                      <FormControl>
                        <Textarea
                          className="min-h-30"
                          placeholder="Tell us about yourself..."
                          {...field}
                        />
                      </FormControl>
                      <FormDescription>
                        Write a brief description about yourself.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </StepperContent>
              <StepperContent value="professional">
                <div className="flex flex-col gap-4">
                  <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company</FormLabel>
                        <FormControl>
                          <Input
                            autoComplete="organization"
                            placeholder="Acme Inc."
                            type="text"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="website"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Website</FormLabel>
                        <FormControl>
                          <Input
                            autoComplete="url"
                            placeholder="https://example.com"
                            type="url"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Optional: Your personal or company website.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </StepperContent>
              <div className="mt-8 flex items-center justify-between gap-3 border-t pt-4">
                <StepperPrev
                  render={(props) => (
                    <Button size="lg" variant="outline" {...props}>
                      Back
                    </Button>
                  )}
                />
                <p className="text-sm text-muted-foreground">
                  Step {stepIndex + 1} of {steps.length}
                </p>
                {stepIndex === steps.length - 1 ? (
                  <Button size="lg" type="submit">
                    Create account
                  </Button>
                ) : (
                  <StepperNext
                    render={(props) => (
                      <Button size="lg" {...props}>
                        Continue
                      </Button>
                    )}
                  />
                )}
              </div>
            </div>
          </Stepper>
        </Form>
      </div>
    </div>
  )
}
