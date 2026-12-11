import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: {
    template: '%s - 이준영 세무회계사무소',
    default: '이준영 세무회계사무소 | 전국 비대면 세무 신고',
  },
  description:
    '개인사업자와 소규모 법인의 부가가치세·종합소득세·법인세 신고와 기장. 전국 어디서나 비대면으로 상담합니다.',
  keywords: ['세무사', '종합소득세', '법인세', '부가가치세', '절세', '세무상담'],
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="/fonts/pretendard/pretendardvariable-dynamic-subset.css"
        />
      </head>
      <body className="flex h-full bg-white font-sans dark:bg-zinc-950">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
