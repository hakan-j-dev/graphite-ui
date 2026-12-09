# Tooltip — 툴팁 / 접근성 (accessibility)

- 원문: [tooltip / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/tooltip/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

툴팁은 마우스 올림이나 포커스 때 추가 정보를 보여 주며, 사용자에게 의미를 분명히 하는 도움 되고 맥락에 맞는 필수가 아닌 안내를 준다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon의 툴팁은 마우스 올림과 포커스로 접근할 수 있다. 디자이너는 툴팁의 글 콘텐츠만 주석으로 달면 된다.

Carbon이 상호작용을 내장하므로 키보드 조작에 관한 주석은 필요 없다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

툴팁의 주된 용도는 아이콘 전용 버튼의 글 라벨을 보여 주는 것이다. 각 버튼은 페이지 탭 순서에 있으므로 버튼이 포커스를 받으면 툴팁이 자동으로 나타난다. 사용자가 버튼에서 포커스를 옮기거나 `Esc`를 누르면 툴팁이 사라진다. 툴팁에는 글만 있고 대화형이 아니므로 다른 키보드 조작이 없다.

정의 툴팁은 용어나 글 구절에 관한 정보를 준다. 트리거 역할을 하는 글에는 점선 밑줄이 있다. 트리거가 포커스를 받으면 정의 툴팁이 나타난다. 버튼 툴팁처럼 정의 툴팁도 `Esc`를 누르거나 트리거에서 벗어나면 닫힌다. 아이콘 전용 버튼은 일반 상호작용을 유지한다. 아이콘 전용 버튼은 일반 상호작용을 유지하며 클릭하거나 `Enter`, `Space`를 눌러 실행할 수 있다. 정의 툴팁 트리거는 포커스나 마우스 올림을 받는 용도로만 있으며 그 밖에는 대화형이 아니다.

![툴팁은 포커스 때 나타나고 Esc를 누르거나 트리거에서 탭으로 벗어나면 사라진다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-accessibility-tab-1.png)

_툴팁은 트리거가 포커스를 받으면 나타나고 트리거에서 탭으로 벗어나면 사라진다._

![Esc는 툴팁을 닫는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-accessibility-tab-2.png)

_정의 툴팁과 아이콘 전용 버튼 툴팁 모두 Esc를 눌러 닫을 수 있다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

<a id="annotate-the-text-for-the-tooltip"></a>

### 툴팁의 글을 주석으로 단다

디자이너가 글을 지정하지 않으면 개발자가 툴팁을 구현할 가능성이 낮아진다. 이름이나 기능이 분명히 정해진 아이콘(예: Bold, Italics)을 제외한 모든 아이콘 전용 버튼에는 툴팁이 필요하다. 디자이너는 디자인에 툴팁을 넣거나 [아이콘 전용 버튼](../button/accessibility.md#labeling)에 주석을 달아 글을 제공할 수 있다. 정의 툴팁 콘텐츠의 길이와 스타일은 [사용법 안내](guidelines.md)를 참고한다.

![검색 아이콘 전용 버튼에 search 툴팁이 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-accessibility-tab-3-do.png)

권장: 권장: 툴팁에 나타날 글을 지정한다.

![탐색의 아이콘 전용 버튼에 툴팁이나 주석이 없다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tooltip-accessibility-tab-3-dont.png)

비권장: 비권장: 툴팁이나 이름 주석이 없는 아이콘 전용 버튼을 쓰지 않는다.

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 툴팁을 담은 span에는 `aria-hidden="true"`와 함께 `tooltip` 역할이 있다.
- 트리거는 `aria-labelledby`로 툴팁 글을 읽게 한다.
- 추가 고려 사항은 [ARIA 작성 지침](https://w3c.github.io/aria-practices/#tooltip)의 툴팁 패턴을 참고한다.
