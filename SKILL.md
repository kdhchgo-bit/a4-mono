---
name: a4-mono
description: A4 단일 페이지 100% 화이트 배경 흑백 모노크롬 건강검진 리포트 및 문서 제작 스타일 가이드. 이모지 금지, 순수 화이트 배경, 콜론 뒤 자동 들여쓰기 정렬, Noto Serif KR 서체 및 중복 통합 레이아웃 규격을 정의합니다.
---

# A4 화이트 모노크롬 리포트 제작 규격 (a4-mono)

이 스킬은 건강검진 결과보고서 및 각종 요약 리포트를 **이모지 없이, 100% 순수 화이트 배경, A4 세로 1장 규격**으로 깔끔하고 전문적이게 제작할 때 적용하는 가이드입니다.

---

## 1. 핵심 디자인 4대 원칙

1. **배경 100% 순수 화이트 (`#ffffff !important`)**:
   - 헤더, 카드, 테이블, 박스, 배지 등 어떤 요소에도 검은색/회색 채우기 배경을 사용하지 않습니다.
   - 모든 요소의 배경은 `#ffffff`이며, 오직 검은색 선(`border: 1px solid #000000` 또는 `1.5px solid #000000`)으로 구획을 나눕니다.

2. **이모지 전면 금지 (No Emojis)**:
   - 📊, 🩸, 🏋️‍♂️, 🥗, ⚠️, ✅ 등 모든 이모지와 화려한 아이콘을 금지합니다.
   - 텍스트, 숫자, 대시(`-`), 사각형 배지(`[지방간 악화]`)만을 사용합니다.

3. **A4 세로 1장 콤팩트 규격 (Single-Page Layout)**:
   - `@page { size: A4 portrait; margin: 6mm; }`
   - `.a4-page { width: 196mm; max-height: 283mm; gap: 5px; justify-content: flex-start; }`
   - 폰트 크기(9.5px~10px)와 행간(1.35)을 정교히 조절하여 인쇄 시 절대로 2페이지로 넘어가거나 여백이 왜곡되지 않도록 합니다.

4. **서체 & 타이포그래피 (Noto Serif KR + 콜론 뒤 정렬)**:
   - 서체: `Noto Serif KR` (구글 폰트 본명조 / 바탕체 계열)
   - 줄바꿈: `word-break: keep-all; overflow-wrap: break-word;` (한글 단어가 음절 중간에서 끊기지 않음)
   - **콜론(`:`) 뒤 자동 들여쓰기 정렬**: `Flexbox`를 활용하여 항목명(`kv-key`) 뒤의 내용(`kv-val`)이 두 줄 이상으로 넘어갈 때 콜론 뒤 시작 위치에 자동으로 맞춰지도록 설정합니다.

---

## 2. 템플릿 코드 구조 (HTML/CSS)

