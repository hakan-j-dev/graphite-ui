# Toggletip — 토글팁 / 접근성 (accessibility)

- 원문: [toggletip / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/toggletip/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

토글팁은 사용자 행동으로 실행되면 추가 정보를 보여 주거나 숨기며, 대화형 요소를 담을 수 있다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 토글팁 컴포넌트에 이미 접근성을 반영했다. 디자이너는 토글팁의 콘텐츠만 지정하면 된다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

토글팁은 트리거로 정보 아이콘 버튼을 쓴다. 이 버튼은 탭 순서에 있고 `Enter`나 `Space`로 실행한다. 실행하면 팁이 열리고 닫히며, 포커스는 트리거에 남는다.

토글팁에 대화형 요소가 있으면 `Tab`을 눌러 토글팁의 첫 컴포넌트로 포커스를 옮긴다. 토글팁에 대화형이 아닌 글만 있거나 포커스가 토글팁의 마지막 컴포넌트에 있으면 `Tab`을 누를 때 토글팁이 닫히고 포커스가 페이지의 다음 탭 정지 위치로 옮겨 간다. `Esc`를 눌러도 열린 토글팁이 닫히며, 포커스가 툴팁 안에 있었으면 트리거로 돌아간다.

![정보 아이콘과 툴팁 요소는 탭 순서에 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggletip-accessibility-1.png)

_토글팁을 여는 정보 아이콘 버튼은 페이지 탭 순서에 있으며, 열린 토글팁 안의 대화형 요소도 마찬가지다._

![Enter나 Space로 토글팁을 열고 Esc로 닫는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/toggletip-accessibility-2.png)

_토글팁은 정보 아이콘 버튼을 실행하면 나타나고, 아이콘을 다시 실행하거나, Esc를 누르거나, 탭으로 토글팁을 벗어나면 사라진다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 아이콘 버튼에는 `aria-label="Show information"`이 있다.
- 버튼은 `aria-expanded`로 토글팁 표시 여부를 설정하고 `aria-controls`로 콘텐츠로의 탐색을 처리한다.
