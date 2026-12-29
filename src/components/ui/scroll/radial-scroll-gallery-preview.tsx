"use client"

import { Badge } from "@/components/ui/badge"
import { useControls } from "@/components/ui/card-component/customize-ctx"
import { ArrowUpRightIcon } from "lucide-react"
import { motion } from "motion/react"
import { lazy } from "react"

const RadialScrollGallery = lazy(() =>
  import("./radial-scroll-gallery").then((mod) => ({
    default: mod.RadialScrollGallery,
  }))
)

const projects = [
  { id: 1, title: "Nebula", cat: "Art", img: "/images/karina-1.png" },
  { id: 2, title: "Decay", cat: "Photo", img: "/images/karina-2.jpg" },
  { id: 3, title: "Oceanic", cat: "Nature", img: "/images/karina-3.jpg" },
  { id: 4, title: "Neon", cat: "Tech", img: "/images/karina-4.jpg" },
  { id: 5, title: "Desert", cat: "Travel", img: "/images/karina-5.jpg" },
]

const controls = {
  visiblePercentage: {
    type: "slider" as const,
    label: "Visible",
    min: 30,
    max: 70,
    step: 5,
    defaultValue: 50,
    format: (value: number) => `${value}%`,
  },
  scrollDuration: {
    type: "slider" as const,
    label: "Scroll Duration",
    min: 1000,
    max: 4000,
    step: 100,
    defaultValue: 1400,
    format: (value: number) => `${value}ms`,
  },
}

export default function RadialScrollGalleryPreview() {
  const { visiblePercentage, scrollDuration } = useControls(controls)

  return (
    <motion.div
      className="h-[min(125cqw,20rem)] w-full in-data-[slot=example-preview]:h-full"
      layoutId="radial-scroll-gallery-preview"
    >
      <RadialScrollGallery
        contained
        baseRadius={150}
        mobileRadius={120}
        visiblePercentage={visiblePercentage}
        scrollDuration={scrollDuration}
      >
        {(hoveredIndex) =>
          projects.map((project, index) => {
            const isActive = hoveredIndex === index
            return (
              <div
                key={project.id}
                className="group relative h-36 w-24 overflow-hidden rounded-xl border bg-card shadow-lg"
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className={
                    "size-full object-cover transition-transform duration-700 ease-out " +
                    (isActive
                      ? "blur-0 scale-110"
                      : "scale-100 blur-[1px] grayscale-[30%]")
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-between p-2">
                  <div className="flex items-start justify-between">
                    <Badge
                      variant="secondary"
                      className="bg-background/80 px-1.5 py-0 text-[10px] backdrop-blur"
                    >
                      {project.cat}
                    </Badge>
                    <div
                      className={
                        "flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all duration-500 " +
                        (isActive
                          ? "rotate-0 opacity-100"
                          : "-rotate-45 opacity-0")
                      }
                    >
                      <ArrowUpRightIcon aria-hidden="true" className="size-3" />
                    </div>
                  </div>
                  <div
                    className={
                      "transition-transform duration-500 " +
                      (isActive ? "translate-y-0" : "translate-y-2")
                    }
                  >
                    <h3 className="text-sm leading-tight font-bold text-foreground">
                      {project.title}
                    </h3>
                    <div
                      className={
                        "mt-1 h-0.5 bg-primary transition-all duration-500 " +
                        (isActive ? "w-full opacity-100" : "w-0 opacity-0")
                      }
                    />
                  </div>
                </div>
              </div>
            )
          })
        }
      </RadialScrollGallery>
    </motion.div>
  )
}
