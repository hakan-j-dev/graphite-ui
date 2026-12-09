# Inline loading — 인라인 로딩 / 접근성 (accessibility)

- 원문: [inline-loading / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/inline-loading/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

인라인 로딩 컴포넌트는 데이터를 처리하고 있고 작업이 진행 중임을 시각적 피드백으로 알린다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

인라인 로딩 컴포넌트에는 접근성 주석이 필요 없다. 하지만 Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖의 접근성 고려 사항도 반영하며, 일부는 아래에 설명한다.

인라인 로딩 컴포넌트에는 접근성 주석이 필요 없다. 하지만 Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

인라인 로딩 컴포넌트는 키보드로 조작할 수 없다. 하지만 인라인 로딩이 진행 상태이면 관련 컴포넌트를 일시적으로 대신하거나 비활성화할 수 있다. 예를 들어 인라인 로딩이 버튼 행동의 결과를 보여 주는 동안에는, 로딩 상태가 오류나 완료로 바뀔 때까지 관련 입력 제어와 다른 행동이 비활성화되어 조작할 수 없을 수 있다.

![Submit 버튼이 인라인 로딩 아이콘과 "Submitting" 메시지로 바뀌는 동안 비활성 상태인 Cancel 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-accessibility-1.png)

_인라인 로딩 컴포넌트는 대화형이 아니지만, 의존하는 컴포넌트를 일시적으로 비활성화할 수 있다._

<a id="labeling-and-states"></a>

### 라벨과 상태

인라인 로딩에 표시되는 글이 있으면 Carbon은 그 글을 화면 낭독기 같은 보조 기술에 상태로 제공한다. 글이 없으면 Carbon은 로딩 기호의 대체 텍스트(“loading”)를 제공한다.

!["Submitting..." 글 메시지가 있는 로딩 아이콘](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-accessibility-2.png)

권장: 인라인 로딩 글은 보조 기술에 제공된다.

![로딩 기호가 있고 대체 텍스트 "loading"을 보여 주는 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-accessibility-3.png)

권장: 글이 없으면 Carbon이 로딩 기호의 대체 텍스트를 제공한다.

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- Carbon은 인라인 로딩 글 메시지가 있는 경우 “polite”로 설정한 `aria-live` 영역으로 그 메시지를 전달한다.
- 인라인 로딩에 표시되는 글이 없으면 Carbon은 상태 아이콘의 SVG title로 상태(“active”, “finished”, “error”)를 보조 기술에 전달한다.
