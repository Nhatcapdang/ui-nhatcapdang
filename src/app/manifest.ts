import type { MetadataRoute } from "next"

import myProfile from "@/my-profile.json"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: myProfile.name,
    short_name: myProfile.name,
    description: myProfile.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "200x172",
        type: "image/x-icon",
      },
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: myProfile.logo_icon,
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  }
}
