# Progress bar — 진행 막대 / 접근성 (accessibility)

- 원문: [progress-bar / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

진행 막대는 과정의 상태와 소요 시간에 관한 피드백을 주어, 사용자가 진행 상황과 예상 대기 시간을 이해하도록 돕는다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖의 접근성 고려 사항도 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

진행 막대 자체는 키보드로 조작할 수 없다. 하지만 진행 막대가 진행 중이면 의존하는 컴포넌트를 일시적으로 비활성화할 수 있다. 예를 들어 진행 막대로 파일 업로드를 보여 주면, 진행 막대 상태가 오류나 완료로 바뀔 때까지 Upload 버튼이 비활성화된다.

![Uploading file 진행 막대가 진행 중인 동안 비활성 상태인 Upload file 버튼 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-accessibility-1.png)

_진행 막대는 대화형이 아니지만, 의존하는 컴포넌트를 일시적으로 비활성화할 수 있다._

<a id="labelling-and-states"></a>

### 라벨과 상태

진행 막대 위의 라벨과 아래의 선택 사항인 도움말 글은 보조 기술에 전달된다. 도움말 글의 변화는 상태 갱신으로 프로그램상 제공된다.

!["uploading file" 라벨과 "48% uploaded" 도움말 글이 보조 기술에 전달된다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-accessibility-2.png)

_라벨, 진행 막대의 상태, 아래의 선택 사항인 도움말 글이 모두 보조 기술에 전달된다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

아래에 보인 특정 경우에는 디자인 주석이 필요하다. 하지만 표준 진행 막대 컴포넌트에는 Carbon이 이미 접근성을 반영했다.

<a id="provide-status-for-indeterminate-and-errored-progress-bars"></a>

### 미확정 진행 막대와 오류 진행 막대의 상태를 제공한다

미확정 진행 막대는 진행 정도를 측정하지 않으므로 과정이 끝났을 때 사용자에게 프로그램상 알릴 수 없다. 또한 진행 막대의 어느 변형도 오류 상태를 보조 기술에 프로그램상 알릴 수 없다. 두 결과에 관한 정보는 모두 진행 막대 아래의 도움말 글로 보여 줘야 한다.

![오류 진행 막대와 성공 진행 막대가 각각 "Invalid file format"과 "File uploading succeeded" 도움말 글을 보여 준다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progress-bar-accessibility-3.png)

_진행 막대가 오류이거나 미확정이면 도움말 글이 필요하다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 이 점을 기억한다.

- 로딩 컴포넌트는 ARIA 1.1 progressbar 패턴으로 구현한다. 확정 진행 막대는 ARIA `role="progressbar"`를 출력하고, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`로 불러온 백분율을 화면 낭독기 사용자에게 전달한다.
- 진행 막대가 애플리케이션의 특정 부분이나 영역의 로딩을 보여 주면, 관련 요소에 `aria-busy="true"`와 `aria-describedby="[progressbar-id]"`를 설정하여 보조 기술이 이 관계를 사용자에게 올바르게 전달하게 한다.
- 진행 막대가 어떤 과정을 나타내는지 사용자에게 완전히 분명할 때만 라벨을 숨긴다. 그래도 화면 낭독기가 읽을 알맞은 라벨은 전달해야 한다.
- Carbon은 `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-busy`로 진행 막대의 상태를 제공한다. 이 속성의 지원이 일관되지 않으므로 Carbon은 도움말 글이 있는 컨테이너에 `aria-live="polite"`도 지정한다.
- Carbon은 `aria-labelledby`와 `aria-describedby`로 라벨과 도움말 글을 컴포넌트와 연결한다.
- 빨간 오류 SVG 아이콘과 초록 성공 SVG 아이콘에는 `aria-hidden="true"`가 설정되어 있다. 도움말 글과 aria 속성이 같은 정보를 주기 때문이다.
