# Inline loading — 인라인 로딩 / 사용 지침 (guidelines)

- 원문: [inline-loading / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/inline-loading/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

인라인 로딩 컴포넌트는 데이터를 처리하고 있고 작업이 진행 중임을 시각적 피드백으로 알린다.

<a id="overview"></a>

## 개요

인라인 로딩 스피너는 행동을 처리하고 있음을 나타낸다. 서버 쪽 과정의 구체적인 내용은 드러내지 않지만, 요청이 진행 중임을 알려 사용자를 안심시킨다.

인라인 로딩이 도움이 되는 흔한 행동은 상당한 데이터 처리가 따르는 생성, 수정, 삭제 작업이다. 인라인 로딩은 표 안, Primary·Secondary 버튼 클릭 뒤, 모달 안 등 여러 맥락에 나타날 수 있다.

<a id="when-to-use"></a>

### 사용할 때

- 즉시 수행할 수 없고 처리에 짧은 시간만 걸리는 모든 행동에 인라인 로딩 컴포넌트를 쓴다.
- 상태처럼 적은 양의 데이터를 가져오거나 새로 고칠 때 쓴다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

- 전체 페이지 로딩에는 인라인 로딩을 쓰지 않는다. 대신 스켈레톤 상태를 쓴다.
- 첫 페이지 로딩이나 새로 고침이 아니면 한 번에 둘 이상의 항목이나 행동에 인라인 로딩을 실행하지 않는다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![인라인 로딩 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-anatomy.png)

1. **로딩 상태**: 로딩 진행의 상태(active, inactive, finished, error)를 나타낸다.
2. **라벨(선택)**: 로딩 상태를 설명하는 보조 글이다.

<a id="placement"></a>

### 배치

인라인 로딩이 콘텐츠를 일시적으로 대신할 때는 대신한 콘텐츠와 같은 자리에 나타나고 같은 정렬을 유지해야 한다.

![인라인 로딩 배치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-alignment.png)

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="label-optional"></a>

#### 라벨(선택)

- 행동을 설명하는 로딩 글은 선택 사항이지만 권장한다. 공간이 부족하거나 글이 필요 없다고 판단하면 애니메이션만 보여 줄 수 있다.
- 라벨은 수행 중인 행동의 상태를 설명해야 한다. 예를 들어 폼을 저장하는 동안 상태가 active이면 라벨은 “Saving …”이어야 한다.
- 로딩 상태가 finished로 바뀌면 라벨도 바뀌어야 한다. 예를 들어 저장이 끝나면 “Saved”가 된다.
- 로딩 상태가 error로 바뀌면 라벨도 바뀌어 오류나 실패가 일어났음을 사용자에게 알려야 한다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

인라인 로딩에는 네 가지 상태가 있다. inactive, active, finished, error다.

![인라인 로딩 상태 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-states-style.png)

<a id="inactive"></a>

#### 비진행(inactive)

비진행 로딩 상태는 불러오는 데이터가 없을 때다. 비진행 상태에는 시각적 표시가 없다.

<a id="active"></a>

#### 누름

진행(active) 로딩 상태는 행동이 아직 진행 중임을 나타낸다.

<a id="finished"></a>

#### 완료(finished)

완료 로딩 상태는 행동이 성공적으로 끝났음을 나타낸다. 성공 상태는 1.5초 동안 유지된 뒤 선택 함수 `onSuccess`를 호출한다. `onSuccess` 함수로 새 데이터를 다시 가져오거나, 모달을 닫거나, 폼을 초기화한다. 함수를 지정하지 않으면 성공 상태가 계속 유지된다.

<a id="error"></a>

#### 오류

오류 로딩 상태는 행동이 성공적으로 끝나지 않았음을 나타낸다. 오류가 나면 인라인 로딩 컴포넌트는 비진행 상태가 되고, 인라인 알림이나 폼 안의 오류 처리가 나타나야 한다.

<a id="interactions"></a>

### 상호작용

버튼이 로딩 중일 때 버튼과 연결된 모든 대화형 요소는 비활성화한다. 예를 들어 사용자가 모달의 버튼을 클릭해 정보를 제출하면 버튼 자체가 로딩 상태를 보여 주고 행동이 끝날 때까지 비활성화된다. 그래서 사용자가 과정 중에 버튼과 다시 상호작용할 수 없다.

![비활성 요소가 있는 인라인 로딩 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-interactions.png)

<a id="modifiers"></a>

## 수정 옵션

인라인 로딩 아이콘이 라벨에서 맥락을 얻을 수 있으면 보이는 라벨 없이 단독으로 쓸 수 있다. 필드 입력 안에서 이렇게 가장 흔히 쓴다.

![단독 스피너 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-modifier-1.png)

<a id="related"></a>

## 관련 컴포넌트

컴포넌트

- [로딩](../loading/guidelines.md)
- [파일 업로더](../file-uploader/guidelines.md)

패턴

- [스켈레톤 상태](../../patterns/loading.md#skeleton-states)
- [로딩 패턴](../../patterns/loading.md)