```html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>리포트 제목</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;500;700;900&display=swap" rel="stylesheet">
    <style>
        @page { size: A4 portrait; margin: 6mm; }
        * { box-sizing: border-box; margin: 0; padding: 0; word-break: keep-all; overflow-wrap: break-word; }
        body {
            background-color: #ffffff !important;
            color: #000000 !important;
            font-family: 'Noto Serif KR', -apple-system, serif;
            font-size: 9.8px;
            line-height: 1.36;
            letter-spacing: -0.2px;
        }
        .a4-page {
            width: 196mm;
            max-height: 283mm;
            margin: 0 auto;
            background: #ffffff !important;
            padding: 2mm;
            display: flex;
            flex-direction: column;
            gap: 5px;
            justify-content: flex-start;
            overflow: hidden;
        }

        /* 헤더 스타일 */
        header { border: 1.5px solid #000000; padding: 7px 10px; background: #ffffff !important; }
        .header-main { display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid #000000; padding-bottom: 4px; margin-bottom: 4px; }
        .header-title { font-size: 16px; font-weight: 900; color: #000000; }
        .header-sub { font-size: 9.5px; color: #000000; font-weight: 600; }
        .metrics-bar { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; text-align: center; }
        .metric-box { border: 1px solid #000000; padding: 3px; background: #ffffff !important; }

        /* 섹션 패널 스타일 */
        .section-box { border: 1.5px solid #000000; padding: 7px 9px; background: #ffffff !important; }
        .section-title { font-size: 11px; font-weight: 900; border-bottom: 1.5px solid #000000; padding-bottom: 3px; margin-bottom: 5px; }

        /* 표 스타일 */
        .table-wrapper { border: 1.5px solid #000000; }
        table { width: 100%; border-collapse: collapse; font-size: 9.2px; background: #ffffff !important; }
        th { background: #ffffff !important; color: #000000; font-weight: 900; padding: 4px 6px; border-right: 1px solid #000000; border-bottom: 1.5px solid #000000; text-align: center; }
        td { padding: 3.5px 6px; border-right: 1px solid #000000; border-bottom: 1px solid #000000; vertical-align: middle; }
        td:last-child, th:last-child { border-right: none; }
        tr:last-child td { border-bottom: none; }
        .td-center { text-align: center; }
        .td-left { text-align: left; }

        /* 배지 스타일 */
        .badge-dark { background: #ffffff !important; color: #000000; border: 1.5px solid #000000; padding: 1px 4px; font-size: 8px; font-weight: 900; border-radius: 2px; display: inline-block; white-space: nowrap; margin-right: 3px; }
        .badge-light { background: #ffffff !important; color: #333333; border: 1px solid #777777; padding: 1px 4px; font-size: 8px; font-weight: 700; border-radius: 2px; display: inline-block; white-space: nowrap; margin-right: 3px; }

        /* 콜론(:) 뒤 자동 들여쓰기 정렬 Flex 리스트 */
        ul.compact-list { list-style: none; padding: 0; margin: 0; }
        ul.compact-list li { display: flex; align-items: flex-start; gap: 3px; margin-bottom: 2.5px; font-size: 9.5px; line-height: 1.36; }
        .kv-key { font-weight: 900; white-space: nowrap; flex-shrink: 0; color: #000000; }
        .kv-val { flex: 1; color: #000000; word-break: keep-all; }

        /* 레이아웃 그리드 */
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; }
        .meal-box { border: 1px solid #000000; padding: 4px 6px; background: #ffffff !important; }
        .meal-title { font-weight: 900; font-size: 9.5px; border-bottom: 1px solid #000000; padding-bottom: 2px; margin-bottom: 3px; }

        /* 조치 및 안내 상자 */
        .action-box { border: 1px solid #000000; border-left: 3.5px solid #000000; padding: 4px 6px; font-size: 9px; background: #ffffff !important; }
        footer { border-top: 1.5px solid #000000; padding-top: 3px; text-align: center; font-size: 8.5px; color: #444444; margin-top: auto; }
        .btn-print { position: fixed; top: 12px; right: 12px; background: #ffffff; color: #000000; border: 2px solid #000000; padding: 6px 12px; font-size: 11px; font-weight: 900; cursor: pointer; border-radius: 4px; font-family: 'Noto Serif KR', serif; }
        @media print { .btn-print { display: none; } }
    </style>
</head>
<body>

<button class="btn-print" onclick="window.print()">A4 인쇄 / PDF 저장</button>

<div class="a4-page">
    <!-- 1. 헤더 영역 -->
    <header>
        <div class="header-main">
            <span class="header-title">리포트 대표 제목</span>
            <span class="header-sub">성명: 홍길동 | 검진일: 2026.07.27</span>
        </div>
        <div class="metrics-bar">
            <div class="metric-box"><div class="metric-lbl">지표 1</div><div class="metric-val">값 1</div></div>
            <div class="metric-box"><div class="metric-lbl">지표 2</div><div class="metric-val">값 2</div></div>
            <div class="metric-box"><div class="metric-lbl">지표 3</div><div class="metric-val">값 3</div></div>
            <div class="metric-box"><div class="metric-lbl">지표 4</div><div class="metric-val">값 4</div></div>
        </div>
    </header>

    <!-- 2. 통합 검사 결과 표 섹션 -->
    <div class="section-box">
        <div class="section-title">1. 검사 결과 통합 분석</div>
        <div class="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th style="width: 20%;">검사 항목</th>
                        <th style="width: 17%;">검사 결과</th>
                        <th style="width: 13%;">참고치</th>
                        <th style="width: 50%;">종합 판정 및 관리 목표</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="td-left"><strong>검사 항목명</strong></td>
                        <td class="td-center"><strong>수치 결과</strong></td>
                        <td class="td-center">참고 수치</td>
                        <td class="td-left"><span class="badge-dark">주의</span>상세 관리 내용 지침</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <!-- 3. 상세 처리 및 지침 섹션 (콜론 정렬 목록 활용) -->
    <div class="section-box">
        <div class="section-title">2. 맞춤 개선 지침</div>
        <ul class="compact-list">
            <li><span class="kv-key">주식:</span><span class="kv-val">내용이 길어져서 두 줄 이상으로 넘어갈 경우 콜론(:) 뒤의 이 위치에 맞춰서 자동으로 다음 줄이 들여쓰기 정렬됩니다.</span></li>
            <li><span class="kv-key">수칙:</span><span class="kv-val">상세 지침 내용 기술.</span></li>
        </ul>
    </div>

    <!-- 4. 푸터 -->
    <footer>요약 보고서 하단 안내문</footer>
</div>

</body>
</html>
```

---

## 3. 중복 제거 & 내용 통합 3대 지침

1. **지표 중복 금지**: 헤더의 대표 지표 바, 통합 검사 표, 개선 처방 박스 간에 동일한 설명을 중복 작성하지 않고 하나의 구획으로 통합합니다.
2. **표 정렬 규칙**: 숫자와 비교 수치는 `center` 정렬, 항목명과 긴 설명은 `left` 정렬합니다.
3. **패널 간격 유지**: `a4-page` 내의 `gap: 5px` 및 `section-box`의 `margin: 0`을 통해 수직 간격이 불필요하게 넓어지거나 좁아지지 않도록 고정합니다.
