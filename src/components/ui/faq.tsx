"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./accordion"

const questions = [
  {
    value: "what",
    question: "What is this library?",
    answer:
      "An open-source library of UI blocks. Built with React, Tailwind and shadcn/ui. Copy a component and paste it into your project.",
  },
  {
    value: "ready",
    question: "Are the components production-ready?",
    answer:
      "Yes. They are copy-paste React components built with shadcn/ui and Tailwind CSS: open source, accessible, and production-ready.",
  },
  {
    value: "count",
    question: "How many components are there?",
    answer:
      "More than 100. The cards on this page are placeholders until each component is published.",
  },
  {
    value: "start",
    question: "Where do I browse components?",
    answer:
      "Open the docs. Buttons and texts are published now. The rest of the catalog links there until its page is ready.",
  },
  {
    value: "install",
    question: "Do I need to install a package?",
    answer:
      "No runtime package. Copy the component source into a React project that already uses Tailwind CSS and shadcn/ui.",
  },
  {
    value: "support",
    question: "How can I support the project?",
    answer:
      "Buy me a coffee. The link leaves this site and opens Buy Me a Coffee in a new tab.",
  },
]

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-20 border-t"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <div>
          <h2 id="faq-heading" className="text-3xl font-medium tracking-tight">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            What the library is, how to use a block, and how to support the
            work.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Accordion className="group rounded-xl border bg-card/40 px-4">
            {questions.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium outline-none hover:no-underline focus-visible:ring-3 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
