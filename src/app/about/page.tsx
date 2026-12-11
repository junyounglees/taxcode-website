import { type Metadata } from 'next'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: '소개',
  description:
    '세무사 이준영 소개. 개인사업자와 소규모 법인의 세무 신고를 전국 비대면으로 담당합니다.',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            안녕하세요,
            <br />
            <span className="text-teal-500">세무사 이준영</span>입니다.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              개인사업자와 소규모 법인의 부가가치세·종합소득세·법인세 신고와
              기장을 주로 담당합니다.
            </p>
            <p>
              오프라인 사무실 없이 전국 어디서나 비대면으로 일합니다. 자료는
              온라인으로 주고받고, 상담은 전화와 메신저로 합니다.
            </p>
            <p>
              홈택스 자료 조회와 정리 같은 반복 업무는 직접 만든 도구로 처리하고,
              판단이 필요한 일에 시간을 씁니다.
            </p>
            <p>
              세금은 어렵고 복잡해 보이지만, 제대로 알면 절세의 기회가 됩니다.
              사업자 등록부터 절세 전략까지, 여러분의 세무 파트너가 되어
              함께하겠습니다.
            </p>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href="/#consultation" icon={MailIcon}>
              상담 신청하기
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
