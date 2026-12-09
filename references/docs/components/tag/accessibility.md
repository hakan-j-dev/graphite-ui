# Tag — 태그 / 접근성 (accessibility)

- 원문: [tag / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/tag/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

태그는 설명하는 키워드로 항목에 라벨을 달고, 분류하고, 정리하도록 돕는다. 콘텐츠를 더 쉽게 찾고, 거르고, 관리하게 한다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

읽기 전용 태그는 탭 순서에 없고 대화형이 아니며 포커스를 받지 않는다.

닫을 수 있는 태그는 탭 순서에 있고 닫기 아이콘 주변에 포커스를 받는다. `Enter`나 `Space`를 누르면 태그가 닫힌다. 태그에서 탭으로 벗어나면 포커스가 탭 순서의 다음 요소로 옮겨 간다.

![닫을 수 있는 태그의 키보드 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-accessibility-dismissible.png)

선택 가능한 태그는 탭 순서에 있고 각 태그 주변에 포커스가 보인다. `Enter`나 `Space`를 누르면 선택이 켜지고 꺼진다.

![선택 가능한 태그의 키보드 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-accessibility-selectable.png)

조작형 태그는 탭 순서에 있고 각 태그 주변에 포커스가 보인다. `Enter`나 `Space`를 누르면 관련 태그가 더 나타난다.

![조작형 태그의 키보드 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-accessibility-operational.png)

<a id="design-recommendations"></a>

## 디자인 권장 사항

디자인 주석은 필요 없지만 다음 사항을 기억한다.

태그 제목이 너무 길어 태그 컨테이너의 사용 가능한 공간에 맞지 않으면 제목을 줄임표로 잘라 낼 수 있다. 마우스로는 마우스 올림 때 브라우저 툴팁으로 전체 제목을 보여 준다. 키보드로는 포커스 때 툴팁으로 전체 제목을 보여 준다. 사용 사례에 가장 알맞게 제목의 시작, 가운데, 끝 중 한 곳을 잘라 낸다.

![잘린 태그 제목을 마우스는 마우스 올림 때, 키보드는 포커스 때 툴팁으로 보여 준다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tag-usage-overflow.png)

_잘린 태그 제목을 마우스는 마우스 올림 때, 키보드는 포커스 때 툴팁으로 보여 준다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 이 점을 기억한다.

- 닫을 수 있는 태그에 `onClick` 기능을 더하지 않고, 상호작용은 태그의 닫기 아이콘에만 둔다.
- 조작형 태그 안에 버튼을 중첩하지 않는다. 버튼 중첩을 피하도록 `as` 속성으로 요소 태그를 바꾸는 것을 고려한다.
