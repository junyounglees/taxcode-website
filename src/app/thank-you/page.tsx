import { type Metadata } from 'next'

import { SimpleLayout } from '@/components/SimpleLayout'
import { VatChecklist } from '@/components/VatChecklist'
import { VAT_DEADLINE_LABEL } from '@/lib/vatChecklist'

export const metadata: Metadata = {
  title: '상담 신청 완료',
  description: '상담 신청이 접수되었습니다.',
  robots: { index: false },
}

export default async function ThankYou({
  searchParams,
}: {
  searchParams: Promise<{ t?: string }>
}) {
  const { t } = await searchParams
  return (
    <SimpleLayout
      title="상담 신청이 접수되었습니다."
      intro={`남겨 주신 연락처로 세무사가 직접 연락드리겠습니다. 희망 상담일을 적어 주셨다면 그 일정에 맞춰 연락드립니다. 부가세 신고 기한은 ${VAT_DEADLINE_LABEL}입니다. 아래 자료를 미리 모아 두시면 상담과 신고가 빨라집니다.`}
    >
      <VatChecklist taxType={t} />
    </SimpleLayout>
  )
}
