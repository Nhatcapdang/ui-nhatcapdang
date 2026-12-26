"use client"

import { Monitor, Moon, Sun } from "lucide-react"
import dynamic from "next/dynamic"
import { useEffect, useState } from "react"

import { Skeleton } from "./skeleton"

type FormState = "idle" | "loading" | "success"

type Theme = "light" | "dark" | "system"

type PopoverFormModule = typeof import("@/components/ui/popover-form")

const previewSkeleton = (
  <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
)

function loadPopoverForm() {
  return import("@/components/ui/popover-form")
}

function ColorThemeSwitcherExampleView({
  PopoverForm,
}: {
  PopoverForm: PopoverFormModule["PopoverForm"]
}) {
  const [theme, setTheme] = useState<Theme>("system")
  const [systemTheme, setSystemTheme] = useState<"light" | "dark">("light")
  const [open, setOpen] = useState(false)
  const themes: Theme[] = ["light", "dark", "system"]

  useEffect(() => {
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)")
    const updateSystemTheme = () => {
      setSystemTheme(systemPrefersDark.matches ? "dark" : "light")
    }

    updateSystemTheme()
    systemPrefersDark.addEventListener("change", updateSystemTheme)

    return () => {
      systemPrefersDark.removeEventListener("change", updateSystemTheme)
    }
  }, [])

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    if (theme === "system") {
      root.classList.add(systemTheme)
    } else {
      root.classList.add(theme)
    }
  }, [theme, systemTheme])

  return (
    <div className="flex w-full items-center justify-center">
      <PopoverForm
        showSuccess={false}
        title="Choose theme"
        open={open}
        setOpen={setOpen}
        width="200px"
        height="205px"
        showCloseButton={true}
        openChild={
          <div className="p-2">
            <h3 className="text-sm tracking-tight text-muted-foreground">
              Theme
            </h3>

            <div className="space-y-2 pt-2">
              {themes.map((t) => {
                const isSelected = theme === t
                const effectiveTheme = t === "system" ? systemTheme : t
                return (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`flex w-full items-center rounded-md px-3 py-2 text-sm ${
                      isSelected
                        ? `bg-primary ${
                            effectiveTheme === "light"
                              ? "text-white"
                              : "text-black"
                          }`
                        : `hover:bg-gray-100 hover:text-black dark:text-white dark:hover:bg-gray-800 dark:hover:text-white`
                    }`}
                  >
                    {t === "light" && <Sun className="mr-2 h-4 w-4" />}
                    {t === "dark" && <Moon className="mr-2 h-4 w-4" />}
                    {t === "system" && <Monitor className="mr-2 h-4 w-4" />}
                    <span className="capitalize">{t}</span>
                  </button>
                )
              })}
            </div>
          </div>
        }
      />
    </div>
  )
}

function ContactFormExampleView({
  PopoverForm,
  PopoverFormButton,
  PopoverFormCutOutLeftIcon,
  PopoverFormCutOutRightIcon,
  PopoverFormSeparator,
  PopoverFormSuccess,
}: PopoverFormModule) {
  const [formState, setFormState] = useState<FormState>("idle")
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  function submit() {
    setFormState("loading")
    setTimeout(() => {
      setFormState("success")
    }, 1500)

    setTimeout(() => {
      setOpen(false)
      setFormState("idle")
      setName("")
      setEmail("")
      setMessage("")
    }, 3300)
  }

  return (
    <div className="flex w-full items-center justify-center">
      <PopoverForm
        title="Click Here"
        open={open}
        setOpen={setOpen}
        width="364px"
        height="390px"
        showCloseButton={formState !== "success"}
        showSuccess={formState === "success"}
        openChild={
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!name || !email || !message) return
              submit()
            }}
            className="space-y-4"
          >
            <div className="px-4 pt-4">
              <label
                htmlFor="name"
                className="mb-1 block text-sm font-medium text-muted-foreground"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-md border bg-white px-3 py-2 shadow-sm focus:border-primary focus:ring-primary focus:outline-none dark:bg-black"
                required
              />
            </div>
            <div className="px-4">
              <label
                htmlFor="email"
                className="mb-1 block text-sm font-medium text-muted-foreground"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border bg-white px-3 py-2 shadow-sm focus:border-primary focus:ring-primary focus:outline-none dark:bg-black"
                required
              />
            </div>
            <div className="px-4">
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium text-muted-foreground"
              >
                Message
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-md border bg-white px-3 py-2 shadow-sm focus:border-primary focus:ring-primary focus:outline-none dark:bg-black"
                rows={3}
                required
              />
            </div>
            <div className="relative flex h-12 items-center px-[10px]">
              <PopoverFormSeparator />
              <div className="absolute top-0 left-0 -translate-x-[1.5px] -translate-y-1/2">
                <PopoverFormCutOutLeftIcon />
              </div>
              <div className="absolute top-0 right-0 translate-x-[1.5px] -translate-y-1/2 rotate-180">
                <PopoverFormCutOutRightIcon />
              </div>
              <PopoverFormButton
                loading={formState === "loading"}
                text="Submit"
              />
            </div>
          </form>
        }
        successChild={
          <PopoverFormSuccess
            title="Message Sent"
            description="Thank you for contacting us. We'll get back to you soon!"
          />
        }
      />
    </div>
  )
}

export const ColorThemeSwitcherExample = dynamic(
  () =>
    loadPopoverForm().then((mod) => {
      function ColorThemeSwitcherExample() {
        return <ColorThemeSwitcherExampleView PopoverForm={mod.PopoverForm} />
      }

      return ColorThemeSwitcherExample
    }),
  {
    loading: () => previewSkeleton,
  }
)

export const ContactFormExample = dynamic(
  () =>
    loadPopoverForm().then((mod) => {
      function ContactFormExample() {
        return <ContactFormExampleView {...mod} />
      }

      return ContactFormExample
    }),
  {
    loading: () => previewSkeleton,
  }
)

const PopoverFormPreviewDemo = dynamic(
  () =>
    loadPopoverForm().then((mod) => {
      function PopoverFormPreviewDemo() {
        return (
          <div className="grid grid-cols-1 grid-rows-2 gap-4">
            <ContactFormExampleView {...mod} />
            <ColorThemeSwitcherExampleView PopoverForm={mod.PopoverForm} />
          </div>
        )
      }

      return PopoverFormPreviewDemo
    }),
  {
    loading: () => previewSkeleton,
  }
)

export default function PopoverFormPreview() {
  return <PopoverFormPreviewDemo />
}
