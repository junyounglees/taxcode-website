import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { BlogGrid } from '@/components/BlogGrid'
import { CategoryTabs } from '@/components/CategoryTabs'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getArticlesByCategory } from '@/lib/articles'
import { categories, getCategory } from '@/lib/categories'

type Params = Promise<{ category: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Params
}): Promise<Metadata> {
  let category = getCategory((await params).category)
  if (!category) return {}
  return {
    title: `${category.name} | 블로그`,
    description: category.description,
  }
}

export default async function CategoryPage({ params }: { params: Params }) {
  let category = getCategory((await params).category)
  if (!category) notFound()

  let articles = await getArticlesByCategory(category.slug)

  return (
    <SimpleLayout title={category.name} intro={category.description}>
      <CategoryTabs />
      <BlogGrid articles={articles} />
    </SimpleLayout>
  )
}
