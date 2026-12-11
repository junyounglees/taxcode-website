'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { categories } from '@/lib/categories'

export function CategoryTabs() {
  let pathname = usePathname()
  let tabs = [
    { href: '/blog', name: '전체' },
    ...categories.map((c) => ({ href: `/blog/category/${c.slug}`, name: c.name })),
  ]

  return (
    <nav aria-label="블로그 카테고리" className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex gap-2 whitespace-nowrap border-b border-zinc-100 pb-4 dark:border-zinc-700/40">
        {tabs.map((tab) => {
          let isActive = pathname === tab.href
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={isActive ? 'page' : undefined}
                className={clsx(
                  'inline-block rounded-full px-4 py-1.5 text-sm font-medium transition',
                  isActive
                    ? 'bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700',
                )}
              >
                {tab.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
