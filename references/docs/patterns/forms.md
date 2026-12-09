# Forms — 폼

- 원문: [Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms)
- 원문 갱신일: 2026-08-11
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

폼은 페이지, 패널, 대화상자에서 데이터를 입력하거나 옵션을 설정할 수 있도록 관련 입력 컨트롤을 묶은 것이다.

<a id="overview"></a>

## 개요

<a id="when-to-use"></a>

### 사용할 때

폼은 사용자 인터페이스에서 매우 흔하다. 입력 방식이 발전하고 모바일·태블릿 사용자가 늘면서 설계와 사용 방법도 계속 발전한다. 다음과 같은 목적의 폼을 설계할 수 있다.

- 계정 가입·로그인
- 서비스 등록
- 알림 켜기 같은 설정 변경
- 설문 응답
- 제품 구매
- 의견 제공

<a id="respect-the-user"></a>

### 사용자를 존중한다

폼은 가능한 한 번거로움을 줄이면서 정보를 모으고 사용자를 안내하기 위한 것이다. 빠르게 훑어보고 완료할 수 있도록 다음 원칙을 따른다.

- 꼭 필요한 정보만 요청하여 GDPR과 그 밖의 개인정보 보호 규정을 존중한다.
- 관련 과제를 구역 제목 아래 묶어 맥락을 제공하고 쉽게 살펴볼 수 있게 한다.
- 논리적이고 예측할 수 있는 순서를 따른다. 예를 들어 영문 이름은 이름을 먼저, 성을 다음에 입력한다.
- 가능한 한 같은 입력 방식을 계속 사용할 수 있게 한다. 한 폼에서 키보드와 마우스를 여러 번 오가게 하지 않는다.
- 사용자의 데이터를 채워주는 비밀번호 관리자와 브라우저 기능을 고려한다.
- 추가 입력은 필요해졌을 때만 단계적으로 공개한다. 아래 [긴 폼 설계](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms/forms#designing-for-longer-forms)를 확인한다.

<a id="anatomy-of-a-form"></a>

### 폼의 구성

폼은 다음 요소의 전부 또는 일부로 구성한다.

![기본 폼의 구성 요소를 표시한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-usage-3.png)

1. **레이블:** 각 입력의 의미를 이해하도록 돕는다.
2. **텍스트 입력:** 자유로운 텍스트를 입력할 수 있게 한다.
3. **데이터 입력:** Checkbox, 라디오 버튼, Dropdown, Select, 파일 업로드, 날짜 선택, Toggle 등 자유 텍스트 외의 다양한 필드로 정보를 입력한다. 구체적인 상태와 시각 규격은 각 컴포넌트 페이지를 확인한다.
4. **도움말:** Tooltip, Placeholder, 도움말 텍스트 같은 상황별 안내로 올바른 정보를 입력하도록 돕는다.
5. **버튼:** 폼을 제출하거나 나갈 수 있게 한다.

<a id="building-a-form"></a>

## 폼 구성

<a id="labels"></a>

### 레이블

텍스트·데이터 입력의 레이블을 간결하게 작성하면 어떤 정보를 요구하는지 이해하기 쉽다.

- 제품명과 고유명사를 제외한 모든 텍스트에 문장식 대소문자를 사용한다. 문장의 첫 단어만 대문자로 시작하는 방식이다.
- 형식이 달라도 모든 입력 컴포넌트에는 레이블이 필요하다.
- 필요한 입력을 레이블에 명확히 적는다.
- 레이블 이름 뒤에 콜론을 붙이지 않는다.
- 레이블은 도움말이 아니다. 한 단어에서 세 단어 정도로 간결하게 쓴다.

![레이블의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/labels.png)

**입력 위쪽 레이블**

위쪽 정렬은 Carbon의 기본이며 현재 제공하는 유일한 레이블 배치다. 왼쪽에 나란히 놓는 방식과 구분한다. 일정한 왼쪽 시작선, 가까운 레이블·입력 관계를 제공하며 빠르게 살펴보고 완료하는 데 유리하다.

장점은 다음과 같다.

- 빠르게 완료할 수 있다.
- 다른 언어처럼 레이블 길이가 늘거나 달라져도 공간을 확보할 수 있다.
- 익숙한 정보를 입력하여 실수가 적은 상황에 적합하다.
- 표시해야 할 필드 수가 적을 때 가장 적합하다.

<a id="optional-vs-mandatory"></a>

### 선택 항목과 필수 항목

여러 요인에 따라 선택 또는 필수 여부를 표시할 수 있다. IBM 제품에서는 폼의 복잡도를 기준으로 구분하는 경우가 많다.

1. **단순한 폼:** 대체로 짧거나 사용자·소비자 중심이다. 가입, 문의, 결제 화면 등이 해당한다. 대부분의 필드가 필수인 경향이 있다.
2. **복잡한 폼:** 대체로 길고 제품 중심이다. 기업용 소프트웨어를 구성하는 속성과 설정을 포함한다. 보통 필수 필드가 적어도 하나는 있지만 대부분은 선택인 경향이 있다.

제품 전체의 필드를 기준으로 다수가 **필수**인지 **선택**인지 확인하여 표시 방식을 정한다. 제품 전체에서 일관되게 적용하거나 최소한 같은 유형의 모든 폼에서는 일관되게 사용한다.

- 대부분 필수라면 선택 항목 레이블에만 **선택** 표시를 붙인다.
- 대부분 선택이라면 필수 항목 레이블에만 **필수** 표시를 붙인다.

목적과 사용 상황을 고려하여 시각적 잡음과 혼잡을 줄인다. 사용자가 과제를 더 잘 완료하도록 돕고 제품 내부와 제품 간 일관성도 확보할 수 있다.

선택 필드가 지나치게 많지 않게 한다. 많은 선택 항목이 꼭 필요하다면 별도의 선택 항목 구역을 만들어 표시의 반복을 줄이는 것을 권장한다.

![선택 항목 표시를 사용하는 짧은 가입 폼의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-usage-optional.png)

선택 항목 표시를 사용하는 짧은 가입 폼이다.

![필수 항목 표시를 사용하는 제품 설정 속성의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-usage-required.png)

필수 항목 표시를 사용하는 제품 설정 속성이다.

![권장: 대부분 선택일 때 필수 항목에 필수 표시를 한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Do-Form-required.png)

권장: 대부분 선택일 때 필수 항목에 필수 표시를 한다.

![비권장: 대부분 선택일 때 선택 항목마다 선택 표시를 하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Dont-form-required.png)

비권장: 대부분 선택일 때 선택 항목마다 선택 표시를 하지 않는다.

**모범 사례**

- 제품 전체에서 폼의 필수·선택 항목 수를 검토한다. 제품 전체, 또는 최소한 같은 유형의 모든 폼에서 같은 표시 방식을 사용한다.
- 아래의 [기본값](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms/forms#overview)과 [긴 폼 설계](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms/forms#designing-for-longer-forms) 기법을 활용하여 폼을 더 쉽고 효율적으로 사용할 수 있게 한다.

<a id="text-inputs"></a>

### 텍스트 입력

자유롭게 글을 입력하는 컨트롤은 폼에서 가장 흔하게 쓰는 컴포넌트다.

![텍스트 입력 유형의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Text_inputs.png)

**컨트롤 선택**

| 컨트롤                                                                                                                                    | 용도                                | 맥락                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------- |
| [Text input — 텍스트 입력](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines#text-input)           | 최대 몇 단어 정도의 내용을 받는다.  | 이름, 전화번호, 주소                                 |
| [Password input — 비밀번호 입력](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines#password-input) | 문자를 가려 비공개 데이터를 받는다. | 비밀번호, 미국 사회보장번호(SSN), PIN, 신용카드 정보 |
| [Text area — 여러 줄 입력](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines#text-area)            | 여러 줄의 텍스트를 받는다.          | 의견, 지원 요청                                      |

**모범 사례**

- 예상되는 입력 길이에 맞는 필드 너비를 정하되 반응형 열 그리드나 Mini unit 그리드에도 정렬한다.
- 작은 화면에서도 정보를 입력할 수 있어야 한다.
- 입력이 필드에 모두 보이기에는 너무 길면 말줄임을 적용한다.
- 기본 IP 주소처럼 이미 아는 값은 가능하면 미리 채운다.
- 폼이 표시되면 첫 필수 입력 필드가 초점을 받아야 한다.

<a id="data-inputs"></a>

### 데이터 입력

미리 정한 선택지나 제한된 값의 범위에서 고르게 하는 컨트롤이다. Carbon은 여러 선택용 데이터 입력 컴포넌트를 제공하며 각각 특정 사용 목적을 위해 설계되었다.

**선택 컨트롤**

미리 정한 선택지에서 고르게 한다. 몇 개의 선택지를 보여줘야 하는지, 사용자가 몇 개를 선택할 수 있어야 하는지 검토하여 컴포넌트를 정한다. Checkbox, 라디오 버튼, 파일 업로드, Toggle, 선택 목록인 Combo box·Multiselect가 대표적이다.

![선택 컨트롤의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Selection_controls.png)

**컨트롤 선택**

| 컨트롤                                                                                                                     | 용도                                                        | 맥락                                                              |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------- |
| [Checkbox](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/guidelines)                         | 하나 이상의 항목을 선택하거나 해제한다.                     | 약관 동의, 추가 옵션, 해당하는 항목 모두 선택                     |
| [Radio button — 라디오 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/guidelines)   | 두 개 이상의 선택지에서 하나만 고른다.                      | 유형, 배송 방법 선택 등                                           |
| [Toggle](https://www.carbondesignsystem.com/building-blocks/core/components/toggle/guidelines)                             | 두 개 이상의 이진 선택지 중 하나를 선택한다.                | 사용자 설정 변경, 켜기·끄기, 표시·숨김                            |
| [File uploader — 파일 업로드](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/guidelines) | 폼에 하나 이상의 파일을 업로드하거나 첨부한다.              | SSL 인증서 첨부, 지원 요청에 설정 파일 추가                       |
| [Combo box](https://carbondesignsystem.com/components/dropdown/usage/#combo-box)                                           | 긴 목록에서 입력에 따른 제안 기능을 이용해 하나를 선택한다. | 주·지역, 국가, 언어 환경 선택                                     |
| [Multiselect](https://carbondesignsystem.com/components/dropdown/usage/#multiselect)                                       | 긴 목록에서 여러 항목을 선택한다.                           | MultiSelect의 제품 예시를 추가할 것 — 원문에 남아 있는 작성 메모. |

**라디오 버튼:**

- 기본 선택을 미리 지정한다. 다른 항목을 선택하면 기본 선택은 해제된다.
- 값 없음이 가능하면 ‘없음’이라는 레이블의 라디오 버튼을 제공한다.

**라디오 버튼과 Checkbox:**

- 각 항목의 텍스트는 컨트롤 오른쪽에 둔다.
- 가능하면 그룹을 세로로 배치하여 빠르게 살펴볼 수 있게 한다.

**Toggle:**

- 접근성을 위해 영향을 받는 속성을 항상 레이블에 적는다. 색만으로 상태를 표시해서는 안 된다.
- 켜고 끌 수 있는 단일 선택에는 독립적인 Toggle이나 Checkbox를 사용할 수 있다.
- 제출 없이 즉시 반영하는 폼에서 Toggle을 흔히 사용한다.

**선택 목록:**

- 선택지가 다섯 개보다 많으면 Checkbox나 라디오 버튼 대신 Combo box 또는 Multiselect 같은 선택 목록을 사용한다.

**범위 제한 입력 컨트롤**

날짜·시간 같은 수치 데이터를 입력하는 컨트롤이다. Number input, Date picker, Slider가 해당한다. 입력 범위를 제한하고 키보드와 마우스 조작을 모두 지원한다. 유효한 입력만 허용하므로 필드 검증이 필요하지 않다고 원문은 설명한다.

![범위 제한 입력 컨트롤의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Bound_entry_controls.png)

**컨트롤 선택**

| 컨트롤                                                                                                                           | 용도                                                     | 맥락                                 |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------ |
| [Number input — 숫자 입력](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/guidelines)           | 값을 일정 단위로 늘리거나 줄인다.                        | 주문 수량                            |
| [Slider](https://www.carbondesignsystem.com/building-blocks/core/components/slider/guidelines)                                   | 수치 범위에서 숫자 하나를 고른다.                        | 백분율, 음량, 시간 축, 데이터 시각화 |
| [Date picker — 날짜 선택](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker/guidelines)             | 달력에서 현지화된 단일 날짜나 날짜 범위를 입력·선택한다. | 여행, 회의, 행사 일정                |
| [Time picker — 시간 선택](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker/guidelines#time-picker) | 시·분 단위 시간을 입력한다.                              | 회의 일정, 이동 시간                 |

<a id="offering-help"></a>

### 도움말 제공

**Tooltip**

특정 필드에 익숙하지 않은 사용자에게 추가 설명을 제공할 때 유용하다. 특이하게 느껴지는 요청의 이유도 설명할 수 있다. 다만 [연구에 따르면](https://www.nngroup.com/articles/tooltip-guidelines/) 작업 완료에 꼭 필요한 정보를 찾기 위해 Tooltip을 뒤져야 해서는 안 된다.

Carbon은 필수 정보가 아닌 추가 정보임을 나타내기 위해 ‘?’ 대신 ‘i’ 아이콘을 사용한다.

![데스크톱은 hover, 태블릿·모바일은 클릭으로 Tooltip을 표시한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Tooltip.png)

데스크톱은 hover, 태블릿·모바일은 클릭으로 Tooltip을 표시한다.

**권장 사항:**

- 외곽선이 있는 ‘i’ 정보 아이콘과 함께 Tooltip을 사용한다.
- 설명이나 추가 정보를 제공할 때 사용한다.
- 작은 정보 단위이므로 간결하게 쓴다.

**피할 사항:**

- 다른 곳에 넣기 어려운 내용을 모두 담는 용도로 사용하지 않는다. 의도를 분명히 하고 매우 제한적으로 사용한다.
- 필수 정보를 Tooltip 안에 넣지 않는다.

**도움말 텍스트**

입력 레이블 아래에서 올바른 정보를 제공하도록 돕는다. 필드에 초점이 있어도 항상 보이므로 반드시 알아야 하는 정보에 적합하다. 있으면 좋은 배경이나 맥락 정보는 Placeholder나 Tooltip에 둔다.

![도움말 텍스트가 있는 입력 필드](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Help_text.png)

**권장 사항:**

- 입력 레이블 다음으로 중요한 필수 정보라고 생각한다.
- 가능한 한 짧고 구체적으로 쓴다.
- 사용자에게 과도한 부담을 주지 않도록 정말 필요한 경우에만 사용한다.

**피할 사항:**

- 필드 레이블 대신 도움말을 사용하지 않는다.
- 도움말 길이가 입력 영역보다 길어지지 않게 한다.

![입력 필드 정렬의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Help_text_alignment.png)

나란한 필드 중 하나에만 도움말이 있으면 레이블이 아니라 입력 필드의 위쪽을 맞춘다.

**Placeholder 텍스트**

YYYY-MM-DD처럼 입력할 내용의 힌트나 예시를 제공한다. 입력을 시작하면 사라지므로 중요한 정보를 담아서는 안 된다. 요청한 입력에 익숙하지 않거나 형식을 안내해야 할 때 사용한다.

![Placeholder 텍스트의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Placeholder_text.png)

**권장 사항:**

- 힌트는 최대한 짧게 쓰고 입력 필드 밖으로 넘치지 않게 한다.
- 실제 값 대신 적절하게 익명화한 예시를 사용한다.

**피할 사항:**

- 비밀번호 조건처럼 길고 복잡한 요구사항을 Placeholder로 전달하지 않는다. 대신 Infotip을 사용한다.
- 필요하지 않은 Placeholder를 넣지 않는다.
- 어떤 경우에도 필드 레이블 대신 Placeholder를 사용하지 않는다.

**기본값**

모든 입력 유형에 기본값을 설정할 수 있다. 제공한다면 흔히 쓰는 값이어야 하며, 사용자가 잊거나 변경하지 않고 제출해도 작업 방해나 오류가 없어야 한다. 좋은 기본값은 인지 부담을 줄인다.

예시는 다음과 같다.

- 사용자 출신 국가를 알 수 있다면 국가 Dropdown에서 미리 선택한다.
- 할당량이나 메모리 제한 같은 일반값·최솟값이 있다면 미리 채운다.
- 회사명처럼 미리 알거나 판단할 수 있는 텍스트는 채워 둔다.
- 시작 날짜가 필요하면 현재 날짜를 기본값으로 사용한다.

<a id="buttons"></a>

### 버튼

주요 행동에는 주요 버튼을, 취소나 변경사항 버리기 같은 보조 행동에는 보조 버튼을 사용한다.

**버튼 정렬**

정렬은 컨테이너나 레이아웃의 왼쪽·오른쪽 중 어디에 버튼을 맞추는지를 뜻한다. 폼 유형에 따라 달라진다. 여기서는 버튼 컴포넌트와 관련된 정렬을 간단히 다루고 아래 [폼 변형](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms/forms#variants)에서 더 자세히 설명한다.

**여백과 가장자리 밀착 배치**

사이드 패널, 대화상자, 타일 안의 폼은 버튼 묶음을 컨테이너 너비만큼 펼치고 아래 가장자리에 붙인다. 버튼 내용이 너무 길면 세로로 쌓고 주요 버튼을 아래에 둔다. 이때 각 버튼의 바깥·안쪽 여백을 유지한다. 자세한 내용은 [버튼 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)을 확인한다.

| 정렬      | 가장자리 밀착 | 사용 상황                                       |
| --------- | ------------- | ----------------------------------------------- |
| 왼쪽      | 아니요        | 대화상자가 아닌 페이지 본문의 폼                |
| 오른쪽    | 아니요        | 주요 행동이 다음 단계 이동인 다단계 폼·Wizard   |
| 전체 너비 | 예            | 모든 대화상자·사이드 패널 폼, 일부 타일 내부 폼 |

**버튼 강조**

강조는 보조·추가 행동에 대한 주요 버튼의 위치를 말한다. 버튼이 여러 개면 [버튼 묶음](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines#button-groups) 지침에 따라 주요 버튼 위치가 달라질 수 있다. 페이지 구조, 폼 유형, 정렬 등이 영향을 준다.

페이지 본문 폼과 오른쪽 정렬 조건에 해당하지 않는 대부분의 폼은 주요 버튼을 왼쪽 정렬하고 보조·추가 버튼보다 왼쪽에 둔다. 단계형 폼, Wizard, 대화상자·사이드 패널처럼 구조화된 컨테이너의 폼은 주요 버튼을 오른쪽 정렬하고 보조·추가 버튼보다 오른쪽에 둔다.

![주요 버튼을 왼쪽 정렬한 본문 폼의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-buttons-primary-left.png)

주요 버튼을 왼쪽 정렬한 본문 폼의 예시다.

![주요 버튼을 오른쪽 정렬한 단계형·대화상자 폼의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-buttons-primary-right.png)

주요 버튼을 오른쪽 정렬한 단계형·대화상자 폼의 예시다.

**버튼을 위쪽에 고정하지 않는다**

제품 팀에서 전용 페이지 폼의 버튼을 위에 고정하는 경향이 있지만 다음 이유로 권장하지 않는다.

첫째, 꼭 필요한 입력만 간결하고 의도적으로 요청해야 한다. 따라서 사용자가 필요한 입력을 살펴보며 아래로 이동한 후 제출한다고 가정해야 한다.

둘째, 전용 페이지 폼은 모달이 아니며 이전 작업으로 돌아가는 것을 막지 않는다. 위쪽 Breadcrumb이나 다단계 흐름의 진행 표시를 통해 이전으로 돌아갈 수 있다. 브라우저 뒤로 가기도 사용할 수 있다. 따라서 보조 버튼에 뒤로 가기를 할당하지 않는다. 보조 버튼은 보통 과제 취소를 위해 둔다.

셋째이자 가장 중요한 이유는, 입력을 마치고 제출하려는 순간 위쪽 고정 버튼과 본문의 관계가 매우 어색해진다는 것이다. 앞으로 고정 행동이 필요하다면 버튼 묶음을 담는 고정 푸터나 트레이를 검토해야 한다.

![권장: 주요·보조 버튼을 폼 아래에 배치한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/do_bottom_buttons.png)

권장: 주요·보조 버튼을 폼 아래에 배치한다.

![비권장: 주요·보조 행동 버튼을 레이아웃 위쪽에 맞추지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/do_not_top_align_buttons.png)

비권장: 주요·보조 행동 버튼을 레이아웃 위쪽에 맞추지 않는다.

**행동 이름**

‘제출’ 같은 추상적인 단어는 일반적인 양식이라는 인상을 준다. 버튼은 짧게 쓰되 실제 수행할 행동을 구체적으로 알려주려고 한다.

![권장: 과제에 맞는 구체적인 버튼 문구를 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Content_do.png)

권장: 과제에 맞는 구체적인 버튼 문구를 사용한다.

![비권장: 행동을 모호한 말로 설명하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/Content_do_not.png)

비권장: 행동을 모호한 말로 설명하지 않는다.

<a id="behavior"></a>

## 동작

<a id="errors-and-validation"></a>

### 오류와 검증

효과적이고 즉각적인 오류 안내는 문제와 해결 방법을 이해하도록 돕는다. 먼저 무슨 일이 생겼는지 알리고 다음 단계나 가능한 해결책을 제시한다. 오류 상태는 항상 폼에 표시하고 가능하면 인라인 오류를 사용한다.

**클라이언트 검증**

제출 전에 데이터를 검증할 것을 권장한다. 이러한 실시간 인라인 검증은 필드에서 초점이 나가자마자 수행한다. 수정할 요소를 쉽게 찾도록 돕는다.

필드 아래 검증 메시지는 입력의 문제를 최대한 구체적으로 설명한다. 예를 들어 최소 16자 비밀번호가 필요한데 6자만 입력했다면 ‘비밀번호는 16자 이상이어야 합니다’처럼 안내한다.

흔한 사용자 오류는 다음과 같다.

- 잘못된 데이터 형식
- 필수 필드를 비워 둠
- 필수 입력을 완성하지 않음

![입력 오류 상태가 발생하는 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-2.gif)

**서버 검증**

사용자가 폼 전체를 제출한 뒤 발견한 오류와 함께 페이지가 다시 표시되는 등 서버 오류가 발생하면 인라인 알림을 사용한다.

가능하면 인라인 알림과 필드 오류 메시지를 함께 사용하여 수정하도록 돕는다. 필드 조건을 충족하면 인라인 오류 메시지를 없앤다.

![UI의 작은 로딩 컴포넌트 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/modal-error.gif)

<a id="enabling-and-disabling-buttons"></a>

### 버튼 활성화와 비활성화

- 서버에 제출한 뒤 오류를 받는 짧은 폼은 모든 요구사항을 충족할 때까지 주요 행동 버튼을 비활성화하는 것을 권장한다.
- 긴 폼은 오류 메시지와 주요 버튼이 동시에 보이지 않을 수 있으므로 주요 버튼을 비활성화하지 않는다.
- 제출을 시작하면 중복 제출을 막기 위해 주요 버튼을 비활성화한다.
- 처리에 시간이 걸리면 안내 메시지와 회전 표시·진행률 표시줄 같은 진행 정보를 제공한다.

<a id="in-line-editing"></a>

### 인라인 편집

입력을 편집하기 위해 다른 페이지로 이동하지 않고 현재 위치에서 텍스트를 수정할 수 있게 한다. 편집 때문에 폼 전체를 새로 불러오는 일을 줄인다.

Carbon에는 아직 통합된 인라인 편집 지침이 없다. 제품마다 접근 방식이 달라 앞으로 더 탄탄한 공통 지침을 제공하려고 한다.

<a id="designing-for-longer-forms"></a>

### 긴 폼 설계

웹 폼의 적절한 길이에 관한 질문이 많지만 모든 상황에 맞는 답은 없다. 사용자와 의도, 제품 맥락에 따라 적합한 해결책을 정해야 한다. 긴 폼의 부담을 줄이는 기법은 다음과 같다.

**점진적 정보 공개**

이전 선택에 따라 관련성이 생긴 추가 입력을 공개한다. 필요한 것을 보이거나 숨겨 관련 정보에 집중하게 하고 작업 흐름을 짧게 유지한다.

![점진적 정보 공개의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/progressive_disclosure.png)

**Accordion 폼**

관련 정보 구역을 동적으로 펼치거나 숨길 수 있다. 점진적 정보 공개처럼 페이지 사이를 오가지 않고 필요한 정보에 집중하도록 돕는다. 일반적으로 대화상자 폼에는 이 기법을 사용하지 않는다.

[연구에 따르면](https://www.lukew.com/ff/entry.asp?1190) 완료 속도와 페이지 로딩 시간을 크게 개선할 수 있다. 다만 주요 버튼이 해당 구역에만 적용되는지 전체 폼에 적용되는지 혼동할 수도 있다.

IoT 팀에서 설계를 탐색했지만 Carbon의 지침을 확정하려면 더 많은 설계 반복과 사용자 테스트가 필요하다. 향후 정리된 사용 예시를 확인한다.

**다단계 폼**

필드를 여러 화면에 나누고 가로 또는 세로 [진행 표시](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator/guidelines)로 단계별 상태를 나타낸다. 같은 화면의 필드는 논리적으로 관련되어야 하고 구역 사이는 순차적인 관계여야 한다.

진행 중 입력 상태를 저장하고 이전 단계로 돌아가 제출 내용을 검토할 수 있다는 장점이 있다.

![가로 진행 표시를 사용하는 다단계 폼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/horizontal_prog_indicator.png)

가로 진행 표시를 사용하는 다단계 폼이다.

![세로 진행 표시를 사용하는 다단계 폼](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/vertical_prog_indicator.png)

세로 진행 표시를 사용하는 다단계 폼이다.

<a id="designing-a-form"></a>

## 폼 설계

<a id="layout"></a>

### 레이아웃

**폼 제목**

제목은 폼을 설명하고 폼의 정보 계층에서 가장 큰 글자를 사용한다. IBM 제품 UI에서는 컨테이너나 대화상자 안의 폼에 `$productive-heading-03` 토큰을 자주 사용한다. 페이지에 폼만 있다면 더 큰 크기를 사용한다. 제목 뒤에 짧은 설명을 붙일 수도 있다.

**그룹·구역 제목**

그룹 제목은 폼 안의 컨트롤과 필드 묶음을 설명한다. 맥락과 폼 제목 크기에 맞춰 조정한다. 필드 레이블보다 크고 폼 제목보다 분명히 작아야 한다. 요구하는 내용을 논리적으로 이해할 수 있도록 입력을 묶는다. 제목은 짧고 정확하게 쓰되 필요하면 짧은 설명도 추가할 수 있다.

<a id="spacing"></a>

### 간격

입력이 너무 가까우면 혼동을 준다. 각 요소와 입력 묶음 사이에 충분한 간격을 두도록 바깥 여백, 간격 단위, Gutter, 주요 정렬선을 활용한다. 자세한 내용은 [2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)를 확인한다.

**폼의 맥락**

폼은 전용 페이지, 대화상자, 타일, 사이드 패널에 나타날 수 있다. 맥락에 따라 구조와 세로 간격이 달라진다. 보통 전용 페이지가 더 복잡한 작업을 수용할 수 있다. 자세한 내용은 아래 [폼 변형](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms/forms#variants)을 확인한다.

전용 페이지는 반응형 그리드로 구조를 정한다. 대화상자·사이드 패널은 박스 모델을 사용하므로 Mini unit으로 필드 너비를 정한다. 어느 경우든 정렬과 기하 구조의 일관성이 중요하다.

제품의 개별 입력 필드는 맥락과 무관하게 기본 높이 40px를 사용한다. 전용 페이지는 필드 사이 32px를 권장한다. 사이드 패널·모달처럼 컨테이너 안에 있는 폼은 24px 또는 16px로 줄일 수 있다.

**입력·행동·구역 분리**

구역 사이 세로 간격도 전용 페이지인지 컨테이너인지에 따라 달라진다. 그룹 간격은 개별 입력 간격과의 관계를 기준으로 조정한다. 예를 들어 입력 사이가 24px이면 첫 입력 전과 구역 사이에 32px를 검토한다. 입력 사이가 32px이면 해당 위치에 40px를 검토한다.

일반적으로 마지막 입력과 버튼·버튼 묶음 사이에 48px를 권장한다. 모바일과 일부 컨테이너 폼에서는 달라질 수 있다.

![폼 간격의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form_spacing.png)

**구분선**

정보 묶음을 나누기 위해 구분선을 자주 사용한다. Carbon에는 너비·두께·세로 여백 등 폼 안의 구분선에 대한 통합 지침이 아직 없다. 향후 더 자세한 지침을 제공하려고 한다.

<a id="columns"></a>

### 열

[Nielsen Norman Group 연구](https://www.nngroup.com/articles/web-form-design/)를 바탕으로 Carbon은 일반적으로 단일 열 폼을 권장한다. 여러 열은 입력 순서를 잘못 이해하기 쉽기 때문이다. 다만 큰 화면에 빈 공간이 많으면 여러 열이 좋아 보일 수 있고, 특정 상황에서는 적절하다.

여러 열을 사용한다면 페이지의 입력 수, 항목 사이의 관계, 제품 창의 화면 크기에 따라 열 수를 정한다.

상식에 따라 관련 필드를 가로로 묶는다. 논리적으로 관련되어 있으면 한 줄에 두세 개를 놓아도 문제가 없다. 예시는 다음과 같다.

- [이름][중간 이름 이니셜][성]
- [신용카드 번호][만료일][보안 코드]
- [도시][주·도][우편번호]

여러 단계로 나누는 것이 더 적절한 상황에서 한꺼번에 너무 많은 정보를 보여줘 부담을 주지 않는다.

![권장: 입력이 많으면 다단계 폼을 검토한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/do_multi_step_form.png)

권장: 입력이 많으면 다단계 폼을 검토한다.

![비권장: 특히 모달에서 너무 많은 입력을 한꺼번에 제공하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/do_not_columns.png)

비권장: 특히 모달에서 너무 많은 입력을 한꺼번에 제공하지 않는다.

<a id="variants"></a>

## 변형

앞서 설명했듯 폼은 사용 목적과 상황에 따라 전용 페이지, 사이드 패널, 대화상자로 제공할 수 있다.

형태 선택

| 폼 변형     | 사용 목적                                               | 맥락*                                                      |
| ----------- | ------------------------------------------------------- | ---------------------------------------------------------- |
| 전용 페이지 | 복잡하거나 길거나 여러 단계로 이루어진 사용자 입력 요청 | 서비스 프로비저닝 같은 신규 서비스 생성, 복잡한 주문 폼 등 |
| 대화상자    | 편집·관리와 관련된 중요하고 빈도가 낮은 입력 요청       | 사용자 권한, 서비스 업그레이드                             |
| 사이드 패널 | 영향받는 정보를 참조하면서 반복하는 입력 요청           | 데이터 테이블의 행 정보 조정                               |

- 이 부분은 제품 팀의 더 많은 의견을 수집하고 있다. 사용 사례를 알려주기 바란다.

**대화상자 폼:**

- 입력이 다섯 개 미만이면 대화상자 폼을 사용한다.
- Accordion이나 Tabs에 정보를 숨기지 않는다.
- 더 자세한 지침을 제공하는 [대화상자 패턴](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs/dialogs#overview)을 곧 공개할 예정이다.

**사이드 패널 폼:**

- 입력이 다섯 개보다 많으면 사이드 패널 폼을 사용한다.
- Accordion이나 Tabs에 정보를 숨기지 않는다.

<a id="accessibility"></a>

## 접근성

먼저 사용하는 각 컴포넌트의 접근성 지침을 확인한다. 모든 텍스트 입력에는 내용을 설명하는 보이는 레이블과 입력 형식의 명시적 안내가 있어야 한다. 폼 전체를 `<form>` 요소로 감싼다.

사용자가 폼에 들어가기 전에 요구사항을 알리고 명시해야 한다.

시각장애 사용자에게 가장 큰 어려움은 폼의 순서다. 탭으로 이동할 수 있어야 하고 필수 입력임을 명확히 표시해야 한다.

잘못 입력한 값이나 누락된 필수 입력을 알려주는 검증 메시지를 제공한다.

도움말 텍스트(`label`)로 필드 작성 방법, 필수·선택 여부, 데이터 형식과 그 밖의 관련 정보를 안내한다.

각 폼 요소의 자세한 접근성 지침은 [WCAG 웹사이트](https://www.w3.org/WAI/tutorials/forms/instructions/)를 확인한다.

<a id="related"></a>

## 관련 문서

컴포넌트

- [Button — 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- [Checkbox](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/guidelines)
- [Combo box](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines#combo-box)
- [Multiselect](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines#multiselect)
- [Password input — 비밀번호 입력](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines#password-input)
- [Radio button — 라디오 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/guidelines)
- [Text area — 여러 줄 입력](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines#text-area)
- [Text input — 텍스트 입력](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines#text-input)
- [Toggle](https://www.carbondesignsystem.com/building-blocks/core/components/toggle/guidelines)

패턴

- [Dialogs — 대화상자](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs/dialogs)
- [Notifications — 알림](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines)

<a id="references"></a>

## 참고 자료

- Alita Joyce, [Tooltip 지침](https://www.nngroup.com/articles/tooltip-guidelines/), Nielsen Norman Group, 2019년
- Jakob Nielsen, [확인·취소와 취소·확인: 버튼 순서의 문제](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/), Nielsen Norman Group, 2008년
- Kathryn Whitenton, [웹사이트 폼 사용성의 핵심 권장사항 10가지](https://www.nngroup.com/articles/web-form-design/), Nielsen Norman Group, 2016년
- Luke Wroblewski, [Accordion 폼 테스트](https://www.lukew.com/ff/entry.asp?1190), A List Apart, 2010년

<a id="further-reading"></a>

### 더 읽을 자료

- Nick Babich, [기본값의 힘](https://uxplanet.org/the-power-of-defaults-992d50b73968), UX Planet, 2017년
- Raluca Budiu, [폼의 필수 입력 표시](https://www.nngroup.com/articles/required-fields/), Nielsen Norman Group, 2019년
- Andrew Coyle, [더 좋은 폼 설계](https://uxdesign.cc/design-better-forms-96fadca0f49c), UX Collective, 2016년
- Hoa Loranger, [여백으로 폼 요소를 효과적으로 묶는 빠른 개선 방법](https://www.nngroup.com/articles/form-design-white-space/), Nielsen Norman Group, 2013년
- Marieke McCloskey, [데스크톱의 복잡한 콘텐츠에 Accordion이 항상 정답은 아니다](https://www.nngroup.com/articles/accordions-complex-content/), Nielsen Norman Group, 2014년
- Jakob Nielsen, [기본값의 힘](https://www.nngroup.com/articles/the-power-of-defaults/), Nielsen Norman Group, 2015년

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 의견이나 질문, 기능 요청, 그 밖의 제안을 남겨 이 지침의 개선에 참여할 수 있다.
