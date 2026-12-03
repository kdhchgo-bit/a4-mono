---
name: a4-mono
description: A4 단일 페이지 100% 화이트 배경 흑백 모노크롬 리포트 제작 스타일 가이드. 세로/가로 지원, 기본 11pt 이상, 불렛 hanging-indent, 개선된 한글 줄바꿈, Noto Serif KR, 부제 옵션화 규격을 정의합니다.
---

# A4 화이트 모노크롬 리포트 제작 규격 (a4-mono)

이 스킬은 건강검진 결과보고서 및 각종 요약 리포트를 **이모지 없이, 100% 순수 화이트 배경, A4 세로/가로 1장 규격, 기본 11pt 이상**으로 제작할 때 적용하는 가이드입니다.

---

## 1. 핵심 디자인 4대 원칙

1. **배경 100% 순수 화이트**: 헤더, 카드, 테이블, 박스, 배지 등 어떤 요소에도 검은색/회색 채우기 배경을 사용하지 않습니다. 모든 요소의 배경은 흰색이며, 오직 검은색 선으로 구획을 나눕니다.

2. **이모지 전면 금지**: 모든 이모지와 화려한 아이콘을 금지합니다. 텍스트, 숫자, 대시, 사각형 배지만을 사용합니다.

3. **A4 세로/가로 1장 규격**:
   - 세로 기본: @page { size: A4 portrait; margin: 6mm; }
   - 가로 변형: @page { size: A4 landscape; margin: 6mm; }
   - .a4-page { width: 196mm; max-height: 283mm; } (세로)
   - .a4-page.landscape { width: 283mm; max-height: 196mm; } (가로, 표가 넓을 때 사용)
   - 기본 11pt 이상에서는 내용이 길면 1장을 넘길 수 있으므로 항목 수를 줄이거나 compact 모드로 전환합니다.

4. **서체와 타이포그래피 (Noto Serif KR + 11pt)**:
   - 서체: Noto Serif KR (본명조 계열)
   - 기본 크기: body 11pt(15px) 이상, line-height 1.55~1.6
   - 줄바꿈: word-break keep-all + overflow-wrap break-word + line-break strict + table td overflow-wrap anywhere
   - 콜론 뒤 자동 들여쓰기: Flexbox로 kv-key 뒤 kv-val이 두 줄 이상일 때 콜론 뒤에 맞춤
   - 불렛 hanging-indent: ul.bullet-list 사용, 두 번째 줄부터 불렛 뒤 텍스트 시작점에 맞춤
   - 부제 기본 제거: header-sub는 기본 템플릿에서 제거, 필요시에만 주석 해제해서 사용

---

## 2. 템플릿 코드 구조
CSS 핵심 (전체 코드는 sample.html 참조):

@page { size: A4 portrait; margin: 6mm; }
/* 가로로 쓸 때는: @page { size: A4 landscape; margin: 6mm; } */
* { box-sizing: border-box; margin: 0; padding: 0; word-break: keep-all; overflow-wrap: break-word; line-break: strict; }
body { font-family: 'Noto Serif KR', serif; font-size: 15px; line-height: 1.6; letter-spacing: -0.2px; background: #fff !important; color: #000 !important; }
.a4-page { width: 196mm; max-height: 283mm; margin: 0 auto; background: #fff !important; padding: 3mm; display: flex; flex-direction: column; gap: 6px; overflow: hidden; }
.a4-page.landscape { width: 283mm; max-height: 196mm; }
.a4-page.compact { font-size: 10px; line-height: 1.36; }
header { border: 1.5px solid #000; padding: 8px 12px; background: #fff !important; }
.header-main { display: flex; justify-content: center; align-items: center; border-bottom: 1.5px solid #000; padding-bottom: 5px; margin-bottom: 5px; }
.header-title { font-size: 24px; font-weight: 900; text-align: center; }
/* 부제 필요시에만: <span class="header-sub">성명: ...</span> */
.header-sub { font-size: 12px; font-weight: 600; }
.section-box { border: 1.5px solid #000; padding: 8px 10px; background: #fff !important; }
.section-title { font-size: 17px; font-weight: 900; border-bottom: 1.5px solid #000; padding-bottom: 4px; margin-bottom: 6px; }
table { width: 100%; border-collapse: collapse; font-size: 14px; background: #fff !important; }
th { font-weight: 900; padding: 5px 7px; border-right: 1px solid #000; border-bottom: 1.5px solid #000; text-align: center; }
td { padding: 4px 7px; border-right: 1px solid #000; border-bottom: 1px solid #000; overflow-wrap: anywhere; }
ul.compact-list { list-style: none; padding: 0; margin: 0; }
ul.compact-list li { display: flex; gap: 4px; margin-bottom: 4px; font-size: 15px; line-height: 1.6; }
ul.bullet-list { list-style: none; padding: 0; margin: 0; }
ul.bullet-list li { display: flex; gap: 6px; margin-bottom: 4px; font-size: 15px; line-height: 1.6; }
ul.bullet-list li::before { content: "•"; font-weight: 900; flex-shrink: 0; }
ul.bullet-list li > span { flex: 1; }
p, li, td { hyphens: none; word-spacing: -0.02em; }
footer { border-top: 1.5px solid #000; padding-top: 4px; text-align: center; font-size: 11px; color: #444; margin-top: auto; }
## 3. 사용법

- 세로 기본: <div class="a4-page"> 사용
- 가로 변형: <div class="a4-page landscape"> 사용 + @page landscape로 교체
- 1장에 안 들어갈 때: <div class="a4-page compact"> 사용 (기존 9.5px 크기로 축소)
- 불렛 예시:
  <ul class="bullet-list"><li><span>불렛 항목이 두 줄 이상으로 길어질 경우 아랫줄은 불렛 뒤 텍스트 시작점에 맞춰 들여쓰기됩니다.</span></li></ul>
- 부제 예시 (필요시에만):
  <!-- <span class="header-sub">성명: 홍길동 | 검진일: 2026.07.27</span> -->

## 4. 중복 제거 3대 지침

1. 지표 중복 금지: 헤더 지표 바, 검사 표, 처방 박스 간 동일 설명을 중복 작성하지 않고 통합합니다.
2. 표 정렬 규칙: 숫자는 center, 항목명과 긴 설명은 left 정렬합니다.
3. 패널 간격 유지: gap 6px 고정. 11pt 기본에서는 섹션 3~4개 이내로 유지하고 초과 시 compact 또는 가로형을 사용합니다.
