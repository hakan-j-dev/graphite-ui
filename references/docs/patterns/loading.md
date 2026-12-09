# Loading — 로딩

- 원문: [Loading](https://www.carbondesignsystem.com/building-blocks/core/patterns/loading)
- 원문 갱신일: 2026-08-11
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

로딩 패턴은 콘텐츠를 처리하고 있음을 전달한다. 인터페이스가 응답하지 않는 것이 아니라 데이터를 불러오는 중임을 사용자가 이해하도록 돕는다.

<a id="overview"></a>

## 개요

로딩 전략은 요청이 진행 중이라는 확신을 주며 앱의 로딩 시간이 더 짧게 느껴지게 할 수 있다. Nielsen Norman Group의 [연구](https://www.nngroup.com/articles/progress-indicators/)에 따르면 Skeleton 상태와 그 밖의 로딩 표시는 사용자 만족도를 높인다.

이 패턴은 Skeleton 상태, 로딩 표시, 점진적 로딩을 다룬다.

<a id="skeleton-states"></a>

## Skeleton 상태

Skeleton 상태는 컴포넌트의 단순화된 모습이다. 페이지를 처음 불러올 때 화면의 정보가 아직 모두 준비되지 않았음을 나타낸다. 몇 초 동안만 표시하고 컴포넌트와 콘텐츠가 채워지면 사라져야 한다.

![데이터 테이블에서 텍스트를 Skeleton 상태로 표시한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/skeleton.png)

Skeleton 상태의 예시다.

Skeleton 상태는 모션으로 페이지가 멈추지 않았고 여전히 데이터를 불러오고 있음을 전달한다. 이는 [사용자의 불확실성을 줄이는 데](https://www.nngroup.com/articles/progress-indicators/) 도움이 된다.

타일과 구조화된 목록처럼 컨테이너를 이루는 컴포넌트, 데이터 테이블과 카드처럼 데이터를 표시하는 컴포넌트에만 Skeleton을 사용한다. 버튼, 입력 필드, Checkbox, Toggle 같은 행동 컴포넌트는 대부분 Skeleton 상태가 필요하지 않다.

Toast 알림, Overflow 메뉴, Dropdown 항목, 모달 자체, 로더를 Skeleton으로 표현해서는 안 된다. 모달 안의 요소는 Skeleton 상태를 사용할 수 있지만 모달 자체에는 사용하지 않는다.

<a id="loading-indicators"></a>

## 로딩 표시

로딩 표시는 사용자 행동을 처리하고 있다는 신호다. 진행률 표시줄과 달리, 처리 중임만 알리고 얼마나 진행되었는지는 나타내지 않는다. 완료까지 잠깐보다 더 긴 시간이 걸리면 진행 상태 표시를 사용한다.

전체 화면 로딩은 앱 전체가 처리 중임을 알린다. 인라인 로딩은 특정 선택이나 행동이 처리 중임을 나타낸다.

<a id="full-screen-loading"></a>

### 전체 화면 로딩

페이지 전체가 처리 중이면 [Loading 컴포넌트](https://www.carbondesignsystem.com/building-blocks/core/components/loading/guidelines)를 사용한다. 사용자가 데이터를 제출하거나 저장한 뒤 적용하는 경우가 많다.

처리에 몇 분 이상 걸린다면 [알림](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications/notifications)을 함께 제공하는 방식을 검토한다.

![앱에서 진행 상태를 표시하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/larger-loader.png)

앱에서 진행 상태를 표시한 예시다.

| 사용 시점                                    |                                                                                                                                    |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| _행동이 앱을 일시적으로 비활성화함_          | 사용자 행동을 처리하는 동안 앱을 잠시 비활성화해야 한다면 로딩 표시와 전체 화면 오버레이를 사용한다.                               |
| _처리에 몇 초 이상 걸림_                     | 로딩 과정이 앱의 전체 자원을 필요로 하고 잠깐보다 긴 시간이 걸린다면 전체 화면 로딩 표시를 사용한다.                               |
| _사용자가 입력한 데이터를 저장하거나 제출함_ | 사용자 입력 이후의 저장에는 시간이 걸릴 수 있다. 로딩 표시를 사용하면 앱이 처리를 마친 다음 사용자가 작업을 계속하도록 할 수 있다. |

<a id="inline-loading"></a>

### 인라인 로딩

컴포넌트 하나만 처리 중일 때는 인라인 로딩을 사용한다. 예를 들어 관리자가 사용자를 초대할 때 초대 요청을 처리 중임을 인라인 로딩으로 알릴 수 있다.

![인라인 로딩 표시의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-1.gif)

![인라인 로딩 표시의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/inline-loading-1.png)

인라인 로딩 표시의 예시다.

<a id="progressive-loading"></a>

## 점진적 로딩

점진적 로딩은 페이지를 여러 묶음으로 나누어 불러오는 기법이다. 가장 단순한 모습부터 표시하고, 화면에 보이는 영역 전체가 준비될 때까지 더 자세한 내용을 순서대로 불러온다.

첫 묶음에는 페이지의 기본 구조를 나타내는 컨테이너 컴포넌트의 Skeleton, 데이터 기반 텍스트의 Skeleton, 데이터와 무관한 텍스트를 표시한다. 이후 묶음에는 이미지, 현재 화면 밖의 콘텐츠, 대화형 행동 컴포넌트, 데이터 기반 텍스트 등을 포함할 수 있다.

모든 항목에 Skeleton이 필요한 것은 아니다. 준비될 때까지 빈 공간이나 여백으로 표현할 수도 있다. 예를 들어 600×600px 이미지는 이미지가 완전히 준비될 때까지 같은 크기의 빈 영역으로 둘 수 있다.

![점진적 로딩의 첫 단계인 대시보드 Skeleton 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/prog-loading-1.png)

점진적 로딩의 단계다.

![점진적 로딩의 두 번째 단계인 대시보드 Skeleton 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/prog-loading-2.png)

![점진적 로딩의 세 번째 단계인 대시보드 Skeleton 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/prog-loading-3.png)

| 사용 시점                                     |                                                                                        |
| --------------------------------------------- | -------------------------------------------------------------------------------------- |
| _페이지가 느리게 열림_                        | 대시보드처럼 여러 출처에서 데이터를 가져오는 페이지는 불러오는 데 시간이 걸릴 수 있다. |
| _사용자가 테이블의 필터나 세부 조건을 변경함_ | 테이블이 큰 데이터 집합에서 정보를 가져오면 처리에 시간이 걸릴 수 있다.                |

<a id="load-more-options"></a>

## 더 불러오기

처음에는 일부만 표시한 긴 목록을 확장할 때 Load more를 사용할 수 있다. 데이터베이스에서 선택지 목록을 가져오는 경우에도 적합하다. 데이터를 여러 묶음으로 점진적으로 불러올 수 있게 한다.

![Load more의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/load-more.png)

더 불러오기를 제공한 예시다.

<a id="accessibility"></a>

## 접근성

앱이 로딩 중이거나 바쁘거나 멈추거나 처리에 실패하면 화면 읽기 프로그램도 [사용자에게 알려야 한다](https://www.w3.org/WAI/GL/wiki/Notification_of_Loading/Busy).

로딩의 구체적인 접근성 고려사항은 WCAG의 [로딩·처리 중 상태 알림](https://www.w3.org/WAI/GL/wiki/Notification_of_Loading/Busy)을 확인하고, [Loading 컴포넌트](https://www.carbondesignsystem.com/building-blocks/core/components/loading/accessibility)의 접근성 지침을 따른다.

<a id="related"></a>

## 관련 문서

컴포넌트

- [Data table — 데이터 테이블](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)
- [Loading — 로딩](https://www.carbondesignsystem.com/building-blocks/core/components/loading/guidelines)
- [Pagination — 페이지 나누기](https://www.carbondesignsystem.com/building-blocks/core/components/pagination/guidelines)

패턴

- [Empty states — 빈 상태](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states/empty-states)
- [Forms — 폼](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms/forms)
- [Notifications — 알림](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications/notifications)

<a id="references"></a>

## 참고 자료

- Bill Chung, [Skeleton 상태에 관해 알아야 할 모든 것](https://uxdesign.cc/what-you-should-know-about-skeleton-screens-a820c45a571a), Medium UX Collective, 2018년
- Jakob Nielsen, [진행 표시가 느린 시스템의 불편을 줄이는 방법](https://www.nngroup.com/articles/progress-indicators/), Nielsen Norman Group, 2001년
- 웹 콘텐츠 접근성 지침, [로딩·처리 중 상태 알림](https://www.w3.org/WAI/GL/wiki/Notification_of_Loading/Busy), W3C, 2016년

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/carbon/issues/new/choose)에 의견이나 질문, 그 밖의 제안을 남겨 이 패턴의 개선에 참여할 수 있다.
