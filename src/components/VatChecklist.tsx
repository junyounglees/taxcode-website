import { checklistFor } from '@/lib/vatChecklist'

export function VatChecklist({ taxType }: { taxType?: string }) {
  const sections = checklistFor(taxType)
  return (
    <div className="space-y-8">
      {sections.map((section) => (
        <section key={section.title}>
          <h2 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">
            {section.title}
          </h2>
          <ul className="mt-3 space-y-2">
            {section.items.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-400"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 flex-none rounded border border-zinc-300 dark:border-zinc-600"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-xs text-zinc-500 dark:text-zinc-500">
        업종에 따라 더 필요한 자료가 있으면 상담 때 따로 안내드립니다.
      </p>
    </div>
  )
}
