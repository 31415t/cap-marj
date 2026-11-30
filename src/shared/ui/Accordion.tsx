import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down.mjs'

export interface AccordionItem {
  question: string
  answer: string
}

export interface AccordionProps {
  items: AccordionItem[]
  className?: string
}

export function Accordion({ items, className = '' }: AccordionProps) {
  return (
    <div className={`divide-y divide-bordure border-y border-bordure ${className}`}>
      {items.map((item) => (
        <details key={item.question} className="group py-3">
          <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-encre">
            <span>{item.question}</span>
            <ChevronDown
              aria-hidden="true"
              className="shrink-0 w-5 h-5 text-encre-douce transition-transform duration-200 group-open:rotate-180"
              strokeWidth={1.5}
            />
          </summary>
          <p className="mt-2 text-encre-douce">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}