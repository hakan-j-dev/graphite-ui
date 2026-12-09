# Link — 링크 / 사용 지침 (guidelines)

- 원문: [link / guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/link/guidelines)
- 원문 갱신일: 2026-09-28
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

링크는 탐색 요소로 쓴다. 사용자를 다른 사이트, 자원, 같은 페이지의 다른 구역 같은 다른 위치로 이동시킨다.

<a id="overview"></a>

## 개요

링크는 탐색 요소로 쓰며 단독으로 쓰거나 글 안에 쓸 수 있다. 링크는 가벼운 탐색 방법이지만, 다른 대화형 요소처럼 너무 많으면 페이지가 어수선해지고 사용자가 다음 단계를 알아보기 어렵다. 특히 인라인 링크가 그렇다. 인라인 링크는 아껴 쓴다.

<a id="when-to-use"></a>

### 사용할 때

사용자가 다음을 하게 할 때 링크를 쓴다.

- 애플리케이션 안의 다른 페이지로 이동
- 완전히 다른 사이트로 이동
- 같은 페이지의 요소로 바로 이동
- 이메일이나 전화번호로 연결

<a id="when-not-to-use"></a>

### 사용하지 않을 때

데이터를 바꾸거나 표시 방식을 조작하거나, 상태를 바꾸거나, 행동을 실행하는 데 링크를 쓰지 않는다. 대신 [버튼](../button/guidelines.md)으로 사용자를 특정 행동으로 안내한다.

이미지를 링크로 쓰지 않는다. 대신 이미지와 링크 같은 추가 정보를 담을 수 있는 [타일](../tile/guidelines.md)을 쓴다.

<a id="variants"></a>

### 변형

