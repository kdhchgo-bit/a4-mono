# a4-mono

> A4 physical-page white monochrome document specification and agent skill

<p align="center">
  <img src="preview.jpg" alt="a4-mono preview" width="600">
</p>

## English

a4-mono is a layout and print-quality specification for general summary, operations, and status reports. It uses a pure white background, black rules, restrained typography, and no emoji or decorative icons. A health-check example is included as a fixture only; domain-specific medical rules are outside this skill.

### Core rules

1. Treat one .a4-page element as exactly one printed A4 page.
2. Keep every panel inside one page using break-inside: avoid and page-break-inside: avoid.
3. If a panel is taller than one page, stop printing instead of clipping, shrinking, or forcing a split.
4. Do not require external font URLs; wait for local or self-hosted fonts before printing.
5. Use separate wrapping rules for long IDs, URLs, numbers, and other unbreakable values.
6. Verify the result with static QA and a real browser PDF render.

### Page contract

~~~html
<div class="a4-document">
  <section class="a4-page" data-page="1">
    <header class="panel">...</header>
    <section class="panel">...</section>
  </section>
  <section class="a4-page" data-page="2">
    <section class="panel">...</section>
  </section>
</div>
~~~

CSS cannot move a panel between fixed page wrappers by itself. A dynamic paginator must move panels into the correct .a4-page before printing and then run the layout preflight.

## 한국어

a4-mono는 일반 요약·업무·상태 보고서를 이모지 없이 순수 화이트 배경, 검은색 선, Noto Serif KR 계열 타이포그래피로 구성하는 디자인 규격입니다. 건강검진 예시는 샘플 중 하나일 뿐이며, 의료 판독이나 기준치 같은 도메인 내용 규칙은 포함하지 않습니다.

### 핵심 규칙

1. .a4-page 하나를 인쇄 결과의 정확히 한 A4 페이지로 취급합니다.
2. 패널에는 break-inside: avoid와 page-break-inside: avoid를 적용합니다.
3. 패널이 한 페이지 높이를 초과하면 클리핑하거나 강제 축소하지 않고 인쇄를 중단합니다.
4. 외부 폰트 URL을 필수로 두지 않으며, 인쇄 전 폰트 로딩을 기다립니다.
5. 긴 ID·URL·숫자는 별도 줄바꿈 규칙으로 처리하고 Flex/Grid 자식에는 min-width: 0을 지정합니다.
6. 정적 QA와 실제 브라우저 PDF 렌더링을 모두 확인합니다.

## Usage

스킬 파일은 SKILL.md, 완성된 예제는 sample.html에 있습니다.

~~~bash
git clone https://github.com/kdhchgo-bit/a4-mono.git ~/.agents/skills/a4-mono
node scripts/validate.mjs
~~~

브라우저 인쇄 설정은 A4, 배율 100%, 머리글·바닥글 끄기로 두고, 최종 PDF에서 페이지 크기·패널 경계·하단 클리핑·빈 페이지를 확인합니다. window.print() 호출만으로는 완료로 보지 않습니다.

## Static QA

scripts/validate.mjs는 다음을 확인합니다.

- A4 페이지 크기와 페이지 나눔 선언
- 패널 비분할 선언
- 긴 문자열 줄바꿈과 Flex 수축 규칙
- 인쇄용 컨트롤 숨김
- 외부 폰트 필수 의존성 없음
- 샘플 문서의 이모지 및 비허용 배경색 없음

정적 QA 통과 후에도 실제 Chromium/Edge PDF 렌더링과 시각 확인이 필요합니다.

## License

MIT License
