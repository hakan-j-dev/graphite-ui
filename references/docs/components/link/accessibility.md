# Link — 링크 / 접근성 (accessibility)

- 원문: [link / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/link/accessibility)
- 원문 갱신일: 2026-09-28
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

링크는 탐색 요소로 쓴다. 사용자를 다른 사이트, 자원, 같은 페이지의 다른 구역 같은 다른 위치로 이동시킨다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

키보드 상호작용에 관한 주석은 필요 없다. 모든 링크는 탭 순서에 있고 표준 키로 실행한다. 항상 밑줄이 있지 않은 Carbon 링크는 포커스 때 밑줄이 생긴다.

![링크는 Tab 키로 이동하고 Enter 키로 실행한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-accessibility-1.png)

_링크는 Tab 키로 이동하고 Enter 키로 실행한다._

<a id="contrast"></a>

### 대비

Carbon의 링크 글과 방문한 링크 글 색은 배경과의 최소 대비 기준 4.5:1을 충족한다. Carbon은 주변 본문과 구분되는 링크 색과 방문한 링크 색도 쓴다.

![방문한 링크 글은 배경과 주변 본문 모두와 충분한 대비가 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-accessibility-2.png)

_링크 글은 배경과 주변 본문 모두와 충분한 대비가 있다._

![일반적인 링크와 맥락을 주는 글 사이의 연결을 주석으로 단다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-accessibility-3.png)

_방문한 링크 글은 배경과 주변 본문 모두와 충분한 대비가 있다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

<a id="ensure-link-context"></a>

### 링크 맥락을 보장한다

디자인에서 "read more" 같은 일반적인 링크 이름을 쓰면 고유하게 만드는 것을 고려한다. 그렇지 않으면 디자인에서 맥락을 주는 다른 글과의 연결을 주석으로 단다. 그러면 개발자가 접근성을 높이는 방식으로 구현할 수 있다. [Equal Access Toolkit의 링크 글 항목](https://www.ibm.com/able/toolkit/design/content/link-text/)을 참고한다.

![일반적인 링크와 맥락을 주는 글 사이의 연결을 주석으로 단다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link_accessibility-3.png)

_일반적인 링크와 맥락을 주는 글 사이의 연결을 주석으로 단다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- "read more" 같은 일반적인 링크는 `aria-describedby`나 `aria-labelledby`(여러 문자열을 이어 붙일 때)로 다른 맥락 글과 연결한다. 자세한 내용은 [Equal Access Toolkit 안내](https://www.ibm.com/able/toolkit/develop/text-equivalents/link-text/)를 참고한다.
- 추가 고려 사항은 [ARIA 작성 지침](https://www.w3.org/WAI/ARIA/apd/patterns/link/)을 참고한다.
