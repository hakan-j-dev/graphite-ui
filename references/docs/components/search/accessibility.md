# Search — 검색 / 접근성 (accessibility)

- 원문: [search / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/search/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

검색으로 사용자는 단어나 구를 입력하여 관련 콘텐츠를 찾을 수 있다. 페이지나 메뉴를 거쳐 탐색할 필요를 줄인다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon의 검색 컴포넌트는 검색에 필요한 기본 입력 수단을 제공한다. 입력에는 접근성 주석이 필요 없지만, 검색 메시지와 결과를 접근 가능하게 하려면 디자인 주석이 필요하다.

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖의 접근성 고려 사항도 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

검색 컴포넌트는 탭 순서에 있고, 포커스가 있으면 사용자는 검색 입력에 바로 입력할 수 있다. `Enter`를 누르면 입력한 글을 검색어로 제출하고, `Esc`를 누르면 지운다. 입력을 시작하면 취소 아이콘('x')이 나타난다. 이 아이콘은 다음 탭 정지 위치가 되며, 클릭이나 `Space`, `Enter` 키로 입력 필드를 지우는 또 다른 방법을 준다.

![검색 입력은 다른 입력처럼 탭 순서에 있다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-accessibility-1.png)

_검색 입력은 다른 입력처럼 탭 순서에 있다._

![사용자는 Esc를 누르거나 입력 안에 나타나는 X 버튼을 실행하여 입력을 지울 수 있다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-accessibility-2.png)

_사용자는 Esc를 누르거나 입력 안에 나타나는 X 버튼을 실행하여 입력을 지울 수 있다._

검색 컴포넌트의 변형은 돋보기 아이콘 뒤에 숨겨 두는, 항상 보이지 않는 텍스트 입력을 쓴다. 한 변형에서는 사용자가 아이콘 전용 버튼을 실행하면 검색 입력이 나타나고 포커스가 들어간다. 다른 변형에서는 아이콘이 포커스를 받으면 입력이 드러나고 포커스가 바로 검색 입력으로 들어간다. 입력 안에 들어가면 위에서 설명한 상호작용은 모든 변형이 같다.

![돋보기 아이콘을 실행하면 검색 입력이 나타나는 변형](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-accessibility-3.png)

_돋보기 아이콘을 실행하면 검색 입력이 나타나는 변형_

![돋보기가 포커스를 받으면 검색 입력이 나타나는 변형](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-accessibility-4.png)

_돋보기가 포커스를 받으면 검색 입력이 나타나는 변형_

<a id="role-and-label"></a>

### 역할과 라벨

Carbon은 검색 상호작용 전체에 "search" `role`을 지정한다. 검색 입력과 아이콘("search"), 취소 아이콘("clear search input")에 보이지 않는 라벨도 제공한다.

![검색 영역, 입력 이름, 지우기 버튼을 모두 Carbon이 반영한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/search-accessibility-5.png)

_검색 영역, 입력 이름, 지우기 버튼을 모두 Carbon이 반영한다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

Carbon은 기본, 능동, 집중의 세 가지 검색 유형을 설명하는 [검색 패턴](../../patterns/search.md)을 제공한다. 각 유형은 Carbon 검색 컴포넌트가 제공하는 기본 검색 입력 수단에서 시작한다. 하지만 검색 유형마다 제안이나 결과를 보여 주는 방식이 다르며, 모두 접근성 고려 사항이 있다. 디자이너가 접근성을 위해 고려하고 주석으로 달아야 할 큰 영역은 세 가지다.

- 검색 제안과 입력 예측
- 검색 결과와 상태(예: "25 results found", "no results found")
- 결과 탐색

이 안내는 앞으로 갱신하여 이 접근성 요구에 관한 구체적인 문서를 제공할 예정이다.

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 검색 기능을 담은 div에는 `role="button"`을 준다.
- 입력의 숨긴 라벨의 기본값은 "search"다.
- 입력은 `role="searchbox"`인 `type="text"`다. `type="search"`를 써도 같으며 유효하다.
- 추가 고려 사항은 [Mozilla 검색 입력 문서](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/search)를 참고한다.
