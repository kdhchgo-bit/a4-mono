---
name: a4-mono
description: A4 물리 페이지 단위의 흰색 배경·흑백 선형 문서 제작 규격. 이모지 금지, 패널 분할 금지, Noto Serif KR 계열 타이포그래피, 콜론 뒤 정렬, 인쇄 전 오버플로 검증 규칙을 정의합니다.
---

# A4 화이트 모노크롬 문서 제작 규격 (a4-mono)

이 스킬은 건강검진 예시를 포함한 일반 요약·업무·상태 보고서를 **이모지 없이, 100% 순수 화이트 배경, 검은색 선, A4 세로 물리 페이지 단위**로 제작할 때 적용하는 레이아웃 규격입니다.

이 문서는 레이아웃과 인쇄 품질을 정의합니다. 의료 판독, 기준치, 진단, 처방 등 도메인 내용 규칙은 정의하지 않으며, 필요한 경우 별도의 도메인 요구사항과 출처를 따릅니다.

## 1. 핵심 원칙

1. **순수 화이트 배경**
   - 문서와 모든 패널의 배경은 `#ffffff !important`입니다.
   - 구획은 검은색 선과 타이포그래피로 나누며, 그라데이션·색상 채움·장식 아이콘을 사용하지 않습니다.
   - 상태나 강조는 색상만으로 표현하지 않고 텍스트와 선으로 함께 표현합니다.

2. **이모지와 장식 아이콘 금지**
   - 생성되는 문서에는 이모지, 컬러 아이콘, 장식용 유니코드 기호를 넣지 않습니다.
   - 텍스트, 숫자, 대시(`-`), 사각형 배지(`[주의]`)를 사용합니다.

3. **A4 물리 페이지 단위**
   - `@page { size: A4 portrait; margin: 6mm; }`를 기본으로 합니다.
   - `.a4-page` 하나가 인쇄 결과의 정확히 한 페이지입니다.
   - 여러 페이지 문서는 `.a4-page`를 페이지 수만큼 명시적으로 만듭니다. 한 패널을 두 페이지에 걸쳐 배치하지 않습니다.

4. **패널 분할 금지**
   - `.panel` 및 기존 호환 클래스인 `.section-box`는 `break-inside: avoid`와 `page-break-inside: avoid`를 모두 적용합니다.
   - 패널이 현재 페이지의 남은 공간에 들어가지 않으면 다음 `.a4-page`에 배치합니다.
   - 패널 자체가 한 페이지 높이보다 크면 자동 축소·클리핑·강제 분할하지 않고 인쇄를 실패 처리합니다. CSS만으로 패널을 다른 고정 페이지 래퍼로 자동 이동할 수 없으므로, 작성 단계 또는 페이지네이터가 DOM을 재배치해야 합니다.

5. **재현 가능한 타이포그래피**
   - 우선순위는 `Noto Serif KR`, `Noto Serif CJK KR`, `Batang`, `Malgun Gothic`, `serif`입니다.
   - 외부 폰트 URL을 필수로 두지 않습니다. 폐쇄망과 PDF 재현성을 위해 로컬 설치 폰트 또는 자체 호스팅 `@font-face`를 사용합니다.
   - 인쇄 전 `document.fonts.ready`를 기다립니다.

6. **가독성과 줄바꿈**
   - 본문은 인쇄 기준 `10pt` 이상을 기본값으로 삼고, 행간은 `1.35~1.45` 범위에서 조정합니다.
   - 한국어 문장은 `word-break: keep-all`을 사용할 수 있지만, URL·ID·긴 숫자·영문 코드는 `overflow-wrap: anywhere`로 별도 처리합니다.
   - Flex/Grid 자식에는 `min-width: 0`을 지정해 긴 값이 레이아웃을 밀어내지 않도록 합니다.

## 2. 페이지·패널 계약

다음 구조를 문서의 기본 단위로 사용합니다.

```html
<div class="a4-document">
  <section class="a4-page" data-page="1">
    <header class="panel">...</header>
    <section class="panel">...</section>
    <footer class="panel">...</footer>
  </section>

  <section class="a4-page" data-page="2">
    <section class="panel">...</section>
  </section>
</div>
```

필수 CSS 계약은 다음과 같습니다.

