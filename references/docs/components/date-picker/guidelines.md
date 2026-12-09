# Date picker — 날짜 선택기 / 사용 지침 (guidelines)

- 원문: [date-picker / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

날짜·시간 선택기로 사용자는 날짜와 시간을 하나 또는 범위로 선택할 수 있다.

<a id="overview"></a>

## 개요

날짜 선택기로 사용자는 과거, 현재, 미래 날짜를 고를 수 있다. 사용자에게 요청하는 날짜의 종류에 따라 가장 알맞은 날짜 선택기(단순형이나 달력형)가 정해진다. 시간 선택기는 사용자가 특정 시간을 고르도록 돕는다. 지역이나 필요에 따라 시간 선택기의 형식을 맞춤 설정할 수 있다.

<a id="when-to-use"></a>

### 사용할 때

- 사용자에게 정확한 날짜·시간, 대략적인 날짜·시간, 기억하기 쉬운 날짜·시간을 물을 때
- 작업 일정을 잡을 때

<a id="variants"></a>

### 변형

| 변형                                 | 목적                                                                                                                                                                                    |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [단순 날짜 입력](#simple-date-input) | 생년월일처럼 사용자가 쉽게 기억하여 날짜를 예상하는 데 달력이 필요 없을 때 쓴다. 입력 필드로만 구성된다.                                                                                |
| [달력 선택기](#calendar-pickers)     | 사용자가 날짜와 다른 날의 관계를 알아야 하거나 날짜가 바뀔 수 있을 때 달력 선택기(단일이나 범위)를 쓴다. 사용자는 달력 위젯에서 날짜를 보고 고르거나 텍스트 필드에 직접 입력할 수 있다. |
| [시간 선택기](#time-pickers)         | 사용자에게 특정 시간을 입력하게 할 때 쓴다.                                                                                                                                             |

<a id="formatting"></a>

## 형식

<a id="anatomy-of-date-pickers"></a>

### 날짜 선택기의 구조

**기본**

![기본 날짜 선택기 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-anatomy.png)

**유동형**

![유동형 날짜 선택기 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-anatomy-fluid.png)

1. **라벨**: 제어 요소로 무엇을 해야 하는지 사용자에게 알린다.
2. **날짜 필드**: 사용자가 날짜를 직접 입력하는 텍스트 입력 필드다.
3. **날짜 형식**: 형식 안내는 필드 아래의 도움말 글로 두거나 라벨과 한 줄에 둔다.
4. **아이콘**: `calendar` 아이콘은 달력 메뉴를 쓸 수 있음을 나타낸다.
5. **달력**: 날짜를 선택할 수 있는 메뉴다.
6. **월·연도 제어**: 사용자가 과거와 미래 기간을 이동하게 한다.
7. **이전·다음 달 제어**: 사용자가 한 달씩 앞뒤로 이동하게 한다.
8. **요일**: 한 주의 요일이다.
9. **일**: 그 달의 날이다. 날 스타일은 [달력 변형](#calendar-variants)을 참고한다.

<a id="anatomy-of-a-time-picker"></a>

### 시간 선택기의 구조

**기본**

![기본 시간 선택기 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-anatomy.png)

**유동형**

![유동형 시간 선택기 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-anatomy-fluid.png)

1. **라벨**: 제어 요소로 무엇을 해야 하는지 사용자에게 알린다.
2. **시·분 필드**: 사용자가 원하는 시간의 시와 분을 입력하는 텍스트 입력 필드다.
3. **AM/PM 선택기**: 사용자가 오전·오후를 고르게 하는 선택 제어다.
4. **시간대 선택기**: 사용자가 해당 시간대를 설정하게 하는 선택 제어다.

<a id="styling"></a>

### 스타일

날짜 선택기 입력의 스타일은 기본형과 유동형 두 가지다. 기능은 같지만 생김새가 달라 쓰는 곳이 달라진다.

| 스타일 | 생김새                                                                       | 사용 사례                                                                                                  |
| ------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 기본   | 라벨이 입력 필드 바깥 위에 있는 전통적인 스타일이다.                         | 입력 컴포넌트 사이에 여백이 필요할 때, 또는 공간이 귀하고 작은 컴포넌트가 필요한 productive 상황에서 쓴다. |
| 유동형 | 라벨이 입력 필드 안에 있고 사용자 입력 글과 위아래로 쌓이는 대안 스타일이다. | expressive 상황, 유동형 폼, 둘러싸인 공간, 도구 막대 같은 복잡한 컴포넌트에 붙여 쓸 때 쓴다.               |

![기본형과 유동형 날짜 선택기 입력 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-formatting-styling.png)

<a id="sizes"></a>

### 크기

<a id="default-input-heights"></a>

#### 기본 입력 높이

날짜·시간 선택기의 기본 입력 필드 높이는 세 가지다. small(32px), medium(40px), large(48px)이다. 날짜 선택기의 달력 메뉴는 높이와 너비가 고정되어 입력 크기에 따라 바뀌지 않는다.

| 기본 크기   | 높이(px/rem) | 사용 사례                                                                                                      |
| ----------- | ------------ | -------------------------------------------------------------------------------------------------------------- |
| Small (sm)  | 32 / 2       | 공간이 좁거나 길고 복잡한 폼에 드롭다운을 둘 때 쓴다.                                                          |
| Medium (md) | 40 / 2.5     | 기본 크기이며 가장 흔히 쓰는 크기다. 확실하지 않으면 medium 크기를 쓴다.                                       |
| Large (lg)  | 48 / 3       | 쓸 수 있는 공간이 넉넉할 때 쓴다. 보통 단순한 폼에서, 또는 필터처럼 드롭다운이 페이지에 단독으로 있을 때 쓴다. |

![기본 입력 크기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-sizes.png)

<a id="fluid-input-heights"></a>

#### 유동형 입력 높이

유동형 입력 높이는 하나뿐이며 기본 높이보다 커 보인다. 입력 높이는 64px로 고정이며, 아래에 경고나 오류 메시지가 더해질 때만 달라진다.

![유동형 입력 크기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-sizes-fluid.png)

<a id="alignment"></a>

### 정렬

기본적으로 선택기의 너비는 정해져 있다. 폼처럼 다른 입력과 한 줄에 둘 때는 다른 입력에 맞추어 너비를 조정할 수 있다. 필요에 따라 선택기 너비를 늘리거나 줄일 수 있다. 크기를 조정할 때는 선택기에 최소 너비가 있고 날짜 콘텐츠가 가로로 스크롤되거나 넘치면 안 된다는 점을 기억한다.

![정렬 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-alignment-01.png)

<a id="aligning-the-calendar-menu"></a>

#### 달력 메뉴 정렬

달력 자체는 항상 정해진 너비이며 조정할 수 없다. 달력은 항상 해당 텍스트 필드의 왼쪽 가장자리에 맞춘다.

![정렬 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-alignment-02.png)

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="label"></a>

#### 라벨

- 날짜·시간 선택기에는 모두 라벨이 함께 있어야 한다.
- 라벨은 명확하고 설명적이어야 한다.
- 범위 입력에는 시작 라벨과 끝 라벨을 알맞게 붙인다.

<a id="date-format"></a>

#### 날짜 형식

- 단순 날짜 입력을 쓸 때는 날짜 형식을 라벨과 같은 줄의 괄호 안에 넣거나 라벨 아래 도움말 글로 넣는다.
- 달력 선택기를 쓸 때는 사용자가 달력 메뉴에서 고르면 날짜 형식이 자동으로 채워진다.
- 날짜 형식을 필드 안의 자리 표시 글로만 넣으면 문제가 된다. 사용자가 입력을 시작하면 보이지 않게 되기 때문이다.

![정렬 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-format-placement.png)

_알맞은 날짜 형식을 왼쪽은 도움말 글로, 오른쪽은 라벨로 제시한 예시_

- 날짜 형식은 지역에 따라 다르게 보일 수 있다. 예를 들어 어떤 나라는 월/일/연도 형식을 쓰고, 다른 나라는 연도-월-일 순서로 바꾸고 사선 대신 붙임표를 쓸 수 있다. 날짜 선택기는 [flatpickr](https://flatpickr.js.org/)를 쓴다. flatpickr는 `dateFormat`과 `locale` 속성을 받아 날짜 표시 방식과 달력 언어를 바꿀 수 있게 한다. 날짜 입력을 지역화한다면 같은 UI의 고정 날짜도 지역화하기를 권장한다.

![지역화한 날짜 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-usage-localized.png)

_왼쪽은 미국 영어 형식, 오른쪽은 국제 표준 형식으로 날짜를 표시한 예시_

<a id="time-format"></a>

#### 시간 형식

- 12시간제와 24시간제를 모두 쓸 수 있다.
- 12시간제를 쓰면 AM/PM 선택이 함께 있어야 한다.
- 약어 AM과 PM은 대문자로 쓰고 마침표를 찍지 않는다.
- 특정 시간에는 시간대를 밝힌다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="universal-behaviors"></a>

## 공통 동작

이 절의 동작은 모든 변형에 공통이다. 변형마다 고유한 동작은 아래 각 컴포넌트 변형 절을 참고한다.

<a id="states"></a>

### 상태

<a id="date-picker-and-calendar-menu"></a>

#### 날짜 선택기와 달력 메뉴

날짜 선택기 입력은 [텍스트 입력](../text-input/guidelines.md)이며 상호작용 상태와 동작이 같다. 달력이 있는 날짜 선택기에만 입력 필드 오른쪽에 달력 아이콘이 있다. 자세한 내용은 [사양 탭](specifications.md)을 참고한다. 달력 메뉴 상태는 [달력 변형](#calendar-variants) 절을 참고한다.

<a id="time-picker"></a>

#### 시간 선택기

시간 선택기는 [텍스트 입력](../text-input/guidelines.md)과 [선택 입력](../select/guidelines.md)을 결합한 것이며 상호작용 상태와 동작이 같다. 자세한 내용은 [사양 탭](specifications.md)을 참고한다.

| 상태          | 사용할 때                                                                                                                                                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _활성_        | 날짜·시간 선택기가 작동 중이지만 사용자가 직접 상호작용하지 않을 때. 흔히 컴포넌트의 기본 또는 일반 상태라고 한다.                                                                                                                                |
| _마우스 올림_ | 사용자의 마우스 커서가 필드 위에 있을 때                                                                                                                                                                                                          |
| _포커스_      | 사용자가 입력으로 탭 이동하거나 클릭하면 필드가 포커스를 받아, 사용자가 컴포넌트로 이동했음을 나타낸다.                                                                                                                                           |
| _열림_        | 열림 상태는 달력 메뉴 전용이다. 달력 메뉴가 열리면 사용자는 메뉴 안에서 이동하며 날짜 하나나 날짜 범위를 선택할 수 있다.                                                                                                                          |
| _오류_        | 날짜·시간 선택기 컴포넌트에서 텍스트 입력의 필수 필드를 채우지 않았거나 시간 선택기의 선택 입력에 선택이 없을 때. 시스템 오류로 나타날 수도 있다. 데이터를 제출하거나 저장하기 전에 사용자의 대응이 필요하다.                                     |
| _경고_        | 예외 상황에 사용자의 주의를 끌어야 할 때. 그 상황이 오류는 아닐 수 있지만 해결하지 않으면 문제가 생길 수 있다.                                                                                                                                    |
| _비활성_      | 사용자가 컴포넌트와 상호작용할 수 없고 모든 대화형 기능이 제거되었을 때. 읽기 전용 상태와 달리 비활성 상태는 포커스를 받지 않고, 화면 낭독기가 읽지 않으며, 시각 대비 기준을 통과할 필요가 없다. 그래서 내용을 해석해야 하는 경우 접근할 수 없다. |
| _스켈레톤_    | 첫 페이지 로딩 때 날짜 선택기나 시간 선택기가 아직 다 불러와지지 않았음을 나타내는 데 쓴다.                                                                                                                                                       |
| _읽기 전용_   | 사용자가 컴포넌트를 검토할 수 있지만 수정할 수 없을 때. 이 상태는 비활성 상태처럼 모든 대화형 기능을 제거하지만, 여전히 포커스를 받을 수 있고, 화면 낭독기로 접근할 수 있으며, 읽기 쉽도록 시각 대비 기준을 통과한다.                             |

<a id="validation"></a>

#### 유효성 검사

유효하지 않은 필드는 분명히 표시한다. 필드가 둘 이상인 선택기에서는 오류를 일으킨 개별 항목에만 유효하지 않음 상태를 설정하여, 사용자가 무엇을 고쳐야 하는지 분명히 알게 한다.

![유효성 검사 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-validation.png)

<a id="internationalization"></a>

### 국제화

국제화는 세계화라고도 하며, 코드를 추가로 바꾸지 않고도 소프트웨어가 대상 지역의 다른 언어, 지역 특성, 기술 요구에 맞추는 것을 말한다. 위치를 알면 날짜나 시간의 형식이 그 지역에서 받아들여지는 형식으로 자동으로 바뀔 수 있다는 뜻이다. 항상 국제화를 고려해 설계한다.

<a id="simple-date-input"></a>

## 단순 날짜 입력

단순 날짜 입력은 사용자가 날짜를 직접 입력하는 텍스트 필드만 제공한다. 달력 메뉴나 드롭다운에 따르는 불필요한 상호작용 없이 날짜를 입력하게 한다.

단순 날짜 입력에는 _월/연도_나 _월/일/연도_를 넣을 수 있다. 형식은 지역화하여 나타나는 순서를 바꿀 수 있다.

<a id="when-to-use"></a>

### 사용할 때

<a id="use-for-memorable-dates"></a>

#### 기억하기 쉬운 날짜에 쓴다

단순 날짜 입력은 보통 생년월일이나 신용카드 만료일처럼 사용자가 아는 날짜에 쓴다.

<a id="use-for-approximate-dates"></a>

#### 대략적인 날짜에 쓴다

단순 날짜 입력은 사용자에게 정확한 날짜가 아닌 대략적인 날짜를 물을 때, 특히 과거 날짜를 물을 때 가장 알맞다. 예를 들어 사용자에게 언제 구매했는지 물으면 특정 날짜(November 22, 2019)보다 월과 연도(November 2019)를 더 쉽게 떠올린다.

![단순 날짜 입력](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/single-date-input.png)

<a id="calendar-pickers"></a>

## 달력 선택기

달력 선택기는 열면 기본적으로 오늘 날짜를 보여 주고 한 번에 한 달만 보여 준다. 달력 선택기로 사용자는 달과 해를 이동할 수 있지만, 최근이나 가까운 미래의 날짜에 쓸 때 가장 잘 작동한다. 사용자가 아주 먼 과거나 미래의 날짜를 입력해야 하면 달력이 더 편한 날짜로 열리게 하는 것을 고려한다.

일부 사용자는 달력 선택기를 쓰기 어려워할 수 있다는 점을 기억한다. 달력 선택기를 쓸 때도 텍스트 필드에 날짜를 쉽게 입력하는 방법이 항상 있어야 한다.

<a id="use-for-scheduling"></a>

### 일정 잡기에 쓴다

사용자가 날짜가 무슨 요일인지, 오늘과 얼마나 가까운지처럼 날짜와 다른 날의 관계를 알아야 할 때 달력 선택기를 쓴다. 작업 일정을 잡는 데 가장 알맞다.

<a id="calendar-variants"></a>

### 달력 변형

<a id="single-date-picker"></a>

#### 단일 날짜 선택기

단일 날짜 선택기에서 사용자는 텍스트 필드에 날짜를 직접 입력하거나 메뉴 달력에서 특정 날짜 하나를 고를 수 있다. 일, 월, 연도를 모두 선택해야 한다.

![단일 날짜 달력 선택기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/single-date-picker.png)

1. 오늘 날짜
2. 마우스 올림
3. 그 달의 날
4. 선택한 날
5. 다음·이전 달의 날

<a id="date-range-picker"></a>

#### 날짜 범위 선택기

날짜 범위 선택기는 단일 날짜 선택기와 비슷하게 작동하지만, 날짜 하나가 아니라 `start` 날짜와 `end` 날짜를 고른다. 범위의 각 날짜는 텍스트 필드에 직접 입력하거나 달력에서 고를 수 있다. 각 지점에서 일, 월, 연도를 모두 선택해야 한다.

![날짜 범위 달력 선택기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/range-date-picker.png)

1. 그 달의 날
2. 오늘
3. 선택한 시작 날짜
4. 범위 안의 날
5. 끝 날짜 마우스 올림과 포커스
6. 다음·이전 달의 날

<a id="calendar-behaviors"></a>

### 달력 동작

<a id="opening-the-calendar"></a>

#### 달력 열기

달력은 두 가지 방법으로 열 수 있다.

- 필드 맨 오른쪽의 `calendar` 아이콘을 클릭하면 달력 메뉴가 열린다.
- 텍스트 필드가 포커스를 받으면 달력 메뉴도 나타나며, 날짜를 고르거나 선택기에서 포커스가 벗어날 때까지 열려 있다.

<a id="selecting-a-date"></a>

#### 날짜 선택

날짜는 다음 방법으로 선택할 수 있다.

- 텍스트 입력 필드에 날짜를 직접 입력한다.
- 달력 메뉴에서 날짜를 클릭한다.
- `Arrow` 키로 날짜에 이동한 뒤 `Enter`를 누른다.

<a id="next-and-previous-month"></a>

#### 다음 달과 이전 달

사용자는 다음 방법으로 한 해의 달 사이를 이동할 수 있다.

- 달력 위 왼쪽과 오른쪽의 `chevron` 아이콘을 클릭한다.
- `Arrow` 키로 다음 달이나 이전 달로 넘어간다.

<a id="selecting-a-year"></a>

#### 연도 선택

기본적으로 달력에는 현재 날짜와 연도가 나타난다. 다른 해로 이동하려면 사용자는 다음 중 하나를 한다.

- 날짜 텍스트 필드에 연도를 직접 입력한다.
- 달력의 연도 입력에 포커스를 주거나 마우스를 올리면 나타나는 위·아래 화살표를 클릭한다.
- 연도 입력을 선택한 뒤 입력한다.

<a id="closing-the-calendar"></a>

#### 달력 닫기

달력은 다음 방법 중 하나로 닫을 수 있다.

- 단일 날짜나 범위의 끝 날짜를 선택한다. 그러면 달력이 자동으로 닫힌다.
- 달력 메뉴 밖 어디든 클릭한다.
- 선택기에서 포커스를 뺀다.
- `Esc`를 누른다.

<a id="selecting-a-range"></a>

#### 범위 선택

범위는 여러 방법으로 선택할 수 있다.

- 텍스트 필드에 시작 날짜와 끝 날짜를 직접 입력한다.
- 달력이 열리면 처음 클릭한 날짜가 시작 날짜, 두 번째로 클릭한 날짜가 끝 날짜가 된다.
- `Arrow` 키로 시작 날짜에 이동하여 `Enter`를 누른다. 이어서 `Arrow` 키로 두 번째 날짜에 이동하여 다시 `Enter`를 누른다.

<a id="min-and-max-dates"></a>

#### 최소·최대 날짜

달력에서 선택할 수 있는 날짜를 제한하려면 최소 날짜와 최대 날짜를 설정할 수 있다. 설정하면 최소·최대 범위 안의 날짜만 선택할 수 있고 범위 밖의 날짜는 비활성화된다.

최소·최대 날짜로 사용자 실수를 막는다. 일정을 잡을 때 사용자가 과거 날짜를 고를 수 없어야 하면 최소 날짜를 오늘로 설정한다.

![최소·최대 날짜 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/calendar-picker-min-max.png)

_오늘 이전의 날짜는 범위 밖이므로 비활성화된다._

<a id="time-pickers"></a>

## 시간 선택기

시간 선택기는 사용자가 시와 분을 입력하는 텍스트 필드를 제공한다. 또한 AM/PM 제어와 시간대 제어를 함께 둘 수 있으며, 둘 다 선택 입력 스타일이다.

시간 필드 형식에는 시와 분이 있어야 한다. 예를 들어 11:30이다. 12시간제나 24시간제에 맞게 지역화할 수 있다.

<a id="use-for-scheduling"></a>

### 일정 잡기에 쓴다

회의 시간을 정할 때처럼 특정 시간을 정해야 하면 시간 선택기를 쓴다.

![시간 선택기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/time-picker-example.png)

_UI 안의 시간 선택기 예시_

<a id="ai-presence"></a>

## AI 존재 표시

날짜 선택기에는 입력에 AI 라벨이 있을 때 AI 시각 스타일을 적용하는 수정 옵션이 있다. AI 변형은 일반 버전과 똑같이 작동하며 AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

**기본**

![AI 존재 표시가 있는 기본 날짜 선택기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-AI-presence-default-usage.png)

**유동형**

![AI 존재 표시가 있는 유동형 날짜 선택기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-AI-presence-fluid-usage.png)

<a id="revert-to-ai"></a>

### AI 값으로 되돌리기

날짜 선택기는 사용자의 상호작용에 따라 AI 변형과 AI가 아닌 변형 사이를 오갈 수 있다. 사용자가 AI가 제안한 콘텐츠를 직접 바꾸면 입력이 AI 변형에서 AI가 아닌 변형으로 바뀐다. 편집한 뒤에도 사용자는 AI 값으로 되돌리기 버튼으로 처음 AI가 생성한 콘텐츠로 돌아갈 수 있어야 한다.

**기본**

![AI 되돌리기가 있는 기본 날짜 선택기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-revert-to-AI-default-usage.png)

**유동형**

![AI 되돌리기가 있는 유동형 날짜 선택기](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/date-picker-revert-to-AI-fluid-usage.png)

<a id="related"></a>

## 관련 컴포넌트

<a id="asking-for-relative-times-and-dates"></a>

### 상대 시간과 날짜 묻기

위의 선택기가 다루지 않는 또 다른 흔한 사용 사례는 알림처럼 오늘이나 지금을 기준으로 시간이나 날짜를 정하는 것이다. 예를 들어 설치 시작을 지금, 한 시간 뒤, 오늘 밤으로 정하는 경우다. 이 선택기 변형은 표준 [선택 입력](../select/guidelines.md) 컴포넌트로 만들 수 있다.

<a id="using-individual-inputs"></a>

### 개별 입력 사용

날짜의 각 요소에 개별 입력을 쓰는 것도 허용되는 방식이다. 날짜의 요소마다 개별 필드를 쓰면 형식 오류를 줄일 수 있다. 지역화로 날짜 형식을 바꿀 수 없을 때 특히 도움이 된다.

정확한 날짜(월/일/연도)를 입력 하나로 받는 대신, 입력 세 개를 따로 두고 각각 명확한 라벨을 붙일 수 있다.
