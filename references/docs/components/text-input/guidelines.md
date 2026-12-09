# Text input — 텍스트 입력 / 사용 지침 (guidelines)

- 원문: [text-input / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

텍스트 입력으로 사용자는 짧은 입력과 긴 입력에 자유 형식 글을 입력할 수 있으며, 다양한 데이터 입력 요구를 지원한다.

<a id="overview"></a>

## 개요

텍스트 입력으로 사용자는 자유 형식 글 데이터를 입력할 수 있다. 사용하는 텍스트 필드 유형은 사용자가 입력할 것으로 예상하는 콘텐츠 길이를 반영해야 한다. 기본 텍스트 입력은 짧은 한 줄 콘텐츠에, 텍스트 영역은 더 긴 여러 줄 입력에 쓴다.

![텍스트 입력과 텍스트 영역 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-2.png)

<a id="when-to-use"></a>

### 사용할 때

- 사용자가 미리 정한 선택지로 예측할 수 없는 고유한 정보를 입력해야 할 때
- 사용자가 기억하는 데이터를 복잡한 제어보다 자유 형식으로 더 빨리 입력할 수 있을 때

<a id="when-not-to-use"></a>

### 사용하지 않을 때

사용자가 미리 정해진 목록의 선택지만 입력할 수 있으면 자유 형식 텍스트 입력을 쓰지 않는다. 오류가 생기기 쉽다. 대신 드롭다운, 선택 입력, 라디오 버튼 그룹 같은 선택 제어를 고려한다.

<a id="variants"></a>

### 변형

| 변형                                   | 목적                                                        |
| -------------------------------------- | ----------------------------------------------------------- |
| [Text input](guidelines.md#text-input) | 예상 사용자 입력이 글 한 줄일 때                            |
| [텍스트 영역](guidelines.md#text-area) | 예상 사용자 입력이 여러 줄에 걸칠 수 있는 몇 단어 이상일 때 |

<a id="text-input"></a>

## 텍스트 입력

예상 사용자 입력이 글 한 줄이면 텍스트 입력을 쓴다. 텍스트 입력은 높이가 고정되어 있으며, 글자, 숫자, 기호의 어떤 조합이든 단순한 자유 형식 데이터를 입력하는 데 쓴다. 텍스트 입력의 스타일은 기본형과 유동형 두 가지이며, 기능은 같지만 생김새가 다르다. 컴포넌트를 어떻게, 어디에서 쓰는지에 따라 스타일이 정해진다.

| 스타일 | 목적                                                                                                                                                                                               |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 기본   | 기본형은 가장 흔히 쓰는 텍스트 입력 스타일이며 라벨과 도움말 글이 필드 바깥에 있다. 입력 컴포넌트 사이에 여백이 필요할 때, 또는 공간이 귀하고 작은 컴포넌트가 필요한 productive 상황에서 쓴다.     |
| 유동형 | 유동형은 더 expressive한 상황에서 쓰는 텍스트 입력의 대안 스타일이다. 유동형 폼, 둘러싸인 공간, 도구 막대 같은 복잡한 컴포넌트에 붙여 쓸 때 쓴다. 유동형 컴포넌트는 항상 주변 컴포넌트와 맞붙는다. |

<a id="anatomy"></a>

### 구조

**기본**

![기본 스타일 텍스트 입력의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-anatomy-fixed.png)

**유동형**

![유동형 스타일 텍스트 입력의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-anatomy-fluid.png)

1. **라벨**: 필드에 입력해야 할 콘텐츠를 사용자에게 알리는 글이다. 접근성 예외 승인을 받지 않으면 필수다.
2. **값**: 사용자가 필드에 입력한 콘텐츠다.
3. **필드**: 사용자가 데이터를 입력하는 컨테이너다. 글이 아닌 요소의 3:1 대비 기준을 충족해야 한다.
4. **도움말 글**(선택): 사용자에게 추가 도움이나 맥락을 주는 보조 글이다. 흔히 올바른 데이터 형식을 설명하는 데 쓴다. 기본 스타일에서는 필드 아래에 두고, 유동형 스타일에서는 툴팁으로 보여 준다.

<a id="sizing"></a>

### 크기 지정

**기본 입력 높이**

기본 텍스트 입력의 높이 크기는 네 가지다. extra small, small, medium, large이다. 크기를 네 가지 지원하면 레이아웃을 구성할 때 더 유연하다. 같은 페이지의 폼 컴포넌트를 짝지을 때는 필드 높이를 일관되게 쓴다.

| 크기             | 높이(px/rem) | 사용 사례                                                                                                             |
| ---------------- | ------------ | --------------------------------------------------------------------------------------------------------------------- |
| Extra small (xs) | 24 / 1.5     | 공간이 가장 좁거나 길고 복잡한 폼에 텍스트 입력을 둘 때 쓴다.                                                         |
| Small (sm)       | 32 / 2       | 공간이 좁거나 길고 복잡한 폼에 텍스트 입력을 둘 때 쓴다.                                                              |
| Medium (md)      | 40 / 2.5     | 기본 크기이며 가장 흔히 쓰는 크기다. 확실하지 않으면 medium 크기를 쓴다.                                              |
| Large (lg)       | 48 / 3       | 쓸 수 있는 공간이 넉넉할 때 쓴다. large 크기는 보통 단순한 폼에서, 또는 텍스트 입력이 페이지에 단독으로 있을 때 쓴다. |

![기본 텍스트 입력 높이](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-size-fixed-1.png)

_기본 텍스트 입력 높이_

![기본 비밀번호 텍스트 입력 높이](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-size-fixed-password-1.png)

_기본 비밀번호 텍스트 입력 높이_

**유동형 입력 높이**

유동형 텍스트 입력의 높이는 하나뿐이며 기본 텍스트 입력 높이보다 커 보인다. 입력 높이는 고정이며, 오류나 경고 상태일 때만 높이가 커진다.

![유동형 텍스트 입력 높이](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-size-fluid.png)

<a id="text-area"></a>

## 텍스트 영역

예상 사용자 입력이 몇 단어 이상이고 여러 줄에 걸칠 수 있으면 텍스트 영역을 쓴다. 흔히 사용자 의견이나 설명 같은 기능에 쓴다. 비밀번호 기능을 제외하면 텍스트 입력과 같은 상태와 기능을 모두 지원한다. 텍스트 영역에는 크기 조절 손잡이, 단어 수 표시, 글자 수 표시처럼 텍스트 입력에 없는 고유 기능이 몇 가지 있다.

| 스타일 | 목적                                                                                                                                                                                               |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 기본   | 기본형은 가장 흔히 쓰는 텍스트 영역 스타일이며 라벨과 도움말 글이 필드 바깥에 있다. 입력 컴포넌트 사이에 여백이 필요할 때, 또는 공간이 귀하고 작은 컴포넌트가 필요한 productive 상황에서 쓴다.     |
| 유동형 | 유동형은 더 expressive한 상황에서 쓰는 텍스트 영역의 대안 스타일이다. 유동형 폼, 둘러싸인 공간, 도구 막대 같은 복잡한 컴포넌트에 붙여 쓸 때 쓴다. 유동형 컴포넌트는 항상 주변 컴포넌트와 맞붙는다. |

<a id="anatomy"></a>

### 구조

**기본**

![기본 스타일 텍스트 영역의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-usage-anatomy-fixed.png)

**유동형**

![유동형 스타일 텍스트 영역의 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-usage-anatomy-fluid.png)

1. **라벨**: 필드에 입력해야 할 콘텐츠를 사용자에게 알리는 글이다. 접근성 예외 승인을 받지 않으면 필수다.
2. **값**: 사용자가 필드에 입력한 콘텐츠다.
3. **필드**: 사용자가 데이터를 입력하는 컨테이너다. 글이 아닌 요소의 3:1 대비 기준을 충족해야 한다.
4. **크기 조절 손잡이**: 사용자가 필드 높이를 늘리거나 줄이게 한다.
5. **선택·필수 표시**(선택): 사용자가 채워야 하는 필드가 선택인지 필수인지 나타내는 라벨이다.
6. **수 표시**(선택)

- 글자 수 표시: 입력한 글자 수와 허용되는 전체 글자 수를 나타낸다.
- 단어 수 표시: 입력한 단어 수와 허용되는 전체 단어 수를 나타낸다.

<a id="sizing"></a>

### 크기 지정

텍스트 영역의 높이는 바뀔 수 있으며, 사용자가 필드 오른쪽 아래의 크기 조절 손잡이로 늘리거나 줄일 수 있다. 기본적으로 텍스트 영역의 최소 높이는 40px/2.5rem이며 최대 높이는 없다.

<a id="resize-handle"></a>

#### 크기 조절 손잡이

기본형과 유동형 텍스트 영역 모두에 크기 조절 손잡이가 기본으로 있다. 사용자가 필드 높이를 늘리거나 줄이게 한다. 크기 조절 손잡이는 텍스트 영역 컨테이너의 너비에는 영향을 주지 않고 높이에만 영향을 준다. 사용자가 필드 크기를 안의 콘텐츠보다 작게 하면 세로 스크롤이 생긴다.

![텍스트 영역의 크기 조절 손잡이 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-usage-resize.png)

<a id="formatting"></a>

## 형식

<a id="alignment"></a>

### 정렬

입력 라벨은 그리드와 페이지의 다른 글자 요소에 세로로 맞춰야 한다. 입력 컨테이너의 정렬은 사용하는 텍스트 입력 스타일에 따라 다르다. 기본 입력은 항상 열에 맞붙고 유동형 입력은 거터에 걸친다.

![권장: 필드 컨테이너를 그리드에 맞춘다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-4-do-1.png)

권장: 입력 라벨이 페이지의 다른 글과 정렬되도록 기본 입력 컨테이너를 그리드에 맞춘다.

![권장: 유동형 필드 컨테이너를 거터에 걸친다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-4-do-fluid.png)

권장: 입력 라벨이 페이지의 다른 글과 정렬되도록 유동형 입력 컨테이너를 거터에 걸친다.

<a id="placement"></a>

#### 배치

텍스트 입력과 텍스트 영역 모두 필드 너비는 의도한 콘텐츠 길이를 반영하면서도 그리드 열이나 미니 단위 그리드에 맞춰야 한다. 높이와 달리 텍스트 영역의 너비는 사용자가 조절할 수 없다. 최소·최대 너비는 없지만, 모으려는 데이터에 비해 지나치게 넓은 필드는 피한다.

![권장: 비례에 맞는 너비를 쓴다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-width-do.png)

권장: 권장: 텍스트 입력 너비를 콘텐츠에 비례하게 하고 그리드 열에 맞춘다.

![비권장: 입력을 지나치게 넓게 하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-width-dont.png)

비권장: 비권장: 공간을 채우려고 텍스트 입력을 지나치게 넓게 하지 않는다.

<a id="alignment"></a>

### 정렬

라벨과 필드 컨테이너는 그리드와 페이지의 다른 폼 컴포넌트에 세로로 맞춰야 한다.

![권장: 필드 컨테이너를 그리드에 맞춘다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-4-do-1.png)

권장: 권장: 필드 컨테이너를 그리드에 맞춘다.

![비권장: 필드 글을 그리드에 맞추고 필드를 거터에 걸치지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-4-dont.png)

비권장: 비권장: 필드 글을 그리드에 맞추고 필드를 거터에 걸치지 않는다.

<a id="content"></a>

## 콘텐츠

<a id="main-elements"></a>

### 주요 요소

<a id="labels"></a>

#### 라벨

효과적인 라벨은 사용자가 텍스트 입력에 어떤 정보를 넣을지 이해하도록 돕는다. 텍스트 필드에는 항상 라벨이 있어야 한다. 입력의 맥락 때문에 보이는 라벨이 필요 없는 드문 경우가 있지만, 라벨 없는 디자인을 진행하기 전에 접근성 전문가와 상의하기를 권한다.

- 제품 이름과 고유 명사를 제외한 모든 라벨에 문장형 대소문자를 쓴다.
- 라벨은 짧고 간결하게 유지한다.
- 라벨 이름 뒤에 쌍점을 쓰지 않는다.

<a id="helper-text"></a>

#### 도움말 글

선택 사항인 도움말 글은 사용자가 필드를 올바르게 채우도록 돕는 관련 정보다. 흔히 올바른 데이터 형식을 설명하는 데 쓴다.

- 문장형 대소문자를 쓰고, 대부분 문장 부호가 있는 완전한 문장으로 쓴다.
- 도움말 글을 쓰면 필드 아래에 계속 보이며, 오류나 경고 메시지가 대신할 때만 바뀐다.

<a id="placeholder-text"></a>

#### 자리 표시 글

선택 사항인 자리 표시 글은 무엇을 입력할지 힌트나 예시를 준다. 자리 표시 글은 사용자가 입력을 시작하면 사라진다. 그래서 계속 보이는 라벨을 대신하거나 중요한 정보를 담아서는 안 된다.

- 문장형 대소문자를 쓰고, 대부분 문장 부호 없이 직접적인 서술로 쓴다.
- 자리 표시 글은 필수가 아니며 기본적으로 텍스트 입력 필드에 보이지 않는다.
- 자리 표시 글은 사용자 상호작용에 해로울 수 있으므로 필요할 때만 더한다.

<a id="overflow-content"></a>

### 넘치는 콘텐츠

<a id="overflow-in-a-text-input"></a>

#### 텍스트 입력의 넘침

사용자 콘텐츠가 뜻밖에 텍스트 입력 한 줄보다 길면, 커서를 값의 한쪽 끝에서 다른 쪽 끝으로 옮길 때 값 콘텐츠가 필드 컨테이너 안에서 가로로 스크롤될 수 있다.

<a id="overflow-in-a-text-area"></a>

#### 텍스트 영역의 넘침

사용자 콘텐츠가 높이가 바뀌는 텍스트 영역의 세로 공간을 넘으면, 사용자는 크기 조절 손잡이로 필드 컨테이너를 늘리거나 정해진 필드 컨테이너 안에서 콘텐츠를 세로로 스크롤할 수 있다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="universal-behaviors"></a>

## 공통 동작

이 절의 동작은 모든 변형에 공통이다. 변형마다 고유한 동작은 아래 각 컴포넌트 변형 절을 참고한다.

<a id="states"></a>

### 상태

텍스트 입력과 텍스트 영역에는 여러 상호작용 상태가 있다. 활성, 입력 중, 포커스, 오류, 경고, 비활성, 스켈레톤, 읽기 전용이다. 텍스트 입력과 텍스트 영역의 상호작용 상태에 관한 자세한 내용은 [사양 탭](specifications.md)을 참고한다.

| 상태      | 사용할 때                                                                                                                                                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 활성      | 텍스트 입력이나 텍스트 영역이 작동 중이지만 사용자가 직접 상호작용하지 않을 때. 흔히 컴포넌트의 기본 또는 일반 상태라고 한다. 활성 텍스트 입력 필드에는 콘텐츠가 없거나, 자리 표시 글이 있거나, 사용자가 만든 콘텐츠가 있을 수 있다.              |
| 누름      | 사용자가 필드에 콘텐츠를 입력하고 있을 때                                                                                                                                                                                                         |
| 포커스    | 사용자가 텍스트 입력이나 텍스트 영역으로 `tabs` 이동하거나 클릭하면 포커스를 받아, 사용자가 컴포넌트로 이동했음을 나타낸다.                                                                                                                       |
| 오류      | 사용자 입력이 유효하지 않거나 필수 텍스트 입력·텍스트 영역을 채우지 않았을 때. 시스템 오류로 나타날 수도 있다. 데이터를 제출하거나 저장하기 전에 사용자의 대응이 필요하다.                                                                        |
| 경고      | 예외 상황에 사용자의 주의를 끌어야 할 때. 그 상황이 오류는 아닐 수 있지만 해결하지 않으면 문제가 생길 수 있다.                                                                                                                                    |
| 비활성    | 사용자가 컴포넌트와 상호작용할 수 없고 모든 대화형 기능이 제거되었을 때. 읽기 전용 상태와 달리 비활성 상태는 포커스를 받지 않고, 화면 낭독기가 읽지 않으며, 시각 대비 기준을 통과할 필요가 없다. 그래서 내용을 해석해야 하는 경우 접근할 수 없다. |
| 스켈레톤  | 첫 페이지 로딩 때 텍스트 입력이나 텍스트 영역이 아직 다 불러와지지 않았음을 나타내는 데 쓴다.                                                                                                                                                     |
| 읽기 전용 | 사용자가 컴포넌트를 검토할 수 있지만 수정할 수 없을 때. 이 상태는 비활성 상태처럼 모든 대화형 기능을 제거하지만, 여전히 포커스를 받을 수 있고, 화면 낭독기로 접근할 수 있으며, 읽기 쉽도록 시각 대비 기준을 통과한다.                             |

<a id="validation"></a>

### 유효성 검사

실시간 검사는 사용자가 폼을 채울 때 과정을 간소화하고 데이터를 깨끗하게 유지하도록 돕는다. 그렇지 않으면 사용자가 관련 폼을 제출할 때 텍스트 입력 데이터를 검사한다. 오류와 검사에 관한 전체 안내는 [폼 패턴](../../patterns/forms.md)을 참고한다.

<a id="invalid"></a>

#### 유효하지 않음

데이터가 유효하지 않거나 필수 필드가 비어 있으면 오류 상태가 나타난다. 오류 상태에는 유효하지 않은 콘텐츠를 나타내는 시각 표시가 세 가지 있다. 빨간 테두리, 오류 아이콘 표시, 오류 메시지다.

![오류 상태가 나타나는 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-2.gif)

<a id="required-versus-optional"></a>

### 필수와 선택

상황에 따라 텍스트 입력을 선택이나 필수로 표시할 수 있다. 필수 표시에 관한 자세한 안내는 [폼 패턴](../../patterns/forms.md)을 참고한다.

![선택 필드 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-optional-do.png)

권장: 필드 대부분이 필수이면 선택 필드 라벨에만 (optional)을 표시한다.

![필수 필드 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-required-do.png)

권장: 필드 대부분이 선택이면 필수 필드 라벨에만 (required)를 표시한다.

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 필드 컨테이너를 클릭하여 텍스트 입력을 실행할 수 있다. 비밀번호 표시 전환처럼 텍스트 입력과 연결된 추가 행동을 실행하려면 따로 클릭해야 한다.

**기본**

![기본 스타일 텍스트 입력의 클릭 대상 영역 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-mouse-fixed.png)

**유동형**

![유동형 스타일 텍스트 입력의 클릭 대상 영역 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-mouse-fluid.png)

<a id="keyboard"></a>

#### 키보드

추가 키보드 상호작용은 [접근성 탭](accessibility.md)을 참고한다.

| 키                              | 상호작용                                             |
| ------------------------------- | ---------------------------------------------------- |
| 탭                              | 텍스트 입력에 포커스를 준다.                         |
| Enter나 Space                   | 비밀번호 표시 전환처럼 입력에 더한 관련 행동을 연다. |
| Esc                             | 입력에 더한 관련 행동을 닫는다.                      |
| ctrl or opt + left/right arrows | 필드 안에서 단어 단위로 이동한다.                    |
| ctrl or opt + up/down arrows    | 입력 콘텐츠의 시작이나 끝으로 이동한다.              |

<a id="modifiers"></a>

## 수정 옵션

<a id="password-input"></a>

### 비밀번호 입력

비밀번호 입력은 텍스트 입력의 하위 변형이다. 개인 데이터를 모으는 데 쓰며 사용자가 입력하는 글자를 숨긴다. 사용자는 입력 필드 맨 오른쪽의 보기 아이콘을 클릭하여 글자를 보이게 할 수 있다. 비밀번호 입력을 쓸 때는 허용되는 글자 유형이나 날짜 구조처럼 데이터 형식의 요구 사항을 나열하는 자세한 도움말 글을 제공한다.

![비밀번호 입력 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-usage-password.png)

<a id="character-counter"></a>

### 글자 수 표시

텍스트 영역에 글자 수 표시를 더해 입력한 글자 수와 허용되는 전체 글자 수를 나타낼 수 있다. 최대 글자 수에 이르면 텍스트 영역은 사용자가 글자를 더 입력하지 못하게 하고 한도에 이르렀다는 메시지를 사용자에게 줘야 한다.

![텍스트 영역의 글자 수 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-character-counter.png)

<a id="word-counter"></a>

### 단어 수 표시

텍스트 영역에 단어 수 표시를 더해 입력한 단어 수와 허용되는 전체 단어 수를 나타낼 수 있다. 최대 단어 수에 이르면 텍스트 영역은 사용자가 글자를 더 입력하지 못하게 하고 한도에 이르렀다는 메시지를 사용자에게 줘야 한다.

![텍스트 영역의 단어 수 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-area-word-counter.png)

<a id="ai-presence"></a>

## AI 존재 표시

텍스트 입력과 텍스트 영역에는 입력에 AI 라벨이 있을 때 AI 시각 스타일을 적용하는 수정 옵션이 있다. AI 변형은 일반 버전과 똑같이 작동하며 AI 라벨만 더해진다. AI 라벨은 시각적 표시이자 설명 가능성 팝오버의 트리거다.

AI를 위한 설계에 관한 자세한 내용은 [Carbon for AI](../../foundations/carbon-for-ai/README.md) 지침을 참고한다.

**기본**

![기본 텍스트 입력과 텍스트 영역의 AI 존재 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-text-area-ai-presence-default.png)

**유동형**

![유동형 텍스트 입력과 텍스트 영역의 AI 존재 표시 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-text-area-ai-presence-fluid.png)

<a id="revert-to-ai"></a>

## AI 값으로 되돌리기

텍스트 입력과 텍스트 영역은 사용자의 상호작용에 따라 AI 변형과 AI가 아닌 변형 사이를 오갈 수 있다. 사용자가 AI가 제안한 콘텐츠를 직접 바꾸면 입력이 AI 변형에서 AI가 아닌 변형으로 바뀐다. 편집한 뒤에도 사용자는 AI 값으로 되돌리기 버튼으로 처음 AI가 생성한 콘텐츠로 돌아갈 수 있어야 한다.

**기본**

![기본 텍스트 입력과 텍스트 영역의 AI 되돌리기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-text-area-ai-revert.png)

**유동형**

![유동형 텍스트 입력과 텍스트 영역의 AI 되돌리기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-text-area-ai-revert-fluid.png)
