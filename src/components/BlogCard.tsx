import Link from 'next/link'

import { type ArticleWithSlug } from '@/lib/articles'
import { getCategory } from '@/lib/categories'
import { formatDate } from '@/lib/formatDate'

// 카테고리별 썸네일 색/이니셜 — 이미지 없이도 카드가 비어 보이지 않게 한다.
const thumbClass: Record<string, string> = {
  vat: 'from-teal-500/20 to-teal-500/5 text-teal-700 dark:text-teal-300',
  withholding:
    'from-sky-500/20 to-sky-500/5 text-sky-700 dark:text-sky-300',
  'income-tax':
    'from-amber-500/20 to-amber-500/5 text-amber-700 dark:text-amber-300',
  'corporate-tax':
    'from-violet-500/20 to-violet-500/5 text-violet-700 dark:text-violet-300',
  startup:
    'from-rose-500/20 to-rose-500/5 text-rose-700 dark:text-rose-300',
}

export function BlogCard({ article }: { article: ArticleWithSlug }) {
  let category = getCategory(article.category)

  return (
    <article className="group relative flex flex-col">
      <div
        className={`flex aspect-[16/9] items-center justify-center rounded-2xl bg-linear-to-br text-2xl font-semibold tracking-tight ${thumbClass[article.category] ?? 'from-zinc-500/20 to-zinc-500/5 text-zinc-700'}`}
        aria-hidden="true"
      >
        {category?.name}
      </div>
      <time
        dateTime={article.date}
        className="mt-4 text-sm text-zinc-400 dark:text-zinc-500"
      >
        {formatDate(article.date)}
      </time>
      <h2 className="mt-2 text-lg font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
        <Link href={`/blog/${article.slug}`}>
          <span className="absolute inset-0 z-10 rounded-2xl" />
          {article.title}
        </Link>
      </h2>
      <p className="mt-2 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">
        {article.description}
      </p>
      {category && (
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={`/blog/category/${category.slug}`}
            className="relative z-20 rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 transition hover:bg-teal-50 hover:text-teal-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-teal-900/40 dark:hover:text-teal-300"
          >
            {category.name}
          </Link>
        </div>
      )}
    </article>
  )
}
