# Contained list — 포함 목록 / 접근성 (accessibility)

- 원문: [contained-list / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/contained-list/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

포함 목록은 비슷하거나 관련된 콘텐츠를 묶으며 읽기 전용 정보나 대화형 정보를 담을 수 있다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

기본 포함 목록은 대화형이 아니지만 여러 변형에 키보드 조작이 있다. 모든 대화형 변형에서 `Tab` 키로 이동하고 `Space`와 `Enter`로 컴포넌트를 실행한다. 사용자는 각 항목이 클릭 가능한지, 행동 버튼(예: 'delete')이 있는지와 관계없이 목록의 모든 실행 가능한 항목 사이를 탭으로 이동한다. 목록 항목마다 탭 정지 위치가 여러 개일 수 있다.

![사용자가 클릭 가능한 포함 목록의 각 행으로 탭 이동한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-accessibility-1.png)

_클릭 가능한 포함 목록에서 각 목록 항목은 탭 정지 위치이며 Enter나 Space로 실행한다._

![사용자가 클릭 가능한 포함 목록의 각 행으로 탭 이동한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-accessibility-2.png)

_포함 목록의 각 행에 버튼이 있으면 버튼이 탭 순서에 있다._

![사용자가 클릭 가능한 포함 목록의 첫 행으로 탭 이동한 뒤, 같은 행 끝의 실행 가능한 항목으로 탭 이동한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-accessibility-3.png)

_포함 목록에 클릭 가능한 행과 행동 항목이 모두 있으면 각 행에 탭 정지 위치가 여러 개 있다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

다음 경우에는 디자인 주석이 필요하다.

<a id="indicate-when-the-contained-list-is-clickable"></a>

### 포함 목록이 클릭 가능한지 표시한다

포함 목록의 항목이 클릭 가능하다는 시각적 표시는 항상 보이지 않는다. 개발자가 디자인에서 기본 포함 목록과 구분하도록, 목록의 각 행이 클릭 가능하도록 의도했는지 주석으로 단다. 각 행의 클릭 가능한 버튼은 눈으로 알아볼 수 있으므로 주석이 필요 없다.

![포함 목록 두 개. 첫 번째에는 &quot;clickable rows&quot;라는 분홍색 주석이 있고, 두 번째는 각 행에 버튼이 있으며 주석이 없다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/contained-list-accessibility-5.png)

_포함 목록의 행이 클릭 가능하면 주석을 단다. 각 행의 버튼만 실행 가능하면 주석을 달지 않는다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 포함 목록은 목록(보통 `<ul>`)으로 구현하고 각 항목은 `<li>`다. 목록 제목은 `aria-labelledby`로 목록과 연결한다.
- 조작 가능한 모든 변형은 클릭 가능한 목록이든 행동 항목이 있는 목록이든 `<li>`의 자식으로 구현한 `<button>`이다.
