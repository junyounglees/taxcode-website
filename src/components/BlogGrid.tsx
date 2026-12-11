'use client'

import { useState } from 'react'

import { BlogCard } from '@/components/BlogCard'
import { Button } from '@/components/Button'
import { type ArticleWithSlug } from '@/lib/articles'

const PAGE_SIZE = 9

export function BlogGrid({ articles }: { articles: ArticleWithSlug[] }) {
  let [shown, setShown] = useState(PAGE_SIZE)
  let pageCount = Math.max(1, Math.ceil(articles.length / PAGE_SIZE))
  let page = Math.min(pageCount, Math.ceil(shown / PAGE_SIZE))

  if (articles.length === 0) {
    return (
      <p className="mt-12 text-sm text-zinc-500 dark:text-zinc-400">
        아직 이 카테고리에 글이 없습니다.
      </p>
    )
  }

  return (
    <>
      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, shown).map((article) => (
          <BlogCard key={article.slug} article={article} />
        ))}
      </div>
      {shown < articles.length && (
        <div className="mt-16 flex flex-col items-center gap-3">
          <Button variant="secondary" onClick={() => setShown(shown + PAGE_SIZE)}>
            더 보기
          </Button>
          <span className="text-xs text-zinc-400">
            {page} / {pageCount}
          </span>
        </div>
      )}
    </>
  )
}
