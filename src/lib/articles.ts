import glob from 'fast-glob'

import { categories } from '@/lib/categories'

interface Article {
  title: string
  description: string
  author: string
  date: string
  /** `src/lib/categories.ts`의 slug */
  category: string
  tags?: string[]
}

export interface ArticleWithSlug extends Article {
  slug: string
}

async function importArticle(
  articleFilename: string,
): Promise<ArticleWithSlug> {
  let { article } = (await import(`../app/blog/${articleFilename}`)) as {
    default: React.ComponentType
    article: Article
  }

  if (!categories.some((c) => c.slug === article.category)) {
    throw new Error(
      `blog/${articleFilename}: 알 수 없는 category "${article.category}" (src/lib/categories.ts 참조)`,
    )
  }

  return {
    slug: articleFilename.replace(/(\/page)?\.mdx$/, ''),
    ...article,
  }
}

export async function getAllArticles() {
  let articleFilenames = await glob('*/page.mdx', {
    cwd: './src/app/blog',
  })

  let articles = await Promise.all(articleFilenames.map(importArticle))

  return articles.sort((a, z) => +new Date(z.date) - +new Date(a.date))
}

export async function getArticlesByCategory(category: string) {
  return (await getAllArticles()).filter((a) => a.category === category)
}
