'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { Button } from '@/components/Button'

const inputClass =
  'w-full appearance-none rounded-md bg-white px-3 py-2 shadow-md shadow-zinc-800/5 outline outline-zinc-900/10 placeholder:text-zinc-400 focus:ring-4 focus:ring-teal-500/10 focus:outline-teal-500 sm:text-sm dark:bg-zinc-700/15 dark:text-zinc-200 dark:outline-zinc-700 dark:placeholder:text-zinc-500 dark:focus:ring-teal-400/10 dark:focus:outline-teal-400'

function PhoneIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
        strokeWidth="1.5"
      />
    </svg>
  )
}

function today() {
  const d = new Date(Date.now() + 9 * 3600 * 1000)
  return d.toISOString().slice(0, 10)
}

export function ConsultationForm({
  defaultTopic = '',
  title = '상담 신청',
}: {
  defaultTopic?: string
  title?: string
}) {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setPending(true)
    const form = new FormData(event.currentTarget)
    const source = new URLSearchParams(window.location.search).get('src') ?? ''
    try {
      const res = await fetch('/api/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          phone: form.get('phone'),
          email: form.get('email'),
          topic: form.get('topic'),
          taxType: form.get('taxType'),
          industry: form.get('industry'),
          callTime: form.get('callTime'),
          message: form.get('message'),
          salesRange: form.get('salesRange'),
          preferredDate: form.get('preferredDate'),
          preferredSlot: form.get('preferredSlot'),
          consent: form.get('consent') === 'on',
          website: form.get('website'),
          source,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error ?? '접수 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.')
        return
      }
      const t = String(form.get('taxType') ?? '')
      router.push(t ? `/thank-you?t=${encodeURIComponent(t)}` : '/thank-you')
    } catch {
      setError('네트워크 문제로 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-zinc-200 p-6 dark:border-zinc-800"
    >
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <PhoneIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">{title}</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        전국 어디서나 비대면으로 상담합니다. 남겨 주신 연락처로 세무사가 직접
        연락드립니다.
      </p>
      <div className="mt-6 space-y-4">
        <input name="name" type="text" placeholder="성함" aria-label="성함" required maxLength={50} className={inputClass} />
        <input name="phone" type="tel" inputMode="tel" placeholder="연락처 (예: 010-1234-5678)" aria-label="연락처" required maxLength={20} className={inputClass} />
        <input name="email" type="email" placeholder="이메일 (선택)" aria-label="이메일" maxLength={100} className={inputClass} />
        <select name="topic" aria-label="상담 유형" required defaultValue={defaultTopic} className={`${inputClass} text-zinc-600`}>
          <option value="" disabled>상담 유형 선택</option>
          <option value="부가가치세">부가가치세</option>
          <option value="종합소득세">종합소득세</option>
          <option value="법인세">법인세</option>
          <option value="창업/사업자등록">창업/사업자등록</option>
          <option value="기타">기타</option>
        </select>
        <select name="taxType" aria-label="과세유형" defaultValue="" className={`${inputClass} text-zinc-600`}>
          <option value="">과세유형 (선택)</option>
          <option value="일반">일반과세자</option>
          <option value="간이">간이과세자</option>
          <option value="2026년 중 바뀜">2026년 중에 바뀜</option>
          <option value="모름">잘 모름</option>
        </select>
        <select name="salesRange" aria-label="2026년 매출" defaultValue="" className={`${inputClass} text-zinc-600`}>
          <option value="">2026년 매출 대략 (선택)</option>
          <option value="5천만원 미만">5천만원 미만</option>
          <option value="5천만~1억 400만원">5천만~1억 400만원</option>
          <option value="1억 400만원 이상">1억 400만원 이상</option>
          <option value="모름">잘 모름</option>
        </select>
        <input name="industry" type="text" placeholder="업종 (예: 음식점, 학원, 온라인 판매)" aria-label="업종" maxLength={50} className={inputClass} />
        <div className="grid grid-cols-2 gap-3">
          <label className="text-xs text-zinc-500 dark:text-zinc-400">
            희망 상담일 (선택)
            <input name="preferredDate" type="date" aria-label="희망 상담일" min={today()} max="2027-01-25" className={`${inputClass} mt-1`} />
          </label>
          <label className="text-xs text-zinc-500 dark:text-zinc-400">
            희망 시간대 (선택)
            <select name="preferredSlot" aria-label="희망 시간대" defaultValue="" className={`${inputClass} mt-1 text-zinc-600`}>
              <option value="">선택 안 함</option>
              <option value="오전(9~12시)">오전 9~12시</option>
              <option value="오후(13~18시)">오후 1~6시</option>
              <option value="저녁(18~20시)">저녁 6~8시</option>
            </select>
          </label>
        </div>
        <textarea name="message" rows={3} placeholder="문의 내용 (선택)" aria-label="문의 내용" maxLength={2000} className={inputClass} />
        {/* 자동 등록 방지용 숨김 칸 */}
        <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <label className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          <input name="consent" type="checkbox" required className="mt-0.5" />
          <span>
            상담 접수 확인과 안내를 위해 위 연락처로 연락받는 데 동의합니다.
            (필수)
          </span>
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? '접수 중…' : '상담 신청하기'}
        </Button>
      </div>
    </form>
  )
}
