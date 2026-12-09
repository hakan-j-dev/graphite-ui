# Text toolbar — 텍스트 도구 모음

- 원문: [Text toolbar](https://www.carbondesignsystem.com/building-blocks/core/patterns/text-toolbar)
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

텍스트 도구 모음은 텍스트 편집, 키워드 검색, 파일 첨부, 링크 삽입을 위한 버튼과 메뉴를 제공한다.

<a id="overview"></a>

## 개요

텍스트 도구 모음은 가로로 묶어 배치한 버튼과 메뉴의 집합이다. 이 컨트롤은 주로 텍스트 편집 기능을 제공한다. 도구 모음 아래 텍스트 영역의 편집 가능한 텍스트에 서식 작업과 스타일 변경을 적용할 수 있다. 파일 첨부, 링크 삽입, 키워드 검색도 도구 모음이 제공할 수 있는 추가 기능이다.

사용자의 구체적인 요구에 따라 아이콘 버튼을 추가하거나 제거하여 텍스트 도구 모음을 맞춤 구성할 수 있다. 이 패턴은 다음 옵션을 보여 준다.

**참고:** 이 패턴에 포함된 키워드 검색 개념은 현재 실제 서비스용으로 제공되지 않는다. 이 지침은 현재까지 파악한 내용을 반영한다. 이 패턴에 대한 코드 기여를 받고 있다.

- 다시 실행
- 실행 취소
- 잘라내기
- 복사
- 붙여넣기
- 서체
- 글자 크기
- 굵게
- 기울임꼴
- 밑줄
- 텍스트 색상
- 정렬
- 글머리 기호 목록
- 체크 목록
- 번호 목록
- 들여쓰기 늘리기
- 들여쓰기 줄이기
- 첨부
- 링크
- 검색

<a id="anatomy"></a>

## 구성 요소

![텍스트 도구 모음의 구성 요소](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-anatomy.png)

텍스트 도구 모음의 구성 요소.

1. **작업:** “실행 취소”와 “다시 실행”으로 마지막 변경을 취소하거나 되돌린다. “잘라내기”, “복사”, “붙여넣기”로 텍스트 일부를 텍스트 영역의 다른 곳으로 이동하거나, 클립보드에 복사하거나, 클립보드의 복사한 텍스트를 텍스트 영역의 다른 곳에 붙여 넣는다.
2. **서식:** 텍스트의 서체, 크기, 스타일, 색상을 바꾼다.
3. **문단:** 문단 텍스트의 정렬과 들여쓰기를 선택하고, 글머리 기호 목록·체크 목록·번호 목록을 지정한다.
4. **첨부:** 파일을 첨부하거나 텍스트 문자열에 링크를 삽입한다.
5. **검색:** 기존 텍스트 문단 안에서 키워드를 검색한다.
6. **텍스트 영역:** 편집 가능한 텍스트를 입력하도록 지정한 영역이다.

<a id="when-to-use"></a>

## 사용할 때

텍스트 도구 모음은 사용자가 다음과 같은 여러 작업을 효율적으로 수행하도록 한다.

- 간단한 텍스트 파일을 빠르게 만들고, 편집하고, 저장한다.
- 잘라내기, 복사, 붙여넣기 같은 일반 작업과 텍스트 스타일 서식을 사용하여 텍스트를 편집한다.
- 기본 텍스트 검색을 수행한다.
- 파일을 첨부하거나 텍스트에 링크를 삽입한다.

<a id="behaviors"></a>

## 동작

<a id="states"></a>

### 상태

텍스트 도구 모음은 [아이콘 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines#icon-only-buttons) 스타일을 사용하는 여러 기본 작업으로 구성한다. 작업 버튼에는 일반적으로 사용 가능(enabled), 마우스 올림(hover), 포커스(focus), 활성(active), 비활성(disabled)의 다섯 상태가 있다.

![텍스트 도구 모음 버튼의 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-button-states.png)

텍스트 도구 모음 버튼의 상태.

서체와 글자 크기 메뉴에는 [드롭다운](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines#dropdown) 스타일을 사용한다. 사용자는 원하는 서체와 글자 크기를 쉽게 선택하여 텍스트를 맞춤 설정할 수 있다.

![텍스트 도구 모음의 드롭다운.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-dropdowns.png)

텍스트 도구 모음의 드롭다운.

텍스트 색상 및 문단 정렬 컨트롤을 열면 선택할 수 있는 여러 옵션을 메뉴로 표시한다.

![텍스트 도구 모음의 메뉴.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-menus.png)

텍스트 도구 모음의 메뉴.

<a id="attach-files"></a>

### 파일 첨부

사용자는 자신의 컴퓨터에서 파일을 업로드하여 첨부할 수 있다.

![“첨부” 버튼에 마우스를 올린 상태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-attachment-hover.png)

“첨부” 버튼에 마우스를 올린 상태.

파일을 선택하면 텍스트 영역의 왼쪽 아래에 파일을 불러온다. 닫기 `x` 아이콘을 클릭하여 파일을 제거할 수 있다.

![텍스트 영역에 파일 첨부.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-attachment.png)

텍스트 영역에 파일 첨부.

<a id="embed-links"></a>

### 링크 삽입

텍스트 문자열에 링크를 삽입할 수 있다. 링크를 삽입하려면 링크 버튼을 클릭하여 텍스트 필드를 연다.

![텍스트 링크 삽입.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-link-open.png)

텍스트 링크 삽입.

텍스트 필드에 HTML 링크를 입력한 뒤 링크 버튼을 클릭하여 링크를 삽입한다. 텍스트 필드를 나가려면 닫기 `x` 아이콘 또는 필드 밖의 아무 곳이나 클릭한다. 링크를 편집하거나 삭제하려고 링크 텍스트 필드를 다시 열려면, 커서로 본문 안의 링크 텍스트를 선택한다.

![텍스트 링크 삽입.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-link-embed.png)

텍스트 링크 삽입.

<a id="search"></a>

### 검색

텍스트 영역 안에서 키워드를 검색할 수 있다.

![텍스트 키워드 검색.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-search-flow.png)

텍스트 키워드 검색.

일치하는 검색 결과를 텍스트 영역에서 강조한다. 찾은 결과 수는 검색 막대의 태그 안에 표시한다. 태그 안의 닫기 `x` 아이콘을 클릭하면 검색을 지울 수 있다. 검색을 끝내려면 검색 필드의 닫기 `x` 아이콘 또는 검색 막대 밖의 아무 곳이나 클릭한다.

![텍스트 영역 안에서 일치하는 검색 키워드.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-search-highlight.png)

텍스트 영역 안에서 일치하는 검색 키워드.

<a id="responsiveness"></a>

### 반응형 동작

텍스트 도구 모음의 크기는 max, xlg, lg, md, sm의 각 중단점에 맞춰 유연하게 바뀐다.

![텍스트 도구 모음의 반응형 형태.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-responsive.png)

텍스트 도구 모음의 반응형 형태.

<a id="overflow"></a>

### 넘침

도구 모음의 가로 공간이 부족해지거나 중단점에 맞게 조정할 때는 넘침 메뉴로 여러 컨트롤의 목록을 표시한다.

![넘침 메뉴의 옵션.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-overflow-menu.png)

넘침 메뉴의 옵션.

<a id="saving"></a>

### 저장

텍스트 도구 모음으로 텍스트 파일을 저장하거나 보낼 수 있다. 나중에 다시 편집하도록 초안으로 저장할 수도 있다. 사용 사례에 따라 명시적인 “초안 저장” 버튼으로 저장하거나 자동 저장할 수 있다.

![텍스트 파일 저장.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-save.png)

텍스트 파일 저장.

<a id="accessibility"></a>

## 접근성

<a id="tooltips"></a>

### 툴팁

클릭하면 작업을 수행하는 버튼에는 마우스 올림 및 포커스 상태에서 툴팁을 제공한다.

![텍스트 도구 모음 버튼에 마우스를 올렸을 때의 툴팁.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-toolbar-tooltip.png)

텍스트 도구 모음 버튼에 마우스를 올렸을 때의 툴팁.

<a id="keyboard"></a>

### 키보드

`Tab` 및 `Shift` + `Tab` 키로 포커스를 도구 모음 안팎으로 이동한다.

<a id="when-focus-moves-into-a-toolbar"></a>

#### 포커스가 도구 모음 안으로 이동할 때

- 도구 모음에 처음 진입하면 비활성 상태가 아닌 첫 번째 컨트롤에 포커스를 둔다.
- 이전에 도구 모음에 포커스가 있었다면 마지막으로 포커스가 있던 컨트롤에 다시 포커스를 둘 수 있다. 그렇지 않으면 비활성 상태가 아닌 첫 번째 컨트롤에 포커스를 둔다.

<a id="horizontal-toolbars"></a>

#### 가로 도구 모음

- `Left Arrow` 키로 이전 컨트롤에 포커스를 이동한다.
- `Right Arrow` 키로 다음 컨트롤에 포커스를 이동한다.

<a id="menus"></a>

#### 메뉴

- `Up Arrow` 및 `Down Arrow` 키로 메뉴 안의 여러 옵션을 이동한다.
- `Enter` 키로 메뉴를 열고 닫는다.

<a id="screen-readers"></a>

### 스크린 리더

여러 컨트롤을 시각적으로 하나의 그룹으로 표시한다면 `toolbar` 역할로 그룹의 존재와 목적을 스크린 리더 사용자에게 전달할 수 있다. 컨트롤을 도구 모음으로 묶는 것은 키보드 인터페이스에서 Tab 키로 멈추는 위치의 수를 줄이는 효과적인 방법이기도 하다.

텍스트 도구 모음의 자세한 접근성 지침은 [WAI-ARIA 지침](https://www.w3.org/TR/wai-aria-practices/examples/toolbar/toolbar.html)을 참고한다.

<a id="related"></a>

## 관련 항목

- [버튼](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- [드롭다운](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines#dropdown)
- [파일 업로더](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/guidelines)
- [넘침 메뉴](https://www.carbondesignsystem.com/building-blocks/core/components/menu-buttons/guidelines#overflow-menu)
- [검색](https://www.carbondesignsystem.com/building-blocks/core/components/search/guidelines)
- [텍스트 영역](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines#text-area)

<a id="references"></a>

## 참고 자료

- 3.23 도구 모음, [W3C WAI-ARIA 작성 지침](https://www.w3.org/TR/wai-aria-practices/#toolbar) (W3C Working Group Note, 2019)
- 도구 모음 예제, [W3C WAI-ARIA 디자인 패턴](https://www.w3.org/TR/wai-aria-practices/examples/toolbar/toolbar.html) (W3C Working Group Note, 2019)

<a id="feedback"></a>

## 피드백

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 피드백, 질문, 기능 요청 또는 그 밖의 의견을 남겨 개선에 참여할 수 있다.
