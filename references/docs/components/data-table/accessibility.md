# Data table — 데이터 표 / 접근성 (accessibility)

- 원문: [data-table / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

데이터 표는 데이터를 효율적으로 정리하고 보여 준다. 데이터 표 컴포넌트는 제품 사용자에게 필요한 추가 기능으로 맞춤 구성할 수 있다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

데이터 표 변형은 세 가지이며 상호작용이 다르다. 열 정렬 같은 선택 기능은 어느 변형에나 나타날 수 있다. 표 [페이지 매김](../pagination/guidelines.md)은 별도 컴포넌트로 다룬다.

![정렬 가능한 표의 키보드 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-accessibility-1.png)

정렬 가능한 표에서는 열 헤더를 `Tab`으로 이동하고 `Space`나 `Enter`로 정렬한다.

<a id="controls-inside-tables"></a>

### 표 안의 제어 요소

데이터 셀의 모든 대화형 제어 요소는 탭 순서에 있고 일반 키보드 조작을 유지한다. 펼칠 수 있는 표 행에도 적용되며, 이 행은 [아코디언](../accordion/guidelines.md)과 같은 방식으로 작동한다.

![탭 순서가 표 행 펼침 아이콘을 차례로 지난 뒤 펼친 행 안의 링크로 간다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-accessibility-2.png)

표 안의 링크, 입력, 그 밖의 대화형 제어 요소는 평소처럼 키보드로 조작한다.

<a id="labeling-and-updates"></a>

### 라벨과 갱신

열을 정렬할 수 있으면 마우스 올림이나 포커스 때 정렬 기호가 나타난다. 정렬된 열은 정렬이 풀릴 때까지 표시를 유지한다.

![Rule 열 헤더에 포커스가 있고 정렬 가능 아이콘이 보이며, Status 열 헤더에는 'sorted ascending' 아이콘이 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-accessibility-3.png)

정렬 표시는 마우스 올림과 포커스 때 나타난다. 정렬된 열은 시각적으로 표시된다.

<a id="design-recommendations"></a>

## 디자인 권장 사항

표를 정렬할 수 있다는 시각적 표시가 항상 보이지 않으므로, 디자이너는 표를 정렬 가능한 열 헤더로 구현해야 하는지 주석을 단다.

![헤더 행에 'sortable headers' 주석이 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/datatable-accessibility-4.png)

표를 정렬할 수 있으면 주석을 단다.

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 이 점을 기억한다.

- 열 정렬 표시는 `aria-sort`로 프로그램상 연결한다
- [접근 가능한 이름 지정](https://able.ibm.com/rules/archives/latest/doc/en-US/aria_accessiblename_exists.html)을 지키도록 `Table` 컴포넌트에 `aria-label`, `aria-labelledby`, `title` 중 하나를 제공한다
- 추가 고려 사항은 [ARIA 작성 지침](https://www.w3.org/TR/wai-aria-practices-1.2/#table)을 참고한다
