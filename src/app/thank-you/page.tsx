import { type Metadata } from 'next'

import { SimpleLayout } from '@/components/SimpleLayout'

export const metadata: Metadata = {
  title: '상담 신청 완료',
  description: '상담 신청이 접수되었습니다.',
}

export default function ThankYou() {
  return (
    <SimpleLayout
      title="상담 신청이 접수되었습니다."
      intro="24시간 내에 연락드리겠습니다. 급한 문의는 전화로 부탁드립니다."
    />
  )
}
