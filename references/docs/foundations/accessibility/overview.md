# Accessibility — 접근성 / 개요 (overview)

- 원문: [accessibility / overview](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/overview)
- 원문 보관: [2026-10-24 HTML 원본](../../upstream/foundations/accessibility/overview.html). 응답을 수정하지 않고 저장했다. 번역에서 빠진 공개 절도 이 원문에서 확인한다.
- 원문 갱신일: 2026-09-25
- 번역 기준일: 2026-10-22
- 작성 방식: [번역 범위](../README.md)에서 제외한 절·예제 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지와 영상은 원문 공개 주소로 연결한다.

IBM Carbon은 접근성 권장 사항을 따라 포용적이고 접근 가능한 웹·소프트웨어 경험을 만들도록 돕는다.

<a id="carbon-and-accessibility"></a>

## Carbon과 접근성

접근성을 고려한 디자인은 장애가 있는 사용자뿐 아니라 모든 사용자에게 더 나은 경험을 제공한다.

접근 가능한 제품은 다음 조건을 충족해야 한다.

- 모든 사용자에게 같은 수준의 경험을 제공한다.
- 사용자와 상황에 맞게 조정된다.

Carbon 컴포넌트는 WCAG AA, Section 508, 유럽 표준을 기반으로 한 [IBM 접근성 점검표](https://www.ibm.com/able/requirements/requirements/)를 따른다. Carbon 팀은 화면 읽기 프로그램이나 다른 보조 기술을 사용하는 사람을 포함하여 모든 사용자가 인식하고, 조작하고, 이해할 수 있는 패턴을 작성하기 위해 노력한다.

각 요소와 컴포넌트의 접근성을 확보하는 것은 접근 가능한 제품을 만드는 과정의 일부다. 이 지침을 사용하여 누구나 사용할 수 있는 제품을 설계하고 구현한다.

<a id="blind-users"></a>

### 전맹 사용자

<a id="how-they-experience-an-interface"></a>

#### 인터페이스를 경험하는 방식

- 화면 읽기 프로그램으로 인터페이스를 사용할 수 있다.
- 점자 출력에 의존할 수 있다.
- 입력에 포인터나 마우스를 사용할 수 있다고 가정해서는 안 된다.

<a id="what-designers-should-think-about"></a>

#### 디자이너가 고려할 점

- 시각 정보가 텍스트로 효과적으로 전달되는가? 메타데이터만으로도 이미지를 이해할 수 있는가?
- 가능하면 모든 디자인을 화면 읽기 프로그램으로 검사한다.

<a id="how-this-applies-to-everyone"></a>

#### 모든 사용자에게 적용되는 이유

- AI 비서 같은 기기를 통해 소리만 사용하는 인터페이스가 널리 쓰이면서, 사용자는 경험이 소리로 표현되는 방식에 점점 더 많은 것을 기대한다.

<a id="low-vision-users"></a>

### 저시력 사용자

저시력에는 한쪽 눈 또는 양쪽 눈의 부분적인 시력 저하가 포함되며, 경증부터 중증까지 범위가 넓다. 전 세계 인구의 약 4%에 영향을 준다.

<a id="how-they-experience-an-interface-2"></a>

#### 인터페이스를 경험하는 방식

- 화면 읽기 프로그램, 화면 확대 도구, 고대비 모드, 단색 화면을 사용할 수 있다.
- 브라우저 글자 크기를 더 크게 설정했을 수 있다.
- 보조 기술을 전혀 사용하지 않을 수도 있다.

<a id="what-designers-should-think-about-2"></a>

#### 디자이너가 고려할 점

- 콘텐츠의 가독성과 시각적 명확성을 최대한 높인다.
- 페이지를 확대할 때 정보 사이의 상대적 거리가 어떻게 달라지는지 고려한다.
- [키보드 지침](https://www.nngroup.com/articles/keyboard-accessibility/)을 따르고 화면 읽기 프로그램으로 검사하여 페이지가 논리적인 순서로 읽히게 한다.

<a id="how-this-applies-to-everyone-2"></a>

#### 모든 사용자에게 적용되는 이유

- 장애가 없는 사용자도 조명 조건이 좋지 않은 곳에서 화면을 봐야 할 때가 있다. 예를 들어 밝은 날 야외에서는 화면을 보기 어렵다. 대비를 높이면 모든 사용자가 화면을 더 쉽게 사용할 수 있다.
- 시력은 보통 40세 전후부터 점차 저하된다. 적절한 대비는 이처럼 많은 사용자가 인터페이스를 사용하는 데 도움이 된다.

<a id="color-blind-users"></a>

### 색각 이상 사용자

색각 이상은 전체 남성의 8%, 여성의 0.4%에 영향을 준다.

<a id="how-they-experience-an-interface-3"></a>

#### 인터페이스를 경험하는 방식

- 인터페이스의 일부 색상을 구별하지 못할 수 있다.
- 인터페이스를 사용할 때 색상 이외의 정보에 의존한다.

<a id="what-designers-should-think-about-3"></a>

#### 디자이너가 고려할 점

- Carbon의 색상 테마는 [WCAG 2.1 AA 대비 지침](https://www.w3.org/WAI/cognitive/)을 충족하는 것을 목표로 한다. 팔레트를 올바르게 사용하면 대비 문제를 피할 수 있다. Figma에서는 [Stark](https://www.figma.com/community/plugin/732603254453395948/Stark) 플러그인을 권장한다.

<a id="low-vision"></a>

### 저시력

저시력에는 한쪽 눈 또는 양쪽 눈의 부분적인 시력 저하가 포함되며, 경증부터 중증까지 범위가 넓다. 전 세계 인구의 약 4%에 영향을 준다.

| 유형             | 시각적 어려움                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------ |
| _낮은 시력_      | “흐릿한 시야”라고도 한다. 글자가 선명하지 않아 읽기 어려울 수 있다.                                    |
| _낮은 대비 감도_ | 세부 사항을 파악하고 한 대상을 다른 대상과 구별하는 능력이 저하된다.                                   |
| _제한된 시야_    | 시야가 부분적으로 가려진다. 중심 시야의 문제나 시야 일부가 군데군데 보이지 않는 상태를 포함할 수 있다. |
| _망막색소변성증_ | “터널 시야”라고도 한다. 사용자는 중심에 있는 요소만 볼 수 있다.                                        |

<a id="low-vision-disabilities"></a>

#### 저시력의 유형

![Google 웹사이트에 흐릿한 시야와 터널 시야를 적용한 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/color-accessibility-2.png)

<a id="designing-for-low-vision"></a>

#### 저시력을 고려한 설계

저시력 사용자가 화면 읽기 프로그램으로 웹사이트나 경험을 살펴볼 수 있으므로, [키보드 지침](keyboard.md)을 따라 페이지가 논리적인 순서로 읽히게 한다.

<a id="deaf-and-hard-of-hearing-users"></a>

### 청각장애·난청 사용자

<a id="how-they-experience-an-interface-4"></a>

#### 인터페이스를 경험하는 방식

- 자막과 소리를 대신하는 다른 표현에 의존할 수 있다.

<a id="what-designers-should-think-about-4"></a>

#### 디자이너가 고려할 점

- 소리만으로 전달하는 정보를 다른 방식으로도 전달할 방법을 찾는다.
- 의미 있는 소리가 포함된 모든 영상과 애니메이션에 대본과 자막을 제공한다.

<a id="how-this-applies-to-everyone-3"></a>

#### 모든 사용자에게 적용되는 이유

- 자막은 모든 사용자에게 도움이 된다. 주변이 시끄러운 곳에서 기기를 사용하는 상황이나, 반대로 조용해서 소리를 켜기 어려운 곳에서 사용하는 상황을 생각해 본다.

<a id="physical-disabilities"></a>

### 신체 장애

<a id="how-users-with-physical-disabilities-experience-an-interface"></a>

#### 신체 장애가 있는 사용자가 인터페이스를 경험하는 방식

- 키보드, 트랙볼, 음성 인식, 다른 보조 기술을 사용하여 인터페이스를 조작할 수 있다.
- 키보드, 마우스 또는 다른 포인터를 사용하지 못할 수 있다.

<a id="what-designers-should-think-about-5"></a>

#### 디자이너가 고려할 점

- 키보드 조작을 고려하여 설계한다.
- [키보드](https://help.gnome.org/users/gnome-help/stable/keyboard-nav.html.en) 탐색 방법을 익히고, 일정 시간 동안 키보드만 사용하여 웹과 이메일 같은 디지털 제품을 탐색해 본다.

<a id="how-this-applies-to-everyone-4"></a>

#### 모든 사용자에게 적용되는 이유

- 많은 사용자가 효율을 높이기 위해 마우스 없이 키보드로 인터페이스를 탐색하기를 선호한다. 적절한 키보드 탐색은 모든 사용자의 생산성을 높일 수 있다.

<a id="users-with-cognitive-disabilities"></a>

### 인지 장애가 있는 사용자

기능적 인지 장애로 인해 다음 활동에 어려움을 겪을 수 있다.

- 기억
- 문제 해결
- 주의 집중
- 읽기, 언어와 말의 이해
- 수학
- 시각 정보의 이해

<a id="how-they-experience-an-interface-5"></a>

#### 인터페이스를 경험하는 방식

- 작업 기억이 제한되어 작업을 마칠 때까지 정보가 계속 보이는 상태를 필요로 할 수 있다.
- 뇌전증 때문에 깜박이는 콘텐츠에 노출되면 발작을 경험할 수 있다.

<a id="what-designers-should-think-about-6"></a>

#### 디자이너가 고려할 점

- 디자이너는 복잡한 언어, 자동 재생 애니메이션과 영상, 깜박이는 애니메이션을 피해야 한다. 사용자가 작업 중 과도한 부담을 느끼지 않도록 인지적 워크스루 같은 사용성 평가 원칙을 통해 디자인을 점검해야 한다.
- 가능한 한 순서가 명확한 방식으로 설계하고, 인지 부담과 기억에 관한 디자인 평가 원칙에 집중한다.

<a id="how-this-applies-to-everyone-5"></a>

#### 모든 사용자에게 적용되는 이유

- 인지 장애를 고려한 권장 사항은 모든 사용자에게 도움이 된다. 복잡한 환경에서는 인지 부담이 커진다. 나이가 들면서 인지 능력이 저하될 수도 있다. 사용자의 인지 부담을 낮추면 능력과 관계없이 실수가 줄고 작업 효과가 높아진다.

<a id="global-accessibility-standards"></a>

## 국제 접근성 표준

- [월드 와이드 웹 컨소시엄](https://www.w3.org/WAI/), 즉 W3C의 웹 접근성 이니셔티브(WAI)는 웹 접근성을 개선하기 위한 자료를 제공한다.
- 웹 접근성 이니셔티브(WAI)의 참여자들은 국제 접근성 표준인 [웹 콘텐츠 접근성 지침](https://www.w3.org/TR/WCAG21/), 즉 WCAG를 만들고 유지한다.

<a id="tools"></a>

## 도구

### [IBM Equal Access 도구 모음](https://www.ibm.com/able/toolkit)

### [High Contrast Chrome 플러그인](https://chrome.google.com/webstore/detail/high-contrast/djcfdncoelnlbldjfhinnjlhdjlikmph/related?hl=en)

### [Stark Figma 플러그인](https://www.figma.com/community/plugin/732603254453395948/Stark)

### [색상 대비 검사 도구](https://marijohannessen.github.io/color-contrast-checker/)

<a id="resources"></a>

## 참고 자료

### [IBM 접근성 요구사항](https://www.ibm.com/able/requirements/requirements/)
