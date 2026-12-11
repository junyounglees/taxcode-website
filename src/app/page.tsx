import Link from 'next/link'

import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { ConsultationForm } from '@/components/ConsultationForm'
import { Container } from '@/components/Container'
import { type ArticleWithSlug, getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function CheckIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-teal-500"
      />
    </svg>
  )
}

function Article({ article }: { article: ArticleWithSlug }) {
  return (
    <Card as="article">
      <Card.Title href={`/blog/${article.slug}`}>
        {article.title}
      </Card.Title>
      <Card.Eyebrow as="time" dateTime={article.date} decorate>
        {formatDate(article.date)}
      </Card.Eyebrow>
      <Card.Description>{article.description}</Card.Description>
      <Card.Cta>자세히 보기</Card.Cta>
    </Card>
  )
}

interface Credential {
  title: string
  organization: string
  year: string
}

function Credentials() {
  const credentials: Array<Credential> = [
    {
      title: '세무사',
      organization: '이준영 세무회계사무소 대표',
      year: '',
    },
  ]

  return (
    <div className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <BriefcaseIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">자격 및 학력</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {credentials.map((credential, index) => (
          <li key={index} className="flex gap-4">
            <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full bg-teal-500/10 text-teal-500">
              <CheckIcon className="h-6 w-6" />
            </div>
            <dl className="flex flex-auto flex-wrap gap-x-2">
              <dt className="sr-only">자격</dt>
              <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {credential.title}
              </dd>
              <dt className="sr-only">기관</dt>
              <dd className="text-xs text-zinc-500 dark:text-zinc-400">
                {credential.organization}
              </dd>
              <dt className="sr-only">연도</dt>
              <dd className="ml-auto text-xs text-zinc-400 dark:text-zinc-500">
                {credential.year}
              </dd>
            </dl>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Services() {
  const services = [
    {
      title: '종합소득세 신고',
      description: '사업소득·프리랜서·임대소득이 있는 개인의 종합소득세 신고',
    },
    {
      title: '법인세 신고',
      description: '소규모 법인의 결산과 법인세 신고, 세액공제 검토',
    },
    {
      title: '부가가치세 신고',
      description: '일반·간이과세자 부가가치세 신고와 매입 자료 정리',
    },
    {
      title: '창업 세무',
      description: '사업자등록, 과세유형 선택, 기장 시작까지 창업 초기 세무',
    },
  ]

  return (
    <div className="mt-16 sm:mt-20">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
        서비스
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.title}
            className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800"
          >
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {service.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Features() {
  const features = [
    {
      title: '전국 비대면',
      description: '사무실 방문 없이 전화·메신저·온라인으로 자료를 주고받고 신고합니다.',
    },
    {
      title: '세무사 직접 상담',
      description: '상담부터 신고까지 세무사가 직접 맡습니다.',
    },
    {
      title: '자료 수집 자동화',
      description: '홈택스 자료 조회와 정리는 직접 만든 도구로 처리해 대표님이 챙길 일을 줄입니다.',
    },
  ]

  return (
    <div className="mt-16 sm:mt-20">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
        이렇게 일합니다
      </h2>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-500/10">
              <CheckIcon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default async function Home() {
  const articles = (await getAllArticles()).slice(0, 4)

  return (
    <>
      <Container className="mt-9">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            신뢰할 수 있는
            <br />
            <span className="text-teal-500">세무 파트너</span>
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            안녕하세요, 세무사 이준영입니다. 개인사업자와 소규모 법인의
            부가가치세·종합소득세 신고와 기장을 주로 담당합니다. 전국 어디서나
            비대면으로 상담하고 신고합니다.
          </p>
          <div className="mt-6 flex gap-4">
            <Button href="#consultation">상담 신청</Button>
            <Button href="/about" variant="secondary">
              세무사 소개
            </Button>
          </div>
        </div>
      </Container>
      <Container className="mt-16 md:mt-20">
        <Services />
        <Features />
      </Container>
      <Container className="mt-24 md:mt-28" id="consultation">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-16">
            {articles.length > 0 && (
              <div className="flex items-baseline justify-between">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
                  최근 글
                </h2>
                <Link
                  href="/blog"
                  className="text-sm font-medium text-teal-500 hover:text-teal-600"
                >
                  전체 보기 →
                </Link>
              </div>
            )}
            {articles.length > 0 ? (
              articles.map((article) => (
                <Article key={article.slug} article={article} />
              ))
            ) : (
              <div className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  세무 정보 블로그
                </h2>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  사업자가 알아야 할 세무 정보와 절세 팁을 곧 연재합니다.
                </p>
              </div>
            )}
          </div>
          <div className="space-y-10 lg:pl-16 xl:pl-24">
            <ConsultationForm />
            <Credentials />
          </div>
        </div>
      </Container>
    </>
  )
}
