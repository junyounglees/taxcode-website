import { type Metadata } from 'next'

import { BlogGrid } from '@/components/BlogGrid'
import { CategoryTabs } from '@/components/CategoryTabs'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getAllArticles } from '@/lib/articles'

export const metadata: Metadata = {
  title: '블로그',
  description:
    '사업자가 알아야 할 부가세·원천세·종합소득세·법인세 실무 정보를 정리합니다.',
}

export default async function BlogIndex() {
  let articles = await getAllArticles()

  return (
    <SimpleLayout
      title="세무 실무 블로그"
      intro="사업자가 알아야 할 부가세·원천세·종합소득세·법인세 실무 정보를 정리합니다."
    >
      <CategoryTabs />
      <BlogGrid articles={articles} />
    </SimpleLayout>
  )
}
