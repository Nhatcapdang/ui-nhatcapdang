export function getOgImageUrl(title: string, description?: string) {
  const params = new URLSearchParams({ title })

  if (description) {
    params.set("description", description)
  }

  return `/og?${params.toString()}`
}
