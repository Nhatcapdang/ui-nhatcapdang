import { createMDX } from "fumadocs-mdx/next"
import type { NextConfig } from "next"

const markdownAccept = [
  {
    type: "header" as const,
    key: "accept",
    value: ".*text/(markdown|x-markdown).*",
  },
]

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/r/:name.json",
        destination: "/r/:name",
      },
      {
        source: "/:lang/docs.md",
        destination: "/:lang/llms.mdx/docs.md",
      },
      {
        source: "/:lang/docs/:path*.md",
        destination: "/:lang/llms.mdx/docs/:path*.md",
      },
      {
        source: "/:lang/docs",
        has: markdownAccept,
        destination: "/:lang/llms.mdx/docs.md",
      },
      {
        source: "/:lang/docs/:path*",
        has: markdownAccept,
        destination: "/:lang/llms.mdx/docs/:path*.md",
      },
      {
        source: "/:lang/:path*.txt",
        destination: "/:lang/llms.mdx/:path*.txt",
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.microlink.io",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
}

const withMDX = createMDX()

export default withMDX(nextConfig)
