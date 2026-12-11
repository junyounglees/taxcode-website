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
      intro="남겨 주신 연락처로 세무사가 직접 연락드리겠습니다. 통화 가능한 시간을 적어 주셨다면 그 시간에 맞춰 연락드립니다."
    />
  )
}
