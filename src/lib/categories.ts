// 블로그 카테고리 정본. 글의 `category`는 반드시 여기 slug 중 하나여야 한다.
export interface Category {
  slug: string
  name: string
  description: string
}

export const categories: Category[] = [
  {
    slug: 'vat',
    name: '부가가치세',
    description: '부가세 신고·매입세액공제·세금계산서 실무',
  },
  {
    slug: 'withholding',
    name: '원천세·급여',
    description: '원천징수 신고, 급여·일용직·사업소득 지급명세서',
  },
  {
    slug: 'income-tax',
    name: '종합소득세',
    description: '개인사업자·프리랜서 종합소득세와 성실신고',
  },
  {
    slug: 'corporate-tax',
    name: '법인세',
    description: '법인 결산·세무조정·중간예납',
  },
  {
    slug: 'startup',
    name: '창업·사업자등록',
    description: '사업자등록, 간이·일반 과세유형, 창업 초기 세무',
  },
]

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}
