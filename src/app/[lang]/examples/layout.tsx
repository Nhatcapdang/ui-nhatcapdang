export default function ExamplesLayout({
  children,
}: LayoutProps<"/[lang]/examples">) {
  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-background text-foreground">
      {children}
    </div>
  )
}
