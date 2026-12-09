# Login — 로그인

- 원문: [Login](https://www.carbondesignsystem.com/building-blocks/core/patterns/login)
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

로그인 페이지는 자격 증명을 입력하거나 지원하는 다른 인증 방법을 이용하여 앱에 접근하게 한다.

<a id="overview"></a>

## 개요

로그인은 제품과 사용자의 첫 상호작용인 경우가 많다. 진입점의 경험은 브랜드와 제품 경험을 형성하는 중요한 순간이며 전체 경험의 분위기를 결정한다.

<a id="anatomy-of-a-basic-login-screen"></a>

### 기본 로그인 화면의 구성

![로그인 페이지의 구성](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/1_Login_anatomy_1120.png)

1. **제목:** 로그인 흐름 맨 위에 둔다. 일관성을 위해 영문 표기는 ‘Sign in’ 같은 변형 대신 ‘Log in’을 사용한다. 상황에 맞으면 제품명을 포함할 수 있고 필요하면 다음 줄로 넘길 수 있다.
2. **계정 생성 — 선택:** 계정 생성용 URX 폼 링크다. 위치는 레이아웃에 따라 달라질 수 있다.
3. **필수 필드:** 사용자 ID와 비밀번호 모두 필수다. 다만 IBM의 권장 흐름은 ID에 의존하는 비밀번호 입력을 단계적으로 공개한다. ID는 보통 이메일 주소이며 제품에 따라 ID 유형 선택을 함께 제공할 수 있다.
4. **ID·비밀번호 찾기:** 사용자명이나 비밀번호를 복구하는 페이지로 연결한다.
5. **ID 기억 — 선택:** ID를 저장하고 다음 로그인 때 미리 채운다. 필수 입력 아래에 둔다. 무엇을 기억하는지, 즉 ‘사용자 ID’를 저장한다는 점을 명시하여 혼동을 막는다.
6. **대체 로그인 — 선택:** 다른 인증 방법을 순서대로 표시한다.
7. **계속 버튼:** 주요 행동의 레이블은 ‘계속’으로 한다. 클릭하면 이메일을 검증하고 SSO 또는 비밀번호 흐름으로 안내한다.
8. **도움말 — 선택:** 사용자 ID 관련 질문과 문제를 위한 도움말 링크다.
9. **배경 이미지 — 선택:** 제품 팀 지침에 맞는 자산을 선택한다. 팀 지침은 IBM Design Language를 따라야 한다. 브랜드·하위 브랜드 지침은 [IBM Brand Center](https://www.ibm.com/brand/?_gl=1*1cgwb46*_ga*NjAwOTc4MTI5LjE3NzE4NjQ5NzA.*_ga_FYECCCS21D*czE3ODExMTYwNDAkbzIzOCRnMSR0MTc4MTExNjU0MiRqMSRsMCRoMA..)를 확인한다.

<a id="when-to-use"></a>

### 사용할 때

다음 상황에서 로그인 페이지를 표시한다.

- 사용자가 앱에 접근하려는 경우
- 사용자가 자발적으로 로그아웃한 경우. 확인 메시지를 보여준 뒤 로그인 페이지로 자동 이동한다.
- 활동이 없어 자동 로그아웃한 경우. 다시 로그인하면 로그아웃 전 마지막 페이지로 돌아가야 한다.

<a id="behavior"></a>

## 동작

<a id="progressive-authentication"></a>

### 단계적 인증

IBM은 제품 로그인에 단계적 인증을 기본으로 사용한다. 불필요한 방해 요소를 없애고 필요한 인증 흐름으로 자동 안내하여 인지 부담을 줄인다.

먼저 ID를 요청하고 ‘계속’ 버튼을 제공한다. 사용자가 여러 선택지를 읽고 결정하는 대신 시스템이 뒤에서 필요한 경로를 판단한다. 이후 SSO로 이동하거나 비밀번호 입력을 표시한다.

<a id="sso"></a>

#### SSO

SSO는 제품마다 별도의 ID·비밀번호를 쓰는 대신 하나의 인증 창구로 서로 다른 제품에 로그인하게 한다. 여러 회사에서 직원이 한 번 로그인하여 여러 도구를 사용하도록 이 방식을 사용한다.

SSO 이메일을 입력하고 ‘계속’을 누르면 조직의 SSO 흐름으로 이동한다. 서버에서 SSO 이메일인지 판단할 수 없다면 SSO 흐름으로 가는 버튼을 제공한다.

<a id="username-and-password"></a>

#### 사용자명과 비밀번호

SSO가 아닌 이메일이면 비밀번호 흐름으로 이동한다. ID 입력 실수를 수정할 수 있도록 이전 단계로 돌아가는 방법과 비밀번호 찾기 버튼을 제공한다.

비밀번호 단계에서 ‘로그인’을 누르기 전까지 존재하지 않는 이메일·사용자명이라는 오류를 표시하지 않는다. 유효한 계정 정보가 노출되지 않게 하여 제품 보안을 돕는다.

![사용자명과 비밀번호 페이지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/2_Login_flow_1120.png)

<a id="multi-factor-authentication"></a>

#### 다중 요소 인증

MFA는 본인 확인을 위해 둘 이상의 자격 증명을 요구한다. 사용 편의성을 유지하면서 보안 계층을 추가한다. 보통 비밀번호와 SMS 코드나 보유한 복구 코드 같은 추가 증명을 조합한다.

Carbon에는 MFA 통합 지침이 아직 없다. 제품마다 방식이 달라 앞으로 연구하여 더 탄탄한 공통 지침을 제공하려고 한다.

<a id="separate-authentication-methods"></a>

#### 분리된 인증 방법

시스템 뒤에서 인증 방법을 구분할 수 없다면 처음부터 각 경로의 버튼을 제공한다. 플랫폼·제품이 제공할 대체 인증은 제품 팀의 지침에 따라 정한다.

주요 버튼을 입력 옆에 유지할 수 있도록 이 구성에는 Default 입력과 버튼을 사용한다. 아래 [Fluid와 Default 입력 비교](login.md#fluid-vs-default-components)를 확인한다. 대체 인증의 로고는 해당 브랜드 지침을 따른다. 대표적인 지침은 다음과 같다.

- [Azure 브랜드 지침](https://docs.microsoft.com/en-us/azure/active-directory/develop/howto-add-branding-in-azure-ad-apps)
- [GitHub 브랜드 지침](https://github.com/logos)
- [Google 브랜드 지침](https://developers.google.com/identity/branding-guidelines)

![대체 인증을 제공하는 로그인 폼의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/3_Login_alternates_1120.jpg)

대체 인증을 제공하는 로그인 폼의 예시다.

<a id="errors-and-validation"></a>

### 오류와 검증

효과적인 오류 메시지는 좋은 경험에 중요하다. 앱에 로그인하지 못하면 사용자는 좌절하고 과제를 수행할 수 없다.

오류는 항상 로그인 화면에서 표시하고 가능하면 인라인 오류를 사용한다. 클라이언트 검증인지 서버 검증인지에 따라 오류 상태를 선택한다.

<a id="content-guidelines"></a>

#### 내용 작성 지침

명확하고 간결하게 쓴다. 무엇이 잘못되었고 어떻게 해결할지 안내한다. 가능한 한 구체적으로 설명한다. 완전한 문장에는 마침표를 쓰고 짧은 구문은 생략할 수 있다.

<a id="client-side-validation"></a>

#### 클라이언트 검증

제출 전에 가능한 많은 데이터를 검증한다. 초점이 필드를 벗어날 때 잘못된 문자나 빈 값 같은 입력 오류를 실시간 확인한다. 로그인 제출 전에 실수를 쉽게 찾아 고치도록 돕는다.

흔한 클라이언트 오류는 다음과 같다.

- 필수 필드가 비어 있음
- 허용하지 않는 문자
- 잘못된 입력 형식

![클라이언트 오류의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/4_Login_errors_1120.png)

클라이언트 오류의 예시다.

Default·Fluid 어느 입력을 쓰든 필수 필드가 빈 상태에서 초점이 나가거나 계속·로그인 버튼을 누르면 해당 필드 아래 인라인 오류를 표시한다. 구체적인 오류 상태는 Fluid 입력 규격을 확인한다. 필드를 채우면 오류를 없앤다.

다음 오류 문구를 제안한다.

| 상황                                       | 메시지                                 |
| ------------------------------------------ | -------------------------------------- |
| _사용자명 필드가 비어 있음_                | IBMid 또는 이메일을 입력하세요.        |
| _비밀번호 필드가 비어 있음_                | 비밀번호를 입력하세요.                 |
| _IBMid·이메일에 허용하지 않는 문자가 있음_ | 올바른 IBMid 또는 이메일을 입력하세요. |
| _IBMid·이메일의 형식이 잘못됨_             | 올바른 IBMid 또는 이메일을 입력하세요. |

<a id="server-side-errors"></a>

#### 서버 오류

제출 후 서버 오류가 발생하면 페이지를 다시 표시하고 비밀번호를 지운 뒤 사용자명 입력으로 돌려보낸다. 인라인 알림으로 오류와 해결 방법을 안내한다. 오류가 여러 개면 알림을 쌓아 표시한다.

![로그인 흐름의 서버 오류 알림 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/5_Login_inline_error_736.png)

로그인 흐름의 서버 오류 알림 예시다.

잘못된 사용자명·비밀번호가 가장 흔하다. 둘 다 제출된 뒤에 유효성을 확인한다. 사용자명이 틀렸든 비밀번호가 틀렸든 같은 일반 오류를 권장한다. 유효한 계정의 노출을 막아 보안을 돕기 위한 것이다.

다음 오류 문구를 제안한다.

| 상황              | 메시지                                                    |
| ----------------- | --------------------------------------------------------- |
| _잘못된 사용자명_ | IBMid 또는 비밀번호가 올바르지 않습니다. 다시 시도하세요. |
| _잘못된 비밀번호_ | IBMid 또는 비밀번호가 올바르지 않습니다. 다시 시도하세요. |

<a id="design-and-layout"></a>

## 설계와 배치

<a id="fluid-vs-default-components"></a>

### Fluid와 Default 컴포넌트 비교

여러 제품 팀이 로그인·가입 흐름에서 Fluid 입력을 선호한다고 밝혔다. 앞에서 제시한 것은 Fluid를 사용하는 이상적인 로그인 패턴이다.

하지만 Default 입력을 선택할 수도 있다. 아래는 Default 입력을 사용하는 대안이다.

Fluid 버튼·입력에는 독립된 컨테이너가 필요하다. Default는 컨테이너 없이 페이지에 놓거나 패널처럼 한쪽 가장자리에 붙은 컨테이너에 놓을 수 있다.

![Default 텍스트 입력을 사용하는 로그인 흐름의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/6_Login_alternates_fixed_1120.png)

Default 텍스트 입력을 사용하는 로그인 흐름의 예시다.

<a id="designing-for-multiple-alternate-logins"></a>

#### 여러 대체 인증의 설계

가능하면 시스템이 인증 경로를 판단하고 사용자가 직접 고르지 않게 하는 방식을 선호한다. 다만 불가능한 제품도 있다. 처음부터 여러 대체 인증을 보여주려면 주요 버튼을 입력에 가깝게 둘 수 있도록 Default 입력·버튼을 사용해야 한다.

위계를 고려하여 대체 인증이 주된 로그인 경로보다 강조되지 않게 한다.

![여러 대체 인증을 표시해도 주요 버튼을 입력에 가장 가깝게 둔다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/7_Login_multiple_alts_1120.png)

여러 대체 인증을 표시해도 주요 버튼을 입력에 가장 가깝게 둔다.

![ID 입력과 주요 버튼 사이에 대체 인증 버튼을 넣지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/8_dont_alt_logins_544.png)

ID 입력과 주요 버튼 사이에 대체 인증 버튼을 넣지 않는다.

![로그인 폼 맨 위에 대체 인증 버튼을 두지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/9_dont_alt_logins_544.png)

로그인 폼 맨 위에 대체 인증 버튼을 두지 않는다.

<a id="position"></a>

### 위치

Carbon은 모범 사례를 제공하되 세부 설계는 제품 팀에 맡긴다. 필드가 그리드를 유지한다면 왼쪽·오른쪽·중앙 중 로그인 위치나 Fluid·Default 선택을 팀에서 정할 수 있다. 승인된 배경 질감, 일러스트, 홍보 콘텐츠의 포함 여부도 정한다. 브랜드·하위 브랜드 지침과 자산은 [IBM Brand Center](https://www.ibm.com/brand/)를 확인한다.

<a id="centered-layout"></a>

#### 중앙 배치

Fluid 로그인 폼을 중앙에 두면 단순한 진입점을 만든다. 방해 요소 없이 로그인이라는 주요 목표에 집중할 수 있다. 사용자는 로그인 페이지에 온 것으로 이미 의도를 드러냈으므로 제품의 추가 설명은 필요하지 않다.

보통 단색 배경이나 승인된 배경 질감과 조합한다. 폼이 중심이므로 복잡한 일러스트는 적합하지 않다.

![배경 질감과 조합한 중앙 로그인 폼의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/10_Login_centered_736.png)

배경 질감과 조합한 중앙 로그인 폼의 예시다.

<a id="split-screen-layout"></a>

#### 화면 분할 배치

제품의 홍보 내용이나 다른 시각 요소를 넣는 대안이다. 로그인 부분은 중앙 배치와 같은 설계·동작을 사용하되 화면 일부 영역에 한정한다.

추가 내용은 적고 빠르게 읽을 수 있어야 하며 폼의 주의를 빼앗지 않아야 한다. 사용자의 주요 목표가 로그인이라는 점을 시각적 설계와 강조에 반영한다.

접근성을 갖추고 경험을 개선한다면 승인된 배경 질감·일러스트를 조합할 수 있다. 색상은 제품이나 전달할 내용과의 연관성을 고려한다. IBM Design Language의 배치 원칙과 글자 스케일로 명확한 계층을 만든다.

홍보나 일러스트 공간을 만들기 위해 Fluid 폼을 한쪽에 정렬할 수도 있다.

![일러스트와 조합한 화면 분할 로그인 폼의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/11_Login_positions_736.png)

일러스트와 조합한 화면 분할 로그인 폼의 예시다.

홍보 내용이 필요하면 로그인과 구역을 분리한다. 테스트에서 사용자는 계정 생성·SSO 같은 행동을 로그인 영역 밖에서 찾지 않았으며 홍보 내용 속에 있으면 놓치는 경우가 많았다.

![링크와 행동 유도를 포함한 홍보 내용은 로그인과 분리한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/12_Login_split_1120.png)

링크와 행동 유도를 포함한 홍보 내용은 로그인과 분리한다.

<a id="spacing"></a>

### 간격

로그인 폼은 화면 중앙의 주 요소이거나 홍보와 함께 분할 배치될 수 있으므로 맥락에 따라 바깥·세로 여백이 달라진다.

<a id="fluid-style-login-form"></a>

#### Fluid 스타일 로그인 폼

그리드상의 너비나 Fluid·Default 입력 선택과 무관하게 일정한 여백을 유지한다. ID 대신 비밀번호가 나타나면서 ID 기억·대체 인증 같은 일부 선택지가 사라져도 공간 관계는 같아야 한다. 애니메이션 중 크기가 튀거나 어색하게 재배치되는 일을 막는다.

![Fluid 입력을 사용하는 중앙 로그인 폼의 바깥·세로 여백 규격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/13_Login_centered_fluid_specs_736.png)

Fluid 입력을 사용하는 중앙 로그인 폼의 바깥·세로 여백 규격이다.

![Default 입력을 사용하는 중앙 로그인 폼의 바깥·세로 여백 규격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/14_Login_centered_fixed_specs_736.png)

Default 입력을 사용하는 중앙 로그인 폼의 바깥·세로 여백 규격이다.

<a id="default-style-login-form"></a>

#### Default 스타일 로그인 폼

컨테이너 안팎에 둘 수 있으며 그리드상의 위치에 따라 바깥 여백이 달라진다. 컨테이너 유무와 무관하게 아래 규격의 세로 간격을 따른다.

선택 사항인 ‘ID 기억’을 사용하지 않으면 해당 요소와 함께 위쪽 24px 여백도 제거하여 간격을 조정할 수 있다.

![Default 입력을 사용하는 화면 분할 로그인 폼의 바깥·세로 여백 규격](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/15_Login_centered_fixed_form_specs_736.png)

Default 입력을 사용하는 화면 분할 로그인 폼의 바깥·세로 여백 규격이다.

<a id="accessibility"></a>

## 접근성

키보드만으로 로그인 폼을 탭 이동하고 페이지를 탐색할 수 있어야 한다. Landmark로 로그인 영역을 구분하여 화면 읽기 프로그램이 입력으로 바로 건너뛰게 한다. 화면 분할이나 추가 내용이 있을 때 특히 중요하다.

<a id="related"></a>

## 관련 문서

- [Button — 버튼](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)
- [Link — 링크](https://www.carbondesignsystem.com/building-blocks/core/components/link/guidelines)
- [Text input — 텍스트 입력](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines)

<a id="references"></a>

## 참고 자료

- Raluca Budiu, [로그인 장벽은 사용자의 흐름을 막는다](https://www.nngroup.com/articles/login-walls/), Nielsen Norman Group, 2014년
- Lee Munroe, [Login과 Sign in 비교](https://www.leemunroe.com/login-vs-signin/), 2010년
- W3C, [ARIA Landmark로 페이지 영역 식별하기](https://www.w3.org/TR/WCAG20-TECHS/ARIA11.html)
- Susan M. Weinschenk, Ph.D., 100 Things Every Designer Needs to Know about People, New Riders, 2011년

<a id="feedback"></a>

## 의견 보내기

[GitHub](https://github.com/carbon-design-system/carbon/issues/new/choose)에 의견이나 질문, 그 밖의 제안을 남겨 이 패턴의 개선에 참여할 수 있다.
