import { type Metadata } from 'next'

import { ConsultationForm } from '@/components/ConsultationForm'
import { Container } from '@/components/Container'
import { VatChecklist } from '@/components/VatChecklist'
import { VAT_DEADLINE_LABEL } from '@/lib/vatChecklist'

export const metadata: Metadata = {
  title: '1월 부가세 신고',
  description:
    '2026년 2기 일반과세자 확정신고와 간이과세자 연 신고는 2027년 1월 25일까지입니다. 전국 비대면으로 상담하고 신고합니다.',
}

const who = [
  {
    title: '2026년 7월에 일반과세자로 바뀐 분',
    body: '이번 1월이 일반과세자로 하는 첫 확정신고입니다. 받은 세금계산서와 사업용 카드 사용분을 매입으로 챙겨야 합니다.',
  },
  {
    title: '2026년에 개업한 분',
    body: '처음 하는 부가세 신고입니다. 카드매출·현금영수증·배달앱 정산처럼 매출이 어디에 흩어져 있는지부터 모읍니다.',
  },
  {
    title: '간이과세자',
    body: '간이과세자는 2026년 1년 치를 1월에 한 번 신고합니다. 올해 매출이 늘었다면 과세유형이 바뀌는지도 함께 확인합니다.',
  },
]

export default function VatLanding() {
  return (
    <Container className="mt-16 sm:mt-32">
      <header className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
          1월 25일 부가세 신고,
          <br />
          <span className="text-teal-500">무엇을 준비하면 되는지</span>부터
          확인하세요
        </h1>
        <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
          2026년 2기 일반과세자 확정신고와 간이과세자 연 신고는 모두{' '}
          {VAT_DEADLINE_LABEL}까지입니다. 아래 양식을 남겨 주시면 준비할 자료
          목록을 바로 보여 드리고, 신고 대리가 필요하시면 세무사 이준영이 직접
          연락드립니다. 오프라인 사무실 없이 전국 어디서나 비대면으로
          상담·신고합니다.
        </p>
      </header>
      <div className="mt-16 grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16">
        <div className="space-y-10">
          <section>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
              이런 분이 1월에 처음 신고합니다
            </h2>
            <div className="mt-6 space-y-6">
              {who.map((w) => (
                <div
                  key={w.title}
                  className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
                >
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {w.body}
                  </p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
              미리 모아 둘 자료
            </h2>
            <div className="mt-6">
              <VatChecklist />
            </div>
          </section>
        </div>
        <div>
          <ConsultationForm defaultTopic="부가가치세" title="1월 부가세 신고 상담 신청" />
        </div>
      </div>
    </Container>
  )
}