```css
:root {
  --paper: #ffffff;
  --ink: #000000;
  --muted-ink: #333333;
  --line: 1px;
  --line-strong: 1.5px;
  --page-width: 198mm;   /* A4 210mm - 좌우 6mm 여백 */
  --page-height: 285mm;  /* A4 297mm - 상하 6mm 여백 */
  --page-padding: 4mm;
  --page-gap: 6px;
}

@page {
  size: A4 portrait;
  margin: 6mm;
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  background: var(--paper) !important;
  color: var(--ink) !important;
}

body {
  font-family: "Noto Serif KR", "Noto Serif CJK KR", "Batang",
    "Malgun Gothic", serif;
  font-size: 10pt;
  line-height: 1.38;
  letter-spacing: -0.01em;
}

.a4-page {
  width: var(--page-width);
  height: var(--page-height);
  min-height: var(--page-height);
  margin: 0 auto;
  padding: var(--page-padding);
  display: flex;
  flex-direction: column;
  gap: var(--page-gap);
  background: var(--paper) !important;
  break-after: page;
  page-break-after: always;
  overflow: visible;
}

.a4-page:last-child {
  break-after: auto;
  page-break-after: auto;
}

.panel,
.section-box,
header,
footer,
.table-wrapper,
.meal-box,
.action-box {
  background: var(--paper) !important;
  break-inside: avoid;
  page-break-inside: avoid;
}

.panel,
.section-box {
  flex: 0 0 auto;
}

.kv-val,
td,
th {
  min-width: 0;
  overflow-wrap: anywhere;
}

@media print {
  .screen-only {
    display: none !important;
  }

  .a4-page {
    margin: 0;
    border: 0;
  }
}
```

`overflow: visible`은 내용이 잘린 채 PDF가 만들어지는 것을 막기 위한 기본값입니다. 대신 인쇄 버튼과 자동 QA에서 `scrollHeight > clientHeight`를 검사하여 초과 시 인쇄를 중단해야 합니다. `overflow: hidden`으로 문제를 숨기지 않습니다.

브라우저 인쇄 대화상자에서는 A4, 배율 100%, 브라우저 머리글·바닥글 끄기를 사용합니다. 브라우저 설정은 CSS만으로 강제할 수 없으므로 최종 PDF를 별도로 확인합니다.

## 3. 컴포넌트 규칙

- 제목 계층은 의미 있는 `h1`, `h2`를 사용합니다. 단순한 `div` 제목만으로 구조를 만들지 않습니다.
- 표는 `table-layout: fixed`, `th[scope="col"]`, 명시적 열 너비를 사용합니다.
- 표 헤더가 여러 페이지에 반복될 가능성이 있으면 `thead { display: table-header-group; }`를 추가합니다.
- 숫자와 비교값은 가운데 정렬, 항목명과 긴 설명은 왼쪽 정렬을 기본으로 합니다.
- 콜론 뒤 정렬은 Flexbox로 구현합니다. `.kv-val`에는 `flex: 1; min-width: 0;`을 지정합니다.
- 동일 지표를 헤더, 표, 처방/안내 패널에 반복해서 쓰지 않습니다.
- 색상 대신 `[정상]`, `[주의]`, `[경계]`처럼 상태 텍스트를 명시합니다.
- 인쇄용 버튼과 편집용 컨트롤은 `.screen-only`로 감싸고 `@media print`에서 숨깁니다.

## 4. 인쇄 전 QA

완료 조건은 다음을 모두 만족해야 합니다.

1. `scripts/validate.mjs` 정적 검증 통과
2. 모든 `.a4-page`가 A4 물리 크기와 일치
3. 모든 패널의 경계가 하나의 `.a4-page` 안에 들어옴
4. 패널이 페이지 경계에서 분할되거나 잘리지 않음
5. 폰트 로딩 완료 후 렌더링
6. PDF 페이지 수, 하단 클리핑, 겹침, 빈 페이지 확인
7. 문서 내 이모지와 비허용 배경색 없음
8. 필수 제목·표·값의 누락 없음

권장 실행:

```bash
node scripts/validate.mjs
```

정적 검증 통과만으로 완료하지 말고 Chromium/Edge 등 실제 브라우저에서 PDF를 생성한 후 페이지 크기와 시각적 구성을 확인합니다. `window.print()` 호출 자체는 QA 증거가 아닙니다.

## 5. 범위와 예외

- 이 스킬은 일반 문서의 시각·인쇄·페이지 분할 규격입니다.
- 의료, 법률, 회계 등 도메인의 사실성·판독·규제 요구사항은 별도로 검증합니다.
- 한 패널이 한 A4 페이지보다 큰 경우 내용을 임의로 축약하지 않습니다. 작성자에게 수정 또는 패널 재구성을 요구하고 인쇄를 중단합니다.
