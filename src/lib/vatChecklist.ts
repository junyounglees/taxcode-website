// 1월 부가세 신고 준비 자료 목록. 접수 완료 화면과 /vat/checklist 에서 같이 쓴다.
// 세법 수치는 넣지 않는다(기한 2027-01-25만: 부가가치세법 §49①·§67①).

export type TaxTypeKey = '일반' | '간이' | '2026년 중 바뀜' | '모름'

export interface ChecklistSection {
  title: string
  items: Array<string>
}

const common: ChecklistSection = {
  title: '공통',
  items: [
    '사업자등록증 사본',
    '사업용으로 쓰는 신용카드 목록(카드사·끝 4자리)',
    '사업용 통장 목록(은행·계좌번호)',
    '홈택스 아이디 또는 세무대리 수임 동의(상담 때 안내드립니다)',
  ],
}

const sales: ChecklistSection = {
  title: '매출 자료',
  items: [
    '카드 단말기·PG사 매출 내역',
    '현금영수증 발급 내역',
    '배달앱·오픈마켓·간편결제 정산 내역',
    '발급한 세금계산서·계산서(종이로 발급한 것 포함)',
  ],
}

const purchase: ChecklistSection = {
  title: '매입 자료',
  items: [
    '받은 세금계산서·계산서(종이로 받은 것 포함)',
    '사업용 카드 사용 내역',
    '지출증빙용 현금영수증',
  ],
}

const changed: ChecklistSection = {
  title: '2026년 중 과세유형이 바뀐 경우',
  items: [
    '과세유형이 바뀐 날짜(사업자등록증 정정일 또는 세무서 통지문)',
    '바뀐 날 이후의 매출·매입 자료',
  ],
}

export function checklistFor(taxType: string | undefined): Array<ChecklistSection> {
  if (taxType === '2026년 중 바뀜') return [common, sales, purchase, changed]
  return [common, sales, purchase]
}

export const VAT_DEADLINE_LABEL = '2027년 1월 25일(월)'
