# 📄 a4-mono

> **A4 Single-Page 100% Pure White Monochrome Report Style Guide & Agent Skill**  
> **A4 세로 1장 100% 화이트 배경 흑백 모노크롬 리포트 및 문서 제작 규격**

[English](#english) | [한국어](#한국어)

---

<p center>
  <img src="preview.jpg" alt="a4-mono preview" width="600" />
</p>

---

<a name="english"></a>
## 🌐 English

`a4-mono` is a specialized design system and AI agent skill for generating professional, minimalist, single-page A4 monochrome reports (e.g., medical health checkups, executive summaries, diagnostic reports) with **zero emojis, 100% pure white backgrounds, clean black borders, and elegant Korean/CJK typography**.

### ✨ Key Features

1. **100% Pure White Background (`#ffffff !important`)**
   - Zero color gradients or background fills.
   - Distinct sections built purely using sharp black borders (`border: 1px solid #000000`).
2. **No Emojis Policy (No Emojis)**
   - Strict ban on emojis and unnecessary icons.
   - Clean presentation using typography, numerical data, hyphens, and structured badges (`[Attention]`).
3. **Single-Page Compact Layout (`A4 Portrait`)**
   - Exact `@page { size: A4 portrait; margin: 6mm; }` specifications.
   - Precise typography tuning (9.5px - 10px, line-height 1.36) guaranteeing overflow-free single-page printing.
4. **Typography & Colon Alignment (`Noto Serif KR`)**
   - Elegant CJK serif typography with `Noto Serif KR`.
   - Flexbox key-value lists with automatic indent alignment after colons (`:`).

---

<a name="한국어"></a>
## 🇰🇷 한국어

`a4-mono`는 건강검진 결과보고서, 경영 요약 문서, 정밀 진단 리포트 등을 **이모지 없이 100% 순수 화이트 배경, 검은색 라인, 고풍스러운 Noto Serif KR 서체**를 활용하여 **A4 세로 1장** 규격으로 작성하는 디자인 스타일 가이드이자 에이전트 스킬입니다.

### ✨ 주요 특징

1. **100% 순수 화이트 배경 (`#ffffff !important`)**
   - 어떠한 배경 색상이나 그라데이션을 사용하지 않습니다.
   - 선명한 검은색 테두리 라인(`1px / 1.5px solid #000000`)으로만 깔끔하게 구획을 구분합니다.
2. **이모지 전면 금지 (No Emojis)**
   - 모든 형태의 이모지 및 화려한 아이콘을 배제합니다.
   - 텍스트, 숫자, 대시(`-`), 사각형 배지(`[주의]`)로만 정갈하고 전문적인 분위기를 연출합니다.
3. **A4 세로 1장 콤팩트 레이아웃 (`A4 Portrait`)**
   - `@page { size: A4 portrait; margin: 6mm; }` 표준 가이드 적용.
   - 폰트 크기(9.5px~10px)와 행간(1.36)을 정교하게 제어하여 인쇄 시 2페이지로 넘어가거나 왜곡되지 않습니다.
4. **서체 및 콜론(`:`) 뒤 자동 정렬 (`Noto Serif KR`)**
   - Noto Serif KR (본명조) 서체 적용.
   - Flexbox 기반의 콜론(`:`) 뒤 내용 자동 들여쓰기 정렬 기술 적용.

---

## 🚀 Quick Usage (사용법)

### Agent Skill Registration
Copy or reference `SKILL.md` in your AI agent skills folder (`~/.agents/skills/a4-mono/SKILL.md`).

```bash
git clone https://github.com/kdhchgo-bit/a4-mono.git ~/.agents/skills/a4-mono
```

### HTML Template Usage
Include `sample.html` or inspect `SKILL.md` for the standard template layout.

---

## 📜 License
MIT License
