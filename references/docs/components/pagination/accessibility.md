# Pagination — 페이지 매김 / 접근성 (accessibility)

- 원문: [pagination / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/pagination/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

페이지 매김은 콘텐츠나 데이터를 여러 페이지로 나누고, 다음 페이지나 이전 페이지로 이동하는 제어를 제공한다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

페이지 매김에는 접근성 주석이 필요 없다. 하지만 Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

<a id="pagination"></a>

#### 페이지 매김

페이지 매김 변형에서 탭 순서는 제어 요소를 왼쪽에서 오른쪽으로 지난다. 포커스가 있으면 선택 입력은 `Space`나 `Up`, `Down` 화살표로 열리며, 화살표는 값 사이도 돈다. `Space`와 `Enter`는 값을 고르고 선택 입력을 닫는다. `Esc`를 눌러도 선택 입력을 닫을 수 있다. 이전·다음 페이지 화살표 버튼은 `Space`나 `Enter`로 실행한다.

![페이지 매김 안의 대화형 요소는 일반적인 Carbon 키보드 동작과 탭 순서를 유지한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-a11y-1.png)

_페이지 매김 안의 대화형 요소는 일반적인 Carbon 키보드 동작과 탭 순서를 유지한다._

페이지 매김이 범위의 양 끝에 있으면 페이지 이동 버튼 중 하나가 무효가 된다. 이때 그 버튼은 다른 비활성 제어처럼 이동하거나 조작할 수 없다.

![페이지 매김이 범위의 시작에 있으면 이전 페이지 버튼이 비활성화되어 이동할 수 없다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-a11y-2.png)

_페이지 매김이 범위의 시작에 있으면 이전 페이지 버튼이 비활성화되어 이동할 수 없다._

<a id="pagination-nav"></a>

#### 페이지 매김 탐색

페이지 매김 탐색 변형에서 탭 순서는 버튼 제어를 왼쪽에서 오른쪽으로 지난다. 페이지 버튼에 포커스가 있으면 `Space`나 `Enter`로 페이지 버튼을 실행하여 현재 페이지를 선택한 버튼으로 바꾼다. 이전·다음 페이지 화살표 버튼에 포커스가 있으면 `Space`나 `Enter`로 실행한다.

![페이지 매김 탐색 안의 대화형 요소는 일반적인 Carbon 키보드 동작과 탭 순서를 유지한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-a11y-3.png)

_페이지 매김 탐색 안의 대화형 요소는 일반적인 Carbon 키보드 동작과 탭 순서를 유지한다._

페이지 매김 탐색에 넘침 줄임표가 있으면, 포커스를 준 뒤 `Space`, `Up` 화살표, `Down` 화살표를 눌러 이동할 페이지를 고르는 선택 메뉴를 연다. `Up`이나 `Down` 화살표로 메뉴의 페이지 선택지 사이를 이동한다. `Space`나 `Enter`로 메뉴에서 페이지를 고르고 메뉴를 닫는다. `Esc`를 눌러도 메뉴를 닫을 수 있다.

![메뉴는 Space, Up 화살표, Down 화살표를 눌러 열고, Space나 Enter로 항목을 골라 닫는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-a11y-4.png)

_메뉴는 Space, Up 화살표, Down 화살표를 눌러 열고, Space나 Enter로 항목을 골라 닫는다._

<a id="labeling"></a>

### 라벨 지정

<a id="pagination"></a>

#### 페이지 매김

페이지 매김의 모든 요소에 고정되거나 시각적으로 분리된 라벨이 있지는 않다. Carbon은 화면에 동적으로 생성되는 글을 이어 붙여 두 번째 선택 입력의 프로그램상 이름을 만든다. Carbon은 아이콘 전용 버튼의 접근 가능한 이름도 제공한다.

![Carbon은 보조 기술에 Page, Previous, Next라는 접근 가능한 이름을 제공한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-a11y-5.png)

_Carbon은 보조 기술에 "Page", "Previous", "Next"라는 접근 가능한 이름을 제공한다._

<a id="pagination-nav"></a>

#### 페이지 매김 탐색

Carbon은 화면에 동적으로 생성되는 글을 이어 붙여 페이지 Ghost 버튼의 프로그램상 이름을 만든다. Carbon은 아이콘 전용 버튼의 접근 가능한 이름도 제공한다.

![Carbon은 보조 기술에 Page, Previous, Next라는 접근 가능한 이름을 제공한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/pagination-a11y-6.png)

_Carbon은 보조 기술에 "Page", "Previous", "Next"라는 접근 가능한 이름을 제공한다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- Carbon은 드롭다운에 `<select>` 요소를 쓴다.
- 추가 고려 사항은 [ARIA 작성 지침](https://www.w3.org/WAI/ARIA/apg/example-index/combobox/combobox-select-only.html)을 참고한다.
