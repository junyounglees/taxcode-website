import { type Metadata } from 'next'

import { SimpleLayout } from '@/components/SimpleLayout'
import { VatChecklist } from '@/components/VatChecklist'
import { VAT_DEADLINE_LABEL } from '@/lib/vatChecklist'

export const metadata: Metadata = {
  title: '1월 부가세 신고 준비 자료',
  description: '1월 부가가치세 확정신고 전에 모아 둘 자료 목록입니다.',
}

export default async function VatChecklistPage({
  searchParams,
}: {
  searchParams: Promise<{ t?: string }>
}) {
  const { t } = await searchParams
  return (
    <SimpleLayout
      title="1월 부가세 신고 준비 자료"
      intro={`신고 기한은 ${VAT_DEADLINE_LABEL}입니다. 아래 자료를 모아 두시면 신고 준비가 빨라집니다.`}
    >
      <VatChecklist taxType={t} />
    </SimpleLayout>
  )
}
