# Code snippet — 코드 조각 / 사용 지침 (guidelines)

- 원문: [code-snippet / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet/guidelines)
- 원문 갱신일: 2026-09-09
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

코드 조각은 복사하여 코드 파일에 넣을 수 있는 문자열이나 재사용 가능한 작은 코드 블록이다.

<a id="overview"></a>

## 개요

다양한 줄 길이 사용 사례를 돕는 코드 조각 변형이 세 가지 있다. 인라인, 한 줄, 여러 줄이다.

<a id="variants"></a>

### 변형

| 변형                   | 목적                                                  |
| ---------------------- | ----------------------------------------------------- |
| [인라인](#inline)      | 문장이나 문단 안에 한 줄로 쓰는 글 블록               |
| [한 줄](#single-line)  | 코드 한 줄                                            |
| [여러 줄](#multi-line) | 문자열을 더 보거나 덜 보는 기능이 있는 여러 줄의 코드 |

<a id="when-to-use"></a>

### 사용할 때

- 사용자가 글 문자열을 쉽게 복사하게 하거나 핵심 단어를 강조하고 싶을 때 코드 조각을 쓴다.
- 코드 조각은 보통 코드 문서에서 사용자가 빠르게 시작하도록 돕는 데 쓴다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

사용자가 입력 값을 바꾸게 하려면 코드 조각을 쓰지 않는다. 코드 조각은 읽기 전용이다.

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![코드 조각 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-2.png)

- **조각 글:** 코드 줄이나 블록이다.
- **복사 버튼(선택):** 코드를 클립보드로 복사하는 아이콘 버튼이다.
- **더 보기 버튼(선택):** 코드 조각을 펼치거나 접어 코드 줄을 더 많이 또는 더 적게 보여 주는 Ghost 버튼이다.

<a id="placement"></a>

### 배치

코드 조각 컨테이너는 페이지의 다른 폼 컴포넌트와 함께 그리드에 세로로 맞춘다.

**참고:** 인라인 코드 조각은 본문 안에 놓인다.

![권장: 코드 조각 컨테이너를 그리드에 맞춘다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-2-do-1.png)

권장: 권장: 코드 조각 컨테이너를 그리드에 맞춘다.

![비권장: 코드 조각 글을 그리드에 맞추고 컨테이너를 걸쳐 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-2-don't-1.png)

비권장: 비권장: 코드 조각 글을 그리드에 맞추고 컨테이너를 걸쳐 두지 않는다.

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="snippet-text"></a>

#### 조각 글

사용자가 클립보드로 복사해도 코드가 깨지지 않도록 올바른 문법을 쓰는지 확인한다.

<a id="copy-button-tooltip"></a>

#### 복사 버튼 툴팁

복사 버튼에는 툴팁이 함께 있어야 한다. 툴팁 피드백 글은 간결해야 하며 사용자가 복사 버튼을 클릭했을 때 수행된 행동을 설명한다. 기본적으로 "Copied to clipboard"라는 글을 보여 준다.

<a id="show-more-button"></a>

#### 더 보기 버튼

Ghost 버튼 글은 사용자가 클릭했을 때 버튼이 보여 주거나 숨길 내용을 설명해야 한다. 기본적으로 "Show more"나 "Show less"라는 글을 보여 준다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="universal-behaviors"></a>

## 공통 동작

<a id="copy-to-clipboard"></a>

### 클립보드로 복사

코드 조각에는 기본적으로 제공된 코드를 클립보드로 복사하는 기능이 있다. 복사 아이콘에는 항목을 클립보드로 복사하는 데 성공했다고 알리는 확인 툴팁이 함께 있어야 한다. 복사 기능은 선택 사항이며 사용 사례에 필요 없으면 없앨 수 있다.

![코드 조각의 클립보드 복사 툴팁](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-4.png)

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

인라인 코드 조각은 조각 자체의 어디를 클릭해도 복사할 수 있다.

![인라인 코드 조각의 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-4a-1.png)

한 줄 코드 조각은 "copy" 아이콘을 클릭하여 복사할 수 있다. 브라우저에서 글을 직접 선택하고 문맥 메뉴(오른쪽 클릭)에서 "copy"를 고를 수도 있다.

![한 줄 코드 조각의 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-4b-1.png)

여러 줄 코드 조각은 복사 아이콘을 클릭하거나, 글을 직접 선택하고 오른쪽 클릭으로 "copy"를 골라 복사할 수 있다.

![여러 줄 코드 조각의 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-4c-1.png)

<a id="keyboard"></a>

#### 키보드

**복사 버튼:**

- 인라인 코드 조각, 그리고 한 줄·여러 줄 조각의 복사 버튼은 `Tab`을 눌러 포커스를 줄 수 있다.
- `Space`나 `Enter`를 눌러 복사 기능을 실행할 수 있다.
- 복사를 실행한 뒤에도 맥락이 바뀌지 않으므로 포커스는 버튼에 남는다.

**더 보기 버튼:**

- 여러 줄 코드 조각의 "Show more" Ghost 버튼은 `Tab`을 눌러 포커스를 줄 수 있다.
- Ghost 버튼에 포커스가 있을 때 `Space`나 `Enter`를 누르면 코드를 더 보거나 덜 본다.

추가 키보드 상호작용은 [접근성 탭](accessibility.md)을 참고한다.

<a id="inline"></a>

## 인라인

인라인 코드 조각은 본문 안에서 쓴다. 인라인 코드 조각은 복사할 중요한 핵심 단어를 강조하고 긴 본문을 훑어보기 쉽게 한다. 인라인 코드 조각이 여러 줄로 이어지지 않게 한다.

![맥락 속 인라인 코드 조각](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-6.png)

<a id="single-line"></a>

## 한 줄

한 줄로 보여 줄 수 있는 더 긴 코드 문자열에는 한 줄 코드 조각을 쓴다.

![맥락 속 한 줄 코드 조각](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-6a-1.png)

<a id="single-line-overflow-content"></a>

### 한 줄의 넘치는 콘텐츠

한 줄 코드 조각의 글이 길면 가로 스크롤로 넘친다.

![글이 넘치는 한 줄 코드 조각](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-6b-1.png)

<a id="multi-line"></a>

## 여러 줄

여러 줄의 코드를 보여 줄 때는 여러 줄 코드 조각을 쓴다.

![글이 넘치는 여러 줄 코드 조각](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-7a-1.png)

<a id="multi-line-overflow-content"></a>

### 여러 줄의 넘치는 콘텐츠

<a id="show-more-button"></a>

#### 더 보기 버튼

여러 줄 코드 조각에 Show more Ghost 버튼을 더해 코드 줄을 더 많이 또는 더 적게 보여 줄 수 있다. 레이아웃의 공간이 부족하면 이 기능을 쓴다.

![펼친 여러 줄 코드 조각과 접은 여러 줄 코드 조각](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-7b-1.png)

<a id="vertical-scroll"></a>

#### 세로 스크롤

코드가 아홉 줄보다 많으면 코드 조각에 세로 스크롤을 적용할 수도 있다.

<a id="horizontal-scroll"></a>

#### 가로 스크롤

터미널 명령은 흔히 긴 문자열이며 한 줄에만 나타나야 한다. 이런 긴 문자열에는 가로 스크롤을 적용하여 상자의 정해진 너비를 유지한다.

<a id="modifiers"></a>

## 수정 옵션

<a id="light"></a>

### Light

해당 테마의 UI 배경이 아닌 배경 위에 코드 조각을 쓸 때는 `light` 속성 수정자를 쓴다. light 속성은 코드 조각의 배경 색상 토큰을 `$field-01`에서 `$field-02`로 바꾼다.

![light 속성을 적용한 한 줄 코드 조각](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/code-snippet-usage-9.png)
