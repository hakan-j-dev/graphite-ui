# Dropdown — 드롭다운 / 사용 지침 (guidelines)

- 원문: [dropdown / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

드롭다운에는 사용자가 고를 수 있는 선택지 목록이 있다. 이 선택으로 폼을 채우거나 콘텐츠를 거르거나 정렬할 수 있다.

<a id="overview"></a>

## 개요

여러 기능을 지원하는 드롭다운 변형은 세 가지다. 드롭다운, 다중 선택, 콤보 상자다.

> AI 라벨이 있는 [드롭다운](https://react.carbondesignsystem.com/?path=/story/components-dropdown--with-ai-label), [콤보 상자](https://react.carbondesignsystem.com/?path=/story/components-combobox--with-ai-label), [다중 선택](https://react.carbondesignsystem.com/?path=/story/components-multiselect--with-ai-label)이 이제 안정 단계다. 이 추가 기능은 컴포넌트의 시각적 모양을 바꾸며, 컴포넌트에 AI가 있으면 AI 설명 가능성 기능을 넣는다. 자세한 내용은 [AI 존재 표시](guidelines.md#ai-presence) 절을 참고한다.

<a id="when-to-use"></a>

### 사용할 때

드롭다운은 전체 페이지 폼, 모달, 사이드 패널에서 쓸 수 있다. 드롭다운 컴포넌트는 페이지의 콘텐츠를 거르거나 정렬하는 데 쓴다. 선택 입력(select) 컴포넌트를 꾸민 버전이며 필요에 따라 스타일을 바꿀 수 있다.

<a id="when-not-to-use"></a>

### 사용하지 않을 때

<a id="limited-options"></a>

#### 적은 선택지

고를 선택지가 두 개이면 드롭다운을 쓰지 않는 것이 모범 사례다. 이때는 [라디오 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/code) 그룹을 쓴다.

<a id="nesting"></a>

#### 중첩

드롭다운을 중첩하거나 지나치게 복잡한 정보를 보여 주는 데 쓰지 않는다. 선택지는 최대한 단순하게 유지한다.

<a id="form-based-or-mobile-platform"></a>

#### 폼 중심 또는 모바일 플랫폼

경험의 대부분이 폼 중심이거나 모바일 플랫폼에서 자주 쓰이면 [선택 입력](../select/guidelines.md)을 고려한다. HTML 기본 select는 데이터를 제출할 때 더 쉽게 작동하고 모바일 플랫폼에서도 쓰기 더 쉽다.

<a id="variants"></a>

### 변형

| 변형                                   | 목적                                                                 |
| -------------------------------------- | -------------------------------------------------------------------- |
| [Dropdown](guidelines.md#dropdown)     | 사용자가 목록에서 선택지 하나를 고르게 한다.                         |
| [다중 선택](guidelines.md#multiselect) | 사용자가 목록에서 선택지 여러 개를 고르고 거를 수 있게 한다.         |
| [콤보 상자](guidelines.md#combo-box)   | 사용자가 큰 목록에서 선택지를 고르거나 직접 맞춤 값을 입력하게 한다. |

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

드롭다운은 네 부분으로 구성된다. 라벨이나 도움말 글 같은 보조 글, 필드, 메뉴, 메뉴 안의 선택지다. 라벨과 도움말 글은 사용자가 선택할 때 충분히 알고 결정하도록 안내할 수 있다.

**기본**

![기본 스타일 드롭다운 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-1.png)

**유동형**

![유동형 스타일 드롭다운 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-1-fluid-1.png)

1. **라벨:** 드롭다운 선택지 목록에 무엇이 있을지 사용자에게 알리는 글이다.
2. **도움말 글:** 사용자가 알맞은 선택을 하도록 돕는 보조 글이다.
3. **필드:** 드롭다운이 열려 있든 닫혀 있든 계속 보인다.
4. **메뉴:** 고를 수 있는 선택지 목록이며 열림 상태로 보인다.
5. **선택지:** 사용자가 고를 수 있는 항목이며 메뉴 안에 다른 항목과 함께 보인다.
6. **상위 체크박스:** 다중 선택 드롭다운에서 메뉴 안의 모든 선택지를 고르는 데 쓴다.

<a id="styling"></a>

### 스타일

드롭다운 입력의 스타일은 기본형과 유동형 두 가지다. 기능은 같지만 생김새가 달라 쓰는 곳이 달라진다.

| 스타일 | 생김새                                                                       | 사용 사례                                                                                                  |
| ------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 기본   | 라벨이 입력 필드 바깥 위에 있는 전통적인 스타일이다.                         | 입력 컴포넌트 사이에 여백이 필요할 때, 또는 공간이 귀하고 작은 컴포넌트가 필요한 productive 상황에서 쓴다. |
| 유동형 | 라벨이 입력 필드 안에 있고 사용자 입력 글과 위아래로 쌓이는 대안 스타일이다. | expressive 상황, 유동형 폼, 둘러싸인 공간, 도구 막대 같은 복잡한 컴포넌트에 붙여 쓸 때 쓴다.               |

![기본형과 유동형 드롭다운 스타일](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-formatting-1.png)

_왼쪽은 기본 스타일 입력, 오른쪽은 유동형 스타일 입력이다._

<a id="sizing"></a>

### 크기 지정

기본 드롭다운의 높이 크기는 네 가지다. extra small, small, medium, large이다. 드롭다운 크기를 여러 가지 지원하면 레이아웃을 구성할 때 더 유연하다. 하지만 같은 페이지의 모든 폼 컴포넌트에는 같은 크기를 쓴다. 예를 들어 medium 크기 드롭다운을 쓰면 텍스트 입력, 버튼 등도 같은 크기를 쓴다. 확실하지 않으면 기본 medium 높이를 쓴다.

| 크기             | 높이(px/rem) | 사용 사례                                                                                                                  |
| ---------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Extra small (xs) | 24 / 1.5     | 세로 공간이 부족하거나 레이아웃이 좁은 영역에서 사용한다.                                                                  |
| Small (sm)       | 32 / 2       | 공간이 좁거나 길고 복잡한 폼에 드롭다운을 둘 때 쓴다.                                                                      |
| Medium (md)      | 40 / 2.5     | 기본 크기이며 가장 흔히 쓰는 크기다.                                                                                       |
| Large (lg)       | 48 / 3       | 쓸 수 있는 공간이 넉넉할 때 이 크기를 고른다. 보통 단순한 폼에서, 또는 필터처럼 드롭다운이 페이지에 단독으로 있을 때 쓴다. |

![기본 스타일의 드롭다운 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-2.png)

_기본 스타일의 드롭다운 크기_

메뉴가 열리면 메뉴의 각 선택지는 필드와 높이가 같아야 한다.

![드롭다운 필드와 선택지 크기의 관계](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-4.png)

_드롭다운 필드와 선택지 크기의 관계_

<a id="fluid-inputs-heights"></a>

#### 유동형 입력 높이

유동형 드롭다운의 입력 높이는 하나뿐이지만 메뉴 항목 크기는 기본과 압축 두 가지다.

| 유동형 크기 | 높이(px/rem) | 사용 사례                                                         |
| ----------- | ------------ | ----------------------------------------------------------------- |
| 기본        | 64 / 4       | expressive 상황에서 메뉴 선택지가 적을 때 쓴다.                   |
| 압축        | 40 / 2.5     | 메뉴 선택지가 많아 스크롤 없이 한 번에 더 많이 보여야 할 때 쓴다. |

![유동형 스타일의 드롭다운 크기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-3-fluid.png)

_유동형 스타일의 드롭다운 크기_

<a id="width"></a>

#### 너비

드롭다운에는 최소·최대 너비가 없다. 맥락에 알맞게 너비를 맞춤 설정할 수 있다.

<a id="placement"></a>

### 배치

필드 컨테이너는 페이지의 다른 폼 컴포넌트와 세로로 정렬해야 한다. 그리드 열에 맞붙일지 거터에 걸칠지는 사용하는 드롭다운 스타일에 따라 다르다.

![권장: 입력 라벨이 페이지의 다른 글과 정렬되도록 기본 스타일 입력 드롭다운을 그리드에 맞춘다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-4-do-1.png)

권장: 권장: 입력 라벨이 페이지의 다른 글과 정렬되도록 기본 스타일 드롭다운 컨테이너를 그리드에 맞붙인다.

![비권장: 기본 스타일 드롭다운을 그리드 거터에 걸치지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-4-dont-1.png)

비권장: 비권장: 기본 스타일 드롭다운을 그리드 거터에 걸치지 않는다.

![권장: 유동형 컴포넌트는 사이에 간격 없이 서로 맞붙여 둔다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-4-do-fluid-1.png)

권장: 권장: 유동형 컴포넌트는 사이에 간격 없이 서로 맞붙여 둔다.

![비권장: 유동형 컴포넌트 사이에 세로나 가로 간격을 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-4-dont-fluid-1.png)

비권장: 비권장: 유동형 컴포넌트 사이에 세로나 가로 간격을 두지 않는다.

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="label-text"></a>

#### 라벨 글

- 라벨 글은 드롭다운 선택지 목록에 무엇이 있을지 사용자에게 알린다.
- 라벨 글은 한 줄로 제한하여 짧고 간결하게 유지한다.
- 드롭다운 필드에 자리 표시 글을 쓰려고 라벨 글을 없애지 않는다. 가능하면 언제나 라벨을 넣기를 강력히 권장한다.

<a id="helper-text"></a>

#### 도움말 글

- 도움말 글은 사용자가 드롭다운 메뉴에서 알맞은 선택을 하도록 돕는 관련 정보다.
- 도움말 글은 드롭다운 필드에 포커스가 있을 때 항상 볼 수 있으며 라벨 아래에 나타난다.

![보조 라벨, 도움말 글이 있거나 없는 드롭다운](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-5.png)

<a id="field-placeholder-text"></a>

#### 필드 자리 표시 글

- 목록에서 아직 선택지를 고르지 않았을 때 드롭다운 필드에 자리 표시 글을 보여 주는 것은 선택 사항이다. 목록에서 선택지를 고르면 글이 사라지므로 중요한 정보를 자리 표시 글에 넣지 않는다. 중요한 정보는 항상 보이는 드롭다운 라벨 글이나 도움말 글에 둔다.
- 드롭다운 필드에는 명확하고 간결한 자리 표시 글로 드롭다운과 상호작용하는 방법을 알린다. 예를 들어 드롭다운의 자리 표시 글로 "Choose an option"을 흔히 쓴다.

<a id="option-text"></a>

#### 선택지 글

- 드롭다운 선택지 글은 짧고 정확해야 하며 설명적이지 않아야 한다.
- 드롭다운 안에 장식 이미지나 아이콘을 쓰지 않는다.
- 선택지는 가나다(알파벳) 순으로 보여 주기를 권장한다.

<a id="parent-checkbox-text"></a>

#### 상위 체크박스 글

- 상위 체크박스 글도 선택지 중 하나이므로 행동으로 설명하지 않는다.
- 상위 체크박스는 "All"이라는 단어로 설명한다.
- 또는 "All roles"처럼 설명하는 단어를 하나 더 붙여 메뉴의 선택지를 설명할 수 있다.

![상위 체크박스 콘텐츠 지침](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-16.png)

<a id="optional-versus-required-fields"></a>

### 선택 필드와 필수 필드

드롭다운은 여러 요인에 따라 선택이나 필수로 표시할 수 있다. 자세한 내용은 폼 [사용법](../form/guidelines.md#optional-versus-required-fields) 탭 안내를 참고한다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

드롭다운에 여러 줄의 글을 쓰지 않는다. 글이 한 줄에 너무 길면 넘치는 부분에 줄임표(…)를 넣고, 툴팁으로 전체 글을 보여 준다. 가능하면 키보드 접근성을 위해 Carbon 툴팁을 쓴다.

![드롭다운 넘침 글 줄임](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10.png)

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="universal-behaviors"></a>

## 공통 동작

이 절의 동작은 모든 변형에 공통이다. 변형마다 고유한 동작은 아래 절을 참고한다.

<a id="direction"></a>

### 방향

드롭다운은 화면의 위치에 따라 위나 아래로 열릴 수 있다. 예를 들어 드롭다운이 화면 아래쪽 가장자리 가까이에 있으면 메뉴가 잘리지 않도록 위로 펼쳐진다. 기본적으로 드롭다운은 아래로 열린다.

<a id="elevation"></a>

### 높이감

드롭다운 메뉴에는 열렸을 때 메뉴 뒤에 놓이는 `box-shadow` 스타일이 있다. 메뉴가 뒤의 콘텐츠보다 더 높이 떠 있는 것처럼 보이게 한다. 넘침 메뉴와 날짜 선택기 달력처럼 메뉴가 겹쳐 나타나는 다른 컴포넌트에도 box-shadow를 쓴다. box-shadow의 SCSS는 `0 2px 6px 0 rgba(0,0,0,.2)`이다.

<a id="scrolling-behavior"></a>

### 스크롤 동작

스크롤 막대가 항상 켜져 있지는 않을 수 있다. 그래서 마지막 선택지 컨테이너 높이의 50%를 보여 주어 메뉴 안에 더 볼 것이 있음을 나타내기를 권장한다. 메뉴 목록의 여섯 번째 선택지부터 스크롤을 시작하기를 권장하지만 사용 사례에 따라 다를 수 있다.

![드롭다운 스크롤 메뉴의 선택지 잘림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-7a-1.png)

<a id="states"></a>

### 상태

드롭다운, 콤보 상자, 다중 선택의 필드와 메뉴에는 **활성**, **마우스 올림**, **포커스**, **오류**, **경고**, **비활성**, **스켈레톤**, **읽기 전용** 상태가 있다. 상태에 관한 자세한 내용은 사양 탭의 [상호작용 상태](specifications.md#interactive-states) 안내를 참고한다.

<a id="vertical-dividers-in-input-fields"></a>

### 입력 필드의 세로 구분선

세로 구분선은 입력 필드 안의 대화형 요소 사이를 시각적으로 나눈다. 세로 구분선은 대화형 요소 두 개 사이에만 있다. 오류 상태, 다른 대화형이 아닌 아이콘, 버튼 같은 대화형이 아닌 요소 사이에는 넣지 않는다.

가장 왼쪽의 대화형 항목 묶음 왼쪽에도 구분선이 있다. 그 옆이 대화형이 아닌 항목이어도 마찬가지다.

![권장: 입력 필드의 대화형 요소 두 개 사이에 세로 구분선을 넣는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-combobox-vertical-divider-do-1.png)

권장: 권장: 입력 필드의 대화형 요소 두 개 사이에 세로 구분선을 넣는다.

![비권장: 입력 필드의 대화형 요소와 대화형이 아닌 요소 사이에 세로 구분선을 넣지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-combobox-vertical-divider-dont-1.png)

비권장: 비권장: 입력 필드의 대화형 요소와 대화형이 아닌 요소 사이에 세로 구분선을 넣지 않는다.

![권장: 입력 필드의 가장 왼쪽 대화형 묶음 왼쪽에 세로 구분선을 넣는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-combobox-vertical-divider-do-3.png)

권장: 권장: 입력 필드의 가장 왼쪽 대화형 묶음 왼쪽에 세로 구분선을 넣는다.

![비권장: 같은 아이콘 묶음에서 어떤 아이콘에는 세로 구분선이 있고 어떤 아이콘에는 없게 일관되지 않게 쓰지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-combobox-vertical-divider-dont-4.png)

비권장: 비권장: 같은 아이콘 묶음에서 어떤 아이콘에는 세로 구분선이 있고 어떤 아이콘에는 없게 일관되지 않게 쓰지 않는다.

![권장: 입력 필드의 가장 왼쪽 대화형 묶음 왼쪽에 세로 구분선을 넣는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-ai-combobox-vertical-divider-do-1.png)

권장: 권장: 입력 필드의 가장 왼쪽 대화형 묶음 왼쪽에 세로 구분선을 넣는다.

![비권장: 같은 아이콘 묶음에서 어떤 아이콘에는 세로 구분선이 있고 어떤 아이콘에는 없게 일관되지 않게 쓰지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/usage-ai-combobox-vertical-divider-dont-1.png)

비권장: 비권장: 같은 아이콘 묶음에서 어떤 아이콘에는 세로 구분선이 있고 어떤 아이콘에는 없게 일관되지 않게 쓰지 않는다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 갈매기형 아이콘을 클릭하거나 필드 안 어디를 클릭해도 드롭다운 메뉴를 열 수 있다. 갈매기형 아이콘을 클릭하거나 메뉴 밖을 클릭하면 메뉴가 닫힌다.

**기본**

![기본 드롭다운의 닫힘·열림 상태 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-8a-1.png)

**유동형**

![유동형 드롭다운의 닫힘·열림 상태 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-8a-fluid-1.png)

- 선택지를 고르려면 선택지 컨테이너 안 어디든 클릭한다.

**기본**

![기본 드롭다운 메뉴 선택지의 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-8b-1.png)

**유동형**

![유동형 드롭다운 메뉴 선택지의 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-8b-fluid-1.png)

- `multiselect` 드롭다운에서 선택한 선택지를 모두 지우려면 태그 안 값 옆의 “x” 아이콘을 클릭한다.

![다중 선택 드롭다운 태그 지우기 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-8c-1.png)

- `combo box`나 필터 가능한 다중 선택 드롭다운에서 선택한 값을 지우려면 필드 입력 글 오른쪽의 “x” 아이콘을 클릭한다.

![콤보 상자와 필터 가능한 드롭다운의 지우기 클릭 대상](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-8d-1.png)

<a id="keyboard"></a>

#### 키보드

드롭다운 컴포넌트와 그 변형인 다중 선택과 콤보 상자는 `Tab`으로 이동하고, 선택지는 `Up`과 `Down` 화살표 키로 이동한다. 하지만 컴포넌트를 열고 선택지를 고르는 키는 변형마다 다르다. 키보드 상호작용에 관한 자세한 내용은 [접근성 탭](accessibility.md)을 참고한다.

<a id="dropdown"></a>

## 드롭다운

사용자가 미리 정해진 선택지 목록에서 하나를 골라야 할 때 드롭다운을 쓴다. 드롭다운은 다른 선택지를 제공하는 가장 알맞은 기본 방법이다. 화면 공간이 부족할 때도 좋은 선택이다.

**기본**

![기본 드롭다운의 닫힘·열림 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-9a-1.png)

**유동형**

![유동형 드롭다운의 닫힘·열림 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-9a-fluid-1.png)

- 메뉴에서 선택지를 고르면 메뉴가 닫히고, 선택한 선택지 글이 필드의 자리 표시 글을 대신한다. 메뉴를 다시 열면 선택지는 제자리에 남아 있다.

![드롭다운 선택됨 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-9b-1.png)

<a id="multiselect"></a>

## 다중 선택

사용자가 미리 정해진 선택지 목록에서 여러 개를 골라야 할 때 다중 선택을 쓴다. 다중 선택은 사용자가 여러 기준으로 페이지의 콘텐츠를 거르거나 정렬해야 할 때 좋은 선택이다. 목록의 각 선택지에는 여러 개를 고를 수 있도록 체크박스 아이콘이 있다.

<a id="making-a-selection"></a>

### 선택하기

- 기본적으로 드롭다운은 닫혀 있을 때 필드에 자리 표시 글을 보여 준다. 닫힌 필드를 실행하면 선택지 메뉴가 열린다.
- 각 선택지의 글 왼쪽에는 체크박스 입력이 있다.
- 선택지를 고르는 동안 메뉴는 열려 있다. 필드나 드롭다운 밖을 클릭하거나, `Esc`를 누르거나, 탭으로 컴포넌트를 벗어나면 메뉴가 닫힌다.

**기본**

![기본 다중 선택 드롭다운의 닫힘·열림 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10a-1.png)

**유동형**

![유동형 다중 선택 드롭다운의 닫힘·열림 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10a-fluid-1.png)

<a id="selecting-all"></a>

### 모두 선택

상위 선택지에 연결된 상위 체크박스로 사용자는 목록의 모든 선택지를 고를 수 있다. 상위 체크박스 요소는 다중 선택 드롭다운에만 쓰지만, 모든 다중 선택 드롭다운에 반드시 있어야 하는 것은 아니다.

- 상위 선택지의 아래 선은 안쪽 여백 없이 드롭다운 메뉴 끝까지 이어진다.
- 모두 선택 버튼의 배경 채움은 선택해도 바뀌지 않으며 활성 상태와 같은 배경을 유지한다

상위 체크박스에는 세 번째 상태인 미확정 상태가 있으며, 선택지가 전부가 아니라 일부만 선택되었을 때 나타난다.

- 미확정 상태를 클릭하면 모든 선택지가 지워진다.
- 선택 안 된 체크박스를 클릭하면 모든 선택지가 선택된다.
- 선택된 체크박스를 클릭하면 모든 선택지가 지워진다.

필터처럼 모두 고르는 것과 아무것도 고르지 않는 것이 같은 뜻인 상황에서는 상위 체크박스를 쓰지 않기를 권장한다.

![다중 선택의 모두 선택과 일부 선택](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-17.png)

<a id="clearing-all"></a>

### 모두 지우기

목록에서 선택한 선택지를 모두 지우려면 필터 태그에 마우스를 올리고 값 옆의 “x”(또는 `close`) 아이콘을 클릭한다. 의미를 분명히 하도록 사용자가 “x” 아이콘에 마우스를 올리면 브라우저 툴팁이 나타나 클릭 결과를 알린다. 개별 선택지의 선택을 해제하려면 각 선택지의 체크박스를 해제한다.

![다중 선택 드롭다운 태그 지우기 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10c-1.png)

**기본**

![기본 필터 가능 드롭다운의 닫힘·열림 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10d-1.png)

**유동형**

![유동형 필터 가능 드롭다운의 닫힘·열림 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10d-fluid-1.png)

<a id="filtering"></a>

### 필터링

긴 선택지 목록을 좁혀 고르려는 선택지를 찾을 때 필터링을 쓴다.

- 기본적으로 필터 가능한 다중 선택 드롭다운은 닫혀 있을 때 필드에 자리 표시 글을 보여 준다.
- 필드에 마우스를 올리면 글 커서가 나타난다.

**기본**

![기본 필터 가능 드롭다운의 닫힘·열림 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10d-1.png)

**유동형**

![유동형 필터 가능 드롭다운의 닫힘·열림 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10d-fluid-1.png)

- 필드 안 어디든 클릭하면 메뉴가 열리고, 입력을 시작하여 선택지 목록을 거를 수 있다. 입력한 글자로 시작하는 선택지가 보인다.
- 필드에 글을 입력하면 필드 안 글 오른쪽에 닫기(x) 아이콘이 나타난다. 이 아이콘은 필드에 입력한 글을 모두 지운다.

![필터 가능 드롭다운에서 입력하고 거른 열린 메뉴](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10e-1.png)

- 메뉴에서 선택지를 고르면 필드 안 글 왼쪽에 선택한 선택지 수가 있는 태그가 나타난다.
- 선택한 선택지는 가나다(알파벳·숫자) 순으로 메뉴 맨 위로 옮겨 간다.
- 기본 다중 선택 드롭다운처럼 사용자가 선택해도 메뉴는 닫히지 않는다.

**기본**

![기본 필터 가능 드롭다운의 선택됨 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10f-1.png)

**유동형**

![유동형 필터 가능 드롭다운의 선택됨 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-10f-fluid-1.png)

<a id="combo-box"></a>

## 콤보 상자

사용자가 하나를 골라야 하지만 선택지 목록이 매우 길거나 미리 정해지지 않았을 때 콤보 상자를 쓴다. 콤보 상자로 사용자는 제안된 선택지 목록에서 고르거나 직접 맞춤 값을 입력할 수 있다. 콤보 상자는 목록을 채우는 데이터가 데이터베이스에서 올 수 있을 때 유용하다.

![콤보 상자의 닫힌 활성 상태와 마우스 올림 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-11a-1.png)

- 필드 안 어디든 클릭하면 메뉴가 열리고, 사용자는 입력하며 선택지 목록을 추려 볼 수 있다. 사용자가 입력하는 동안 가장 잘 맞는 선택지가 강조된다.
- 닫기(x) 아이콘은 입력을 지우고, 사용자가 입력하는 동안 자동 완성이 선택지를 좁힌다.

![콤보 상자에 입력하면 선택지 강조가 메뉴의 일치 항목으로 이동한다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-11b-1.png)

- 선택지를 고르면 메뉴가 닫히고 선택한 선택지가 자리 표시 글을 대신한다.

**기본**

![기본 콤보 상자의 선택됨 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-11c-1.png)

**유동형**

![유동형 콤보 상자의 선택됨 상태](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-11c-fluid-1.png)

<a id="entering-a-custom-value"></a>

### 맞춤 값 입력

콤보 상자에서 사용자는 미리 정해진 선택지 목록에 없는 맞춤 값이나 고유한 값을 입력할 수 있다.

- 원하는 선택지가 목록에 없으면 사용자는 필드에 맞춤 값을 바로 입력하기 시작할 수 있고, 입력하는 동안 선택지가 걸러진다.
- 새 맞춤 값을 저장하려면 마우스로 필드 밖을 클릭하거나 키보드에서 `Tab`이나 `Enter`를 누른다.
- 저장하면 자리 표시 글이 입력한 맞춤 값으로 바뀐다.

![기본 콤보 상자에 맞춤 값 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-11d-1.png)

<a id="dropdown-versus-select"></a>

### 드롭다운과 선택 입력

드롭다운과 선택 입력 컴포넌트는 기능과 스타일이 다르다.

- 드롭다운 컴포넌트의 바탕 코드는 디자인 시스템에 맞게 스타일을 입힌다. 선택 입력 컴포넌트의 생김새는 사용하는 브라우저가 정한다.
- 폼에서, 한 번에 여러 선택지를 고를 때, 페이지의 콘텐츠를 거르거나 정렬할 때 드롭다운 컴포넌트를 쓴다. 선택 입력 드롭다운에는 필터링이나 다중 선택 기능이 없다.
- 경험의 대부분이 폼 중심이면 선택 입력 드롭다운 컴포넌트를 쓴다. 이 상황에서도 맞춤 드롭다운을 쓸 수 있지만, 데이터를 제출할 때는 기본 select가 기본 폼과 더 쉽게 작동한다.
- 경험을 모바일에서 자주 쓴다면 선택 입력 드롭다운 컴포넌트를 쓴다. 기본 select 드롭다운은 플랫폼의 기본 제어를 써서 더 쓰기 쉽다.

<a id="dropdown-versus-combo-box"></a>

### 드롭다운과 콤보 상자

드롭다운과 콤보 상자는 비슷해 보이지만 기능이 다르다.

- 드롭다운 목록에서는 선택한 선택지가 항상 보이고, 다른 선택지는 클릭하여 목록을 열면 보인다.
- 콤보 상자는 표준 목록 상자나 드롭다운 목록을 결합한 것이다. 사용자가 입력 필드 안에 입력하여 입력한 값과 일치하는 선택지를 찾게 한다.

<a id="modifiers"></a>

## 수정 옵션

<a id="inline"></a>

### 인라인

드롭다운을 다른 콘텐츠와 한 줄에 둘 때는 인라인 수정자를 쓴다. 인라인 드롭다운에 보이는 라벨을 더하면 드롭다운 왼쪽에 한 줄로 나타나야 한다. 보이는 라벨이 없으면 인라인 드롭다운에 알맞은 접근성 라벨을 제공해야 한다. 인라인은 드롭다운과 다중 선택 컴포넌트의 수정자일 뿐이며 필터 기능은 없다.

![대시보드 안의 인라인 드롭다운](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-usage-12.png)

<a id="ai-presence"></a>

## AI 존재 표시

드롭다운과 그 변형에는 입력에 AI 라벨이 있을 때 AI 시각 스타일을 적용하는 수정 옵션이 있다. 이 컴포넌트들의 AI 변형은 일반 버전과 똑같이 작동하며 AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

**기본**

![기본 드롭다운의 AI 존재 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-ai-presence-default-1.png)

**유동형**

![유동형 드롭다운의 AI 존재 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-ai-presence-fluid-1.png)

<a id="revert-to-ai"></a>

### AI 값으로 되돌리기

드롭다운은 사용자의 상호작용에 따라 AI 변형과 AI가 아닌 변형 사이를 오갈 수 있다. 사용자가 AI가 제안한 콘텐츠를 직접 바꾸면 입력이 AI 변형에서 AI가 아닌 변형으로 바뀐다. 편집한 뒤에도 사용자는 AI 값으로 되돌리기 버튼으로 처음 AI가 생성한 콘텐츠로 돌아갈 수 있어야 한다.

**기본**

![기본 드롭다운의 AI 되돌리기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-ai-revert-default-1.png)

**유동형**

![유동형 드롭다운의 AI 되돌리기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/dropdown-ai-revert-fluid-1.png)

<a id="related"></a>

## 관련 컴포넌트

<a id="checkbox"></a>

### 체크박스

체크박스는 목록에서 고를 선택지가 여러 개일 때 쓴다. 사용자는 선택지를 0개, 1개, 또는 몇 개든 고를 수 있다. 자세한 안내는 [체크박스](../checkbox/guidelines.md) 지침을 참고한다.

<a id="form"></a>

### 폼

폼은 사용자가 데이터를 제공하거나 옵션을 구성하게 하는 관련 입력 제어의 그룹이다. 자세한 안내는 [폼](../form/guidelines.md) 지침을 참고한다.

<a id="radio-button"></a>

### 라디오 버튼

라디오 버튼은 서로 배타적인 선택지 그룹에서 하나만 고를 수 있을 때 쓴다. 자세한 안내는 [라디오 버튼](../radio-button/guidelines.md) 지침을 참고한다.

<a id="select"></a>

### 선택 입력

선택 입력은 선택지 목록이 하나이고 폼에서 데이터를 제출하려고 그중 하나만 고를 수 있을 때 쓴다. 자세한 안내는 [선택 입력](../select/guidelines.md) 지침을 참고한다.
