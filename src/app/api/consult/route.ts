import { NextResponse } from 'next/server'

// 상담 신청 → Airtable Taxcode base 「웹 문의」 표에 한 행을 추가한다.
// 토큰은 이 base에 data.records:write 범위만 가진 PAT를 Vercel 환경변수로 둔다(읽기 권한 없음).
const BASE_ID = 'appxHSPaKKqQJ7bLu'
const TABLE_ID = 'tbls3jcu4lIz926GD'
const F = {
  name: 'fld8S2MXInxQEI1xa',
  phone: 'fldC1hHcxlaETYQnR',
  email: 'fld4J74S1d1eS9nku',
  topic: 'fldXeqxKua6qfOAOt',
  taxType: 'fldXpaK34R2BdyDtI',
  industry: 'fld9mF0mYbaqfUcVJ',
  callTime: 'fldCl4WBNkmai2wIt',
  message: 'fldaHxSsvizinEk5b',
  consent: 'fld8kmtXLFAiKrN17',
  source: 'fldfvxqV8Nk1HKQJ5',
  receivedAt: 'fldZL5rzZjyMjDfgE',
  status: 'fld1vQJ1vO0NhoX4m',
  salesRange: 'fld0YvQi4HnUch7oZ',
  preferredDate: 'fldwjz4uJcmZsmM2H',
  preferredSlot: 'fld3LPGivYeOK6LV9',
} as const

const TOPICS = ['부가가치세', '종합소득세', '법인세', '창업/사업자등록', '기타']
const TAX_TYPES = ['일반', '간이', '2026년 중 바뀜', '모름']
const SALES_RANGES = ['5천만원 미만', '5천만~1억 400만원', '1억 400만원 이상', '모름']
const SLOTS = ['오전(9~12시)', '오후(13~18시)', '저녁(18~20시)']

function text(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : ''
}

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: '요청 형식이 올바르지 않습니다.' }, { status: 400 })
  }

  // 자동 등록 방지용 숨김 칸: 값이 있으면 저장하지 않고 성공처럼 응답한다.
  if (text(body.website, 200)) {
    return NextResponse.json({ ok: true })
  }

  const name = text(body.name, 50)
  const phone = text(body.phone, 20).replace(/[^0-9-]/g, '')
  const email = text(body.email, 100)
  const topic = text(body.topic, 30)
  const taxType = text(body.taxType, 30)
  const industry = text(body.industry, 50)
  const callTime = text(body.callTime, 50)
  const message = text(body.message, 2000)
  const source = text(body.source, 50)
  const consent = body.consent === true
  const salesRange = text(body.salesRange, 30)
  const preferredDate = text(body.preferredDate, 10)
  const preferredSlot = text(body.preferredSlot, 30)

  const digits = phone.replace(/-/g, '')
  if (!name) return NextResponse.json({ error: '성함을 입력해 주세요.' }, { status: 400 })
  if (!/^0\d{8,10}$/.test(digits))
    return NextResponse.json({ error: '연락처를 숫자로 정확히 입력해 주세요.' }, { status: 400 })
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ error: '이메일 형식을 확인해 주세요.' }, { status: 400 })
  if (!TOPICS.includes(topic))
    return NextResponse.json({ error: '상담 유형을 선택해 주세요.' }, { status: 400 })
  if (taxType && !TAX_TYPES.includes(taxType))
    return NextResponse.json({ error: '과세유형을 다시 선택해 주세요.' }, { status: 400 })
  if (salesRange && !SALES_RANGES.includes(salesRange))
    return NextResponse.json({ error: '매출 구간을 다시 선택해 주세요.' }, { status: 400 })
  if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate))
    return NextResponse.json({ error: '희망 상담일을 다시 선택해 주세요.' }, { status: 400 })
  if (preferredSlot && !SLOTS.includes(preferredSlot))
    return NextResponse.json({ error: '희망 시간대를 다시 선택해 주세요.' }, { status: 400 })
  if (!consent)
    return NextResponse.json({ error: '연락 수신에 동의해 주셔야 접수할 수 있습니다.' }, { status: 400 })

  const token = process.env.AIRTABLE_LEAD_TOKEN
  if (!token) {
    console.error('consult: AIRTABLE_LEAD_TOKEN 이 설정되지 않음')
    return NextResponse.json(
      { error: '지금은 온라인 접수를 받을 수 없습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 503 },
    )
  }

  const fields: Record<string, unknown> = {
    [F.name]: name,
    [F.phone]: phone,
    [F.topic]: topic,
    [F.consent]: true,
    [F.receivedAt]: new Date().toISOString(),
    [F.status]: '신규',
  }
  if (email) fields[F.email] = email
  if (taxType) fields[F.taxType] = taxType
  if (industry) fields[F.industry] = industry
  if (callTime) fields[F.callTime] = callTime
  if (message) fields[F.message] = message
  if (source) fields[F.source] = source
  if (salesRange) fields[F.salesRange] = salesRange
  if (preferredDate) fields[F.preferredDate] = preferredDate
  if (preferredSlot) fields[F.preferredSlot] = preferredSlot

  const res = await fetch(`https://api.airtable.com/v0/${BASE_ID}/${TABLE_ID}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ records: [{ fields }], returnFieldsByFieldId: true }),
  })

  if (!res.ok) {
    console.error('consult: Airtable 저장 실패', res.status, await res.text())
    return NextResponse.json(
      { error: '접수 중 문제가 생겼습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