| 변형                     | 사용법                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------- |
| [단독](#standalone-link) | 단독으로 쓰거나 콘텐츠 바로 뒤에 쓰며 밑줄을 쓰지 않는다. 아이콘과 짝지을 수 있다. |
| [인라인](#inline-link)   | 문장이나 문단 안에 쓰며 밑줄 스타일이 있다. 아이콘과 짝짓지 않는다.                |

<a id="formatting"></a>

## 형식

<a id="anatomy"></a>

### 구조

![링크 구조](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-usage-anatomy-1.png)

1. **링크 글:** 무엇으로 연결되는지 전달한다.
2. **아이콘(선택):** 참조하는 목적지나 콘텐츠 유형을 나타낸다.

<a id="sizing"></a>

### 크기 지정

링크 컴포넌트의 크기 변형은 세 가지다. small, medium, large이다. 인라인 링크 크기는 함께 있는 글의 글자 크기와 같아야 한다. 단독 링크 크기는 페이지의 기본 본문 크기와 같아야 한다.

| 크기   | 높이(px / rem) |
| ------ | -------------- |
| Small  | 16 / 1         |
| Medium | 18 / 1.125     |
| Large  | 22 / 1.375     |

![크기는 단독 링크와 인라인 링크 모두에 적용된다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-style-size.png)

_크기는 단독 링크와 인라인 링크 모두에 적용된다_

<a id="placement"></a>

### 배치

인라인 링크는 보통 문장이나 문단 안에 있고, 단독 링크는 다른 글과 떨어져 혼자 있을 수 있다. 메시지를 단순하게 하도록 한 문장 안의 인라인 링크 수를 줄이는 것을 고려한다.

![알림 안의 인라인 링크 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-usage-placement-3.png)

_알림 안의 인라인 링크 예시_

![카드 안의 단독 링크 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-usage-placement-4.png)

_카드 안의 단독 링크 예시_

<a id="content"></a>

## 콘텐츠

<a id="link-text"></a>

### 링크 글

- 구별되고 의미 있는 링크 글을 쓴다.
- 링크가 목적지에서 사용자가 볼 콘텐츠를 정확하게 반영하는지 확인한다.
- 디자인에서 "read more" 같은 일반적인 링크 이름을 쓰면 고유하게 만드는 것을 고려한다. 자세한 내용은 [접근성](accessibility.md) 탭을 참고한다.
- 같은 페이지에서 서로 다른 목적지에 같은 링크 글을 쓰지 않고, 링크마다 고유한 글을 써서 구분한다.
- 링크는 이해하기 쉬워야 하지만 지나치게 길면 안 된다. 특히 줄바꿈될 때 그렇다.

<a id="icon-indicator"></a>

### 아이콘 표시

링크 목적지를 전달하는 알맞은 아이콘을 쓴다. 외부 링크에는 흔히 "launch" 아이콘을, 내부 링크에는 "arrow right" 아이콘을 쓴다. 어떤 아이콘을 쓰든 새 페이지로 이동하거나 새 페이지를 여는 데 같은 아이콘을 일관되게 쓴다.

<a id="further-guidance"></a>

### 추가 지침

추가 콘텐츠 지침은 Carbon의 [콘텐츠 지침](../../foundations/content/README.md)을 참고한다.

<a id="universal-behaviors"></a>

## 공통 동작

<a id="states"></a>

### 상태

링크에는 여섯 가지 주 상태가 있다. 활성(방문 안 함), 마우스 올림, 포커스, 누름, 방문함, 비활성이다. 상태는 [스타일 탭](specifications.md)에서 자세히 알아본다.

| 상태             | 사용할 때                                                                                      |
| ---------------- | ---------------------------------------------------------------------------------------------- |
| 활성(방문 안 함) | 링크의 기본 상태다. 사용자가 아직 링크를 클릭하지 않았을 때다.                                 |
| 마우스 올림      | 사용자가 링크 위에 커서를 올렸을 때                                                            |
| 포커스           | 사용자가 링크로 탭 이동하거나 클릭하면 포커스를 받아, 사용자가 컴포넌트로 이동했음을 나타낸다. |
| 누름             | 사용자가 링크를 클릭하는 중일 때                                                               |
| 방문함           | 사용자가 방문하지 않은 링크를 이전에 클릭했을 때. 색상 토큰이 `$link-visited`로 바뀐다.        |
| 비활성           | 사용자가 링크와 상호작용할 수 없을 때. 링크가 일시적으로 비활성이거나 사용할 수 없을 수 있다.  |

<a id="interactions"></a>

### 상호작용

<a id="mouse"></a>

#### 마우스

사용자는 링크 글이나 연결된 아이콘 어디를 클릭해도 링크를 열 수 있다.

<a id="keyboard"></a>

#### 키보드

링크에 포커스가 있을 때 `Enter`를 누르면 링크를 열 수 있다. 추가 키보드 상호작용은 [접근성 탭](accessibility.md)을 참고한다.

<a id="responsive-behavior"></a>

### 반응형 동작

링크를 클릭하거나 실행하면 다음을 할 수 있다.

- 읽기 전용 정보가 있는 모달을 연다
- 사용자를 새 페이지로 이동시키며, URL이 바뀌고 브라우저가 새로 고쳐진다
- 같은 페이지의 다른 구역으로 바로 이동한다
- 이미지, 영상, HTML 문서 같은 웹 자원을 연다

<a id="clickable-areas"></a>

### 클릭 영역

단독 링크와 인라인 링크 모두 글 너비 전체를 클릭할 수 있다. 아이콘이 있는 단독 링크는 아이콘까지 포함하도록 클릭 영역이 넓어진다.

![클릭 영역을 표시한 단독 링크와 인라인 링크](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-usage-clickable-1.png)

_클릭 영역을 표시한 단독 링크와 인라인 링크_

<a id="standalone-link"></a>

## 단독 링크

단독 링크는 콘텐츠 바로 뒤에 단독으로 쓴다. 문장이나 문단 안에 쓰지 않는다. 단독 링크는 Carbon의 기본 링크 스타일이며 마우스 올림, 포커스, 누름 상태에서만 밑줄이 있다.

단독 링크 컴포넌트는 아이콘과 짝지을 수 있다. 아이콘은 항상 링크 글과 같은 색이어야 한다. 같은 맥락이나 페이지에 Ghost 버튼이나 인라인 링크가 함께 나타나면 필요할 때 알맞은 아이콘으로 구분한다.

![맥락 속 단독 링크 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-usage-standalone-1.png)

_맥락 속 단독 링크 예시_

<a id="inline-link"></a>

## 인라인 링크

인라인 링크는 글의 문장이나 문단 안에 쓴다. 인라인 링크는 단독 링크와 똑같이 동작하지만 밑줄 스타일이 있다. 밑줄은 옆의 글과 구분하고 사용자가 상호작용할 수 있음을 분명히 한다.

인라인 링크는 단독으로 쓰지 않으며 아이콘과 짝짓지 않는다.

![이메일 인라인 링크 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/03_link_inline_608-1.png)

_본문 안의 인라인 링크 예시_

<a id="modifiers"></a>

## 수정 옵션

<a id="visited-style"></a>

### 방문함 스타일

기본적으로 링크 컴포넌트는 방문함 스타일을 쓰지 않는다. 방문한 링크는 사용자가 이미 그 링크를 열었음을 나타내므로 작업을 마치는 동안 도움이 되는 표시가 될 수 있다. 방문함 스타일은 아껴 쓴다. 사용자가 제품을 탐색할 때 페이지를 어수선하게 하고 시각적 소음을 더하는 경우가 많기 때문이다. 사용자가 링크를 이미 클릭했음을 보여 주는 것이 중요할 때 쓸 수 있다.

![방문하지 않은 링크와 방문한 링크 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-usage-modifiers-1.png)

_방문하지 않은 링크와 방문한 링크 예시_

<a id="links-that-trigger-actions"></a>

### 행동을 실행하는 링크

어떤 링크는 탐색에 더해 작업을 마치도록 돕는 행동을 실행한다. 이런 링크도 탐색 목적이 있어야 한다. 흔한 예는 이메일 주소 링크이며, 주소가 미리 채워진 이메일 프로그램을 연다. 탐색 요소가 없는 행동을 링크로 실행하지 않는다. 그러면 사용자가 어떤 행동이 실행되고 어디로 이동하는지 헷갈릴 수 있다.

![이메일 인라인 링크 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link_usage_modifiers-1.png)

_이메일 인라인 링크 예시_

![권장: 행동이 사용자를 자원으로 이동시키면 링크를 쓴다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link_usage_modifiers-do.png)

권장: 권장: 행동이 사용자를 자원으로 이동시키면 링크를 쓴다

![비권장: 행동이 탐색 목적이면 버튼을 쓰지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link_usage_modifiers-dont.png)

비권장: 비권장: 행동이 탐색 목적이면 버튼을 쓰지 않는다

<a id="link-grouping"></a>

### 링크 묶기

> **코드 미제공** 다음 사양은 링크 컴포넌트에 구현되어 있지 않지만, 디자인에서 묶인 링크 사이의 알맞은 거리로 권장한다. 자세한 내용은 [사양](specifications.md) 탭을 참고한다.

링크는 가로나 세로로 묶을 수 있다. 한 가지 방식은 아이콘이 있는 링크를 가로 한 줄로 보여 주며 보통 페이지 본문에서 쓴다. 세로 링크는 보통 주 페이지 콘텐츠 옆의 자료 링크나 타일 안의 추가 링크에 쓴다.

![링크의 가로·세로 묶기 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/link-usage-grouping.png)

_링크의 가로·세로 묶기 예시_

<a id="related"></a>

## 관련 컴포넌트

<a id="button"></a>

### 버튼

버튼은 행동을 시작할 때 쓴다. 버튼 라벨은 사용자가 상호작용하면 어떤 행동이 일어나는지 나타낸다. 자세한 안내는 Carbon의 [버튼](../button/guidelines.md)을 참고한다.

<a id="tile"></a>

### 타일

타일은 정보, 시작하기, 방법 안내, 다음 단계 등 다양한 콘텐츠를 보여 주는 매우 유연한 컴포넌트다. 자세한 안내는 Carbon의 [타일](../tile/guidelines.md)을 참고한다.

<a id="reference"></a>

## 참고 자료

- Jakob Nielsen, [Guidelines for Visualizing Links](https://www.nngroup.com/articles/guidelines-for-visualizing-links/) (Nielsen Norman Group, 2004)
