# Status indicators — 상태 표시기

- 원문: [Status indicators](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators)
- 원문 갱신일: 2026-08-12
- 번역 기준일: 2026-10-22
- 작성 방식: 본문·하위 제목·목록·표·이미지·캡션의 순서와 내용을 보존한 한국어 전체 번역이다. 코드·클래스명·토큰명은 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 주소로 연결한다.

상태 표시기는 서로 다른 모양과 색상으로 심각도 정보를 전달한다. 사용자가 상태를 빠르게 파악하고 적절히 대응하도록 돕는다.

<a id="overview"></a>

## 개요

표시기는 사용자가 페이지의 중요한 변화나 문제를 알아차리도록 돕는다. 알림, 우선순위가 있는 작업, 상태, 업데이트를 나타내는 데 자주 사용한다. 특정 요소에 주의를 끌어 사용자가 집중할 대상을 안내한다.

이 패턴에서는 다음 내용을 살펴본다.

- 맥락에 가장 적합한 상태 표시기 선택
- 상태 표시기의 여러 변형
- 표시기를 구성하는 요소와 각 요소가 정보를 전달하는 방식

![상태 표시기의 개요 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-overview.png)

<a id="variants"></a>

### 변형

| 변형                                                                | 용도                                                                                                                                        | 사용 사례                                                                               |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| [아이콘 표시기](status-indicators.md#icon-indicator)                | 레이아웃에 공간이 충분하고 콘텐츠에 최대한 주의를 기울여야 할 때 사용한다. 아이콘, 모양, 의미 있는 색상, 설명하는 인라인 레이블이 필요하다. | 알림, 진행 표시기, 데이터 테이블, 작업 목록, 대시보드 위젯에 가장 자주 사용한다.        |
| [모양 표시기](status-indicators.md#shape-indicator)                 | 작은 공간이나 사용자가 많은 데이터를 훑어봐야 할 때 유용하다.                                                                               | 목록, 대시보드, 데이터 테이블, 데이터 시각화, 네트워크 다이어그램에 가장 자주 사용한다. |
| [배지 표시기(숫자 있음)](status-indicators.md#badge-with-number)    | 새 항목이나 업데이트된 항목의 수를 알 수 있고, 사용자가 업데이트 수를 아는 것이 중요할 때 유용하다.                                         | 헤더의 알림 패널에서 아바타 또는 아이콘과 함께 가장 자주 사용한다.                      |
| [배지 표시기(숫자 없음)](status-indicators.md#badge-without-number) | 새 항목이나 업데이트된 항목이 있지만 알림 수를 모르거나 그 수가 사용자에게 중요하지 않을 때 유용하다. 점 배지는 더 작고 눈에 덜 띈다.       | 헤더의 알림 패널과 도구 모음의 아이콘 버튼에 가장 자주 사용한다.                        |
| [변화량 표시기](status-indicators.md#differential-indicator)        | 사용자가 많은 통계 목록에서 차이를 살펴보고, 글자 이외의 표현은 지나치게 눈에 띄는 경우에 유용하다.                                         | 변화량을 강조하는 금융 대시보드나 그 밖의 데이터 시각화에 가장 자주 사용한다.           |

<a id="icon-indicators-versus-shape-indicators"></a>

#### 아이콘 표시기와 모양 표시기

상태 표시기와 모양 표시기는 제품 안에서 피드백과 안내를 제공하는 핵심 역할을 한다. 다만 사용하는 상황이 다르고, 제품의 요구에 따라 서로 다른 목적을 가진다.

아이콘 표시기는 시스템의 정상 작동 여부를 나타낸다. 예를 들어 폼을 제출한 뒤 작업이 완료되거나 실패하면, 모든 것이 원활한지 또는 문제가 생겼는지 사용자에게 알린다. 시스템 전반의 알림으로 제품 전체 상태에 대한 피드백을 제공한다.

모양 표시기는 보조 표시기 집합으로서 제품에 따라 다르게 정의할 수 있다. 예를 들어 우선순위가 높은 작업을 빨간 삼각형으로 나타내어 작업의 우선순위를 정하도록 돕거나, 활성화 또는 비활성화처럼 컴포넌트 수명 주기의 현재 단계를 나타낸다. 언제나 긴급성을 의미하는 것은 아니다.

<a id="anatomy"></a>

### 구성 요소

![다섯 가지 상태 표시기 유형의 구성 요소 이미지](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-anatomy.png)

#### 1. 아이콘 표시기

A. 텍스트 레이블<br />
B. 아이콘(모양, 색상, 기호)

#### 3. 배지 표시기

A. 숫자가 있거나 없는 모양(색상)<br />
B. 아이콘(윤곽선)

#### 2. 모양 표시기

A. 텍스트 레이블<br />
B. 아이콘(모양과 색상)

#### 4. 변화량 표시기

A. 텍스트 레이블<br />
B. 기호(색상은 선택 사항)\*

_\*변화량 표시기는 양수 또는 음수를 나타내기 위해 “+”나 “-” 기호, 캐럿 또는 화살표 아이콘을 반드시 포함해야 한다._

<a id="designing-with-status-indicators"></a>

## 상태 표시기를 사용한 디자인

<a id="choosing-for-context"></a>

### 맥락에 맞는 선택

맥락에 맞는 표시기를 선택해야 사용자가 정보를 빠르게 이해하고 적절하게 대응할 수 있다.

<a id="consolidated-statuses"></a>

#### 통합 상태

여러 상태를 하나로 합칠 때는 가장 높은 주의 수준의 색상으로 그룹을 나타낸다. 예를 들어 하위 컴포넌트의 상태가 초록, 노랑, 빨강이면 통합 표시기는 빨강이어야 한다.

<a id="cognitive-load"></a>

#### 인지 부담

사용자의 행동이 필요하지 않거나 상태 정보가 강조할 만큼 중요하지 않다면 상태 표시기를 사용하지 않는다. 대신 일반 텍스트를 사용하여 불필요한 표시기로 인터페이스가 복잡해지는 것을 막는다. 엄격한 개수 제한은 없지만, 표시기가 다섯 개나 여섯 개를 넘으면 사용자가 부담을 느끼고 집중하기 어려울 수 있다.

<a id="standardization"></a>

### 표준화

제품 사이의 일관성을 유지하려면 모든 상태 아이콘을 승인받고 [아이콘 라이브러리](https://www.carbondesignsystem.com/building-blocks/foundations/icons/library)에 게시해야 한다. 이 지침에는 가장 일반적인 상태 표시기만 포함한다. 이를 통해 일관된 사용자 경험을 유지하고 디자인 시스템에 불필요한 변형이 생기는 것을 막는다.

제품에 필요한 아이콘이 현재 이 패턴에 없다면 [GitHub 이슈를 생성](https://github.com/carbon-design-system/carbon/issues/new?template=FEATURE_REQUEST_OR_ENHANCEMENT.yaml)하여 Carbon 팀에 추가를 제안한다.

<a id="severity-levels"></a>

### 심각도 수준

쉽게 사용할 수 있도록 상태 표시기를 높은 주의, 중간 주의, 낮은 주의 같은 심각도 수준으로 나눌 수 있다. 제품 팀은 각 수준이 사용자의 대응에 미칠 영향을 고려하여, 구체적인 요구와 사용 사례에 맞게 수준을 정의해야 한다. 예를 들어 높은 심각도는 즉시 행동을 요구할 수 있고, 낮은 수준은 더 소극적인 대응을 허용할 수 있다.

<a id="high-attention"></a>

#### 높은 주의

시스템의 이상, 오작동 또는 잠재적으로 파괴적인 작업 때문에 사용자가 즉시 행동해야 할 때 사용한다. 예는 경고, 예외, 확인, 오류다.

<a id="medium-attention"></a>

#### 중간 주의

사용자가 즉시 행동할 필요가 없거나 사용자의 행동에 피드백을 제공할 때 사용한다. 예는 수신·처리 확인과 진행 표시기다.

<a id="low-attention"></a>

#### 낮은 주의

확인할 항목이 준비되었을 때, 시스템 피드백을 제공할 때, 또는 마지막 상호작용 이후 변화가 있었음을 나타낼 때 사용한다.

<a id="visual-guidance"></a>

### 시각 지침

표시기는 아이콘에만 한정되지 않으며, 메시지를 전달하기 위해 여러 형태를 취할 수 있다. Carbon 상태 표시기는 네 가지 기본 요소로 구성한다. 이 패턴에서는 애니메이션과 소리는 다루지 않는다. 원문은 WCAG 준수를 위해 이 요소 중 적어도 세 가지가 있어야 한다고 안내한다. 구체적인 상태 유형을 살펴보기 전에 각 요소를 자세히 살펴본다.

- 기호
- 모양
- 색상
- 글자

<a id="status-symbols"></a>

#### 상태 기호

아이콘은 개념, 물체, 행동을 나타내는 시각적 기호다. 메시지를 빠르게 전달하고 상호작용을 유도하며 중요한 정보를 강조한다. 예를 들어 느낌표는 경고, 체크 표시는 성공, 물음표는 도움말을 나타낸다.

IBM 제품 전반의 아이콘을 일관되게 유지하기 위해 아이콘 라이브러리에는 가장 널리 인식되는 기호만 포함한다. 일부 제품에는 특정한 수정이나 더 넓은 집합이 필요할 수 있다.

![일반적인 상태 아이콘의 예.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status_indicator_1.png)

가장 일반적인 상태 기호 중 일부의 예

<a id="status-shapes"></a>

#### 상태 모양

여기서 모양은 정사각형, 원, 직사각형 같은 기하 도형을 뜻한다. 작은 크기에서도 바로 알아볼 수 있기 때문이다. 이러한 모양에는 강한 시각적 연상이 있어 사용자가 제품의 흐름을 잘 따라가도록 도울 수 있다. 예를 들어 직선과 90도 각도로 이루어진 모양은 그리드처럼 구조와 질서를 전달하는 경우가 많다. 곡선이 있는 모양은 더 친근하며 연속성과 연결을 상징한다.

모양에는 문화적 연상이 따를 수도 있다. 원문은 교통과 길 안내에서 육각형은 정지, 뒤집힌 삼각형은 양보를 뜻한다고 예를 든다. 모양을 잘못 사용하면 학습한 인식 패턴을 깨고 사용자를 혼란스럽게 하여 전체 경험을 해칠 수 있다.

![원, 정사각형, 마름모, 삼각형, 육각형](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status_indicator_2.png)

가장 일반적인 상태 모양의 예

<a id="status-color-palette"></a>

#### 상태 색상 팔레트

상태 팔레트는 상태를 나타내는 데 사용할 수 있는 모든 색상을 포함한다. 일반적으로 빨강은 위험 또는 오류, 주황은 심각한 경고, 노랑은 일반 경고, 초록은 정상 또는 성공을 나타낸다. 파랑은 보통 추가 정보와 작업 흐름의 진행에 관한 수동적 알림을 나타낸다. 상태 색상 팔레트에는 시스템을 더 세밀하게 표현하도록 회색과 보라색도 포함한다. 회색은 초안이나 아직 시작하지 않은 작업을 나타내고, 보라색은 예외값 또는 정의하지 않은 상태를 나타낸다.

**라이트**

| 번호 | 색상              | HEX    |
| ---- | ----------------- | ------ |
| 01.  | Red 60            | da1e28 |
| 02.  | Green 50          | 24A148 |
| 03.  | Orange 40         | ff832b |
| 04.  | Orange 60(윤곽선) | ba4e00 |
| 05.  | Yellow 30         | f1c21b |
| 06.  | Yellow 60(윤곽선) | 8e6a00 |
| 07.  | Blue 70           | 0043ce |
| 08.  | Purple 60         | 8a3ffc |
| 09.  | Gray 60           | 6f6f6f |

**다크**

| 번호 | 색상      | HEX    |
| ---- | --------- | ------ |
| 01.  | Red 50    | fa4d56 |
| 02.  | Green 40  | 42be65 |
| 03.  | Orange 40 | ff832b |
| 04.  | Blue 50   | 4589ff |
| 05.  | Yellow 30 | f1c21b |
| 06.  | Purple 50 | a56eff |
| 07.  | Gray 50   | 8d8d8d |

<a id="extended-status-palettes"></a>

#### 확장 상태 팔레트

이 팔레트는 노랑과 주황을 사용할 때 접근성을 위한 대비를 추가로 확보하는 용도로만 사용한다. IBM 브랜드 팔레트에 속하지 않는다. 데이터 시각화와 일부 상태 표시기에서 매우 제한적으로 사용하도록 마련했다. 다른 맥락이나 레이아웃에서는 이 팔레트를 사용하지 않는다.

| 색상       | HEX    |
| ---------- | ------ |
| Yellow 10  | fcf4d6 |
| Yellow 20  | fddc69 |
| Yellow 30  | f1c21b |
| Yellow 40  | d2a106 |
| Yellow 50  | b28600 |
| Yellow 60  | 8e6a00 |
| Yellow 70  | 684e00 |
| Yellow 80  | 483700 |
| Yellow 90  | 302400 |
| Yellow 100 | 1c1500 |
| Orange 10  | fff2e8 |
| Orange 20  | ffd9be |
| Orange 30  | ffb784 |
| Orange 40  | ff832b |
| Orange 50  | eb6200 |
| Orange 60  | ba4e00 |
| Orange 70  | 8a3800 |
| Orange 80  | 5e2900 |
| Orange 90  | 3e1a00 |
| Orange 100 | 231000 |

<a id="status-type"></a>

#### 상태 글자

상태 표시기는 제품에서 가장 잘 작동하는 특정 글자 크기와 짝지어져 있다. 모양 표시기는 더 큰 글자와 함께 사용할 수도 있다. 다만 공간이 작거나 아이콘 표시기 집합 옆에서 보조 표시기 집합으로 사용한다면 14pt 또는 12pt를 권장한다.

| 변형          | 아이콘 크기 | 글자 크기 |
| ------------- | ----------- | --------- |
| 아이콘 표시기 | 20px        | 16pt      |
|               | 16px        | 14pt      |
| 모양 표시기   | 16px        | 14pt      |
|               | 16px        | 12pt      |

<a id="icon-indicator"></a>

## 아이콘 표시기

아이콘 표시기는 아이콘, 모양, 의미 있는 색상, 설명하는 레이블로 구성한다. 정보를 전달하는 데 매우 효과적이며, 특히 콘텐츠가 많은 레이아웃에서 훑어보기 쉽게 한다. 일반적인 용도는 알림, 진행 표시기, 데이터 테이블, 작업 목록, 대시보드 위젯이다.

![Carbon 알림 컴포넌트](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-icon-indicator.png)

알림은 이 유형의 상태 표시기를 가장 널리 사용하는 예다.

<a id="icon-indicator-statuses"></a>

### 아이콘 표시기의 상태

제안하는 아이콘 표시기 상태 이름은 여러 제품의 일반적인 사용 사례를 바탕으로 한다. 시스템의 요구에 맞게 상태 알림을 정의하도록 돕기 위한 것이다. 제품의 최종 상태 이름을 지정하려는 것은 아니다.

<a id="labeling-and-type-pairing"></a>

#### 레이블과 글자 크기 조합

아이콘 표시기는 “맥락형” 상태 표시기라고도 부른다. 특정 UI 요소 또는 콘텐츠와 연결되므로 의미가 명확하도록 해당 요소 가까이에 배치해야 한다. 레이블이 설명적이지 않거나 숫자만 함께 표시한다면, 제목이나 추가 콘텐츠로 상태의 의도를 분명히 하는 것을 권장한다.

[알림](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines) 안의 상태 표시기는 알림 컴포넌트에 통합되어 있으므로 간격이 다르며, 인라인 간격 규칙을 따르지 않는다.

![아이콘 표시기는 두 가지 크기로 제공한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-icon-sizes.png)

아이콘 표시기는 두 가지 크기로 제공하며, 각 크기에 권장 글자 크기 조합이 있다.

<a id="alignment"></a>

#### 정렬

세로로 쌓아 배치할 때는 쉽게 훑어볼 수 있도록 아이콘과 함께 있는 텍스트를 왼쪽 정렬한다.

![정렬된 상태 표시기 아이콘.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-alignment-do.png)

반응형 그리드나 스페이서 중 무엇을 사용하든 목록과 데이터 테이블의 아이콘 및 글자는 왼쪽 정렬한다.

![정렬되지 않은 상태 표시기 아이콘](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-alignment-dont.png)

레이블 길이 때문에 아이콘의 정렬이 어긋나게 하지 않는다. 이 예에서는 상태 표시기가 오른쪽에 붙어 있어 두 자리 레이블이 아이콘을 밀어 정렬을 어긋나게 한다.

<a id="shape-indicator"></a>

## 모양 표시기

모양 표시기는 기호에 의존하지 않고 모양, 색상, 설명하는 레이블로 장치·기능·버전의 상태를 전달한다.

예를 들어 우선순위가 높은 작업을 빨간 삼각형으로 나타내어 우선순위를 정하도록 돕거나, 활성화 또는 비활성화처럼 컴포넌트 수명 주기의 현재 단계를 나타낸다. 언제나 긴급성을 의미하는 것은 아니다. 모양 표시기는 다이어그램에도 사용하며, 작은 크기에서도 명확하게 보이도록 설계한다.

![맥락형 모양 상태 표시기의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-shape-indicator.png)

모양 바로 옆에 상태 레이블을 배치한 예

<a id="shape-indicator-statuses"></a>

### 모양 표시기의 상태

제안하는 모양 표시기 상태 이름은 여러 제품의 일반적인 사용 사례를 바탕으로 한다. 시스템의 요구에 맞게 상태 알림을 정의하도록 돕기 위한 것이다. 제품의 최종 상태 이름을 지정하려는 것은 아니다.

<a id="labeling-and-type-pairing-2"></a>

#### 레이블과 글자 크기 조합

모양 표시기도 “맥락형” 상태 표시기다. 앞의 상태 아이콘과 마찬가지로, 모양 표시기의 자산은 시각적 정렬을 고려하여 제작되었다.

모양 표시기는 아이콘이 제공하는 추가적인 인식 단서가 없다. 따라서 상태 레이블과 함께 사용하는 것이 중요하다.

![모양 표시기의 크기 및 글자 크기 조합](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-shape-sizes.png)

모양 표시기는 한 가지 크기로 제공하지만, 두 가지 권장 글자 크기와 조합할 수 있다.

![레이블과 함께 사용하는 모양 표시기의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status_indicator_10.png)

모양 표시기를 레이블과 함께 사용하는 예

<a id="alignment-2"></a>

#### 정렬

세로로 쌓아 배치할 때는 쉽게 훑어볼 수 있도록 아이콘과 함께 있는 텍스트를 왼쪽 정렬한다.

![모양 표시기는 레이블 앞에 배치한다. 다른 텍스트 뒤에 둘 수 있는 경우는 글자 수가 일정할 때뿐이다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-legend-do.png)

모양 표시기는 레이블 앞에 배치한다. 다른 텍스트 뒤에 둘 수 있는 경우는 글자 수가 일정할 때뿐이다.

![정렬이 어긋나지 않도록 모양 표시기를 레이블 뒤에 배치하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-legend-dont.png)

정렬이 어긋나지 않도록 모양 표시기를 레이블 뒤에 배치하지 않는다.

<a id="best-practices"></a>

#### 권장 사항

상태 모양은 상황에 따라 다른 색상을 가질 수 있어 상태 아이콘보다 유연하게 해석할 수 있다. 다만 하나의 사용 경험 안에서 같은 모양을 서로 다른 색상으로 사용하는 것은 피하도록 권장한다.

![쉽게 훑어볼 수 있도록 모양, 색상, 상태 레이블을 함께 사용한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-shape-do.png)

쉽게 훑어볼 수 있도록 모양, 색상, 상태 레이블을 함께 사용한다.

![색상과 상태 레이블만으로 콘텐츠를 구분하지 않는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-shape-dont.png)

색상과 상태 레이블만으로 콘텐츠를 구분하지 않는다.

<a id="badge-indicator"></a>

## 배지 표시기

배지 표시기는 새 항목이나 업데이트가 있음을 알린다. 배지 상태는 보통 헤더의 고스트 아이콘 버튼 위에 표시하여 현재 알림이 있음을 나타낸다. 사용자가 알림을 확인하면 지운다. 사용 사례에 따라 아이콘 버튼은 새 페이지를 열거나 모달, 패널, 플라이아웃을 열 수 있다.

![전역 헤더의 배지 표시기 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-badge-indicator.png)

전역 알림에 사용하는 배지 표시기의 예

<a id="badge-with-number"></a>

### 숫자가 있는 배지

숫자 배지는 새 항목이나 업데이트된 항목의 수를 알 수 있고, 사용자가 정확한 업데이트 수를 아는 것이 중요할 때 사용한다. 배지는 세 자리로 제한하며 마지막 문자는 더하기 기호를 사용한다.

숫자가 있는 배지는 UI 셸 헤더의 전역 작업으로 사용하는 큰 아이콘 버튼(48px)에만 사용할 수 있다.

![한 자리부터 세 자리까지 숫자가 있는 배지가 붙은 아이콘 네 개. 마지막 배지에는 더하기 기호가 있다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-badge-with-number.png)

한 자리부터 세 자리까지 숫자가 있는 배지

<a id="badge-without-number"></a>

### 숫자가 없는 배지

숫자가 없는 배지 또는 점 배지는 새 알림이 있지만 정확한 알림 수를 모르거나 그 수가 사용자에게 중요하지 않을 때 사용한다. 숫자 배지보다 눈에 덜 띄지만 사용자의 주의를 아이콘 버튼으로 효과적으로 끈다.

숫자가 없는 배지는 도구 모음의 아이콘 버튼에서 흔히 볼 수 있다.

<a id="differential-indicator"></a>

## 변화량 표시기

변화량 표시기는 기호, 선택적인 색상, 설명하는 레이블로 구성한다. 사용자가 정보의 변화나 움직임을 추적하도록 돕는다. 많은 통계의 차이를 살펴볼 때 특히 유용하다. 더 복잡한 표시기는 지나치게 주의를 끌 수 있기 때문이다. 일반적인 예는 투자 계좌에서 큰 가격 변화를 색상으로 나타내는 주식 기호다. 디자이너는 데이터 시각화의 변화량을 강조하는 데도 변화량 표시기를 사용한다.

글자로 표시하는 경우 더하기나 빼기 기호만으로도 작동할 수 있다. 다만 Carbon 시스템에서는 더 명확하게 전달하기 위해 화살표 또는 캐럿 아이콘을 함께 사용하는 경우가 가장 많다.

![캐럿 및 화살표 아이콘](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status_indicator_16.png)

<a id="color"></a>

### 색상

변화량 표시기는 양수 또는 음수를 나타낸다. 값 앞에 “+”나 “-” 기호가 있거나 셰브런 또는 화살표 아이콘이 있다면 색상은 선택 사항이다. 온도 데이터가 아니라면 양수는 초록 계열, 음수는 빨강 계열로 나타낸다.

![변화량 표시기의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status_indicator_15.png)

변화량 표시기는 대시보드에서 가장 자주 볼 수 있다.

<a id="accessibility"></a>

## 접근성

<a id="elements"></a>

### 요소

<a id="relying-only-on-color-is-insufficient"></a>

#### 색상에만 의존해서는 안 된다

색상만으로 상태를 전달하는 것은 충분하지 않다. 특히 색각 이상이 있는 사용자에게 그렇다([색상 사용](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) 참고). 색상은 유용하지만 텍스트나 다른 시각적 단서와 함께 사용해야 한다. 접근성 기준과 [비텍스트 대비](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)를 충족하려면 상태 표시기에 사용하는 색상 사이, 그리고 표시기와 페이지 배경 사이에 최소 3:1의 대비를 확보해야 한다. 대비가 충분하면 회색조에서도 사용자가 색상에만 의존하지 않고 상태를 구분할 수 있어야 한다.

따라서 상태 표시기는 색상, 모양, 기호 중 적어도 두 가지 요소를 사용해야 한다. 아이콘 자체가 접근성 기준을 충족할 때 텍스트도 함께 제공하면 사용자가 콘텐츠를 이해하고 훑어보는 데 도움이 된다.

<a id="using-icons-alone-is-acceptable"></a>

#### 아이콘만 사용하는 것도 허용한다

명확성을 위해 아이콘과 레이블을 모두 포함한 상태 표시기를 제공하는 것을 지향한다. 비텍스트 대비 요구 사항인 3:1을 충족하면 아이콘만으로도 효과적일 수 있다. 그래도 각 아이콘에 레이블을 함께 제공하면 시각 장애가 있는 사용자를 포함한 모든 사용자가 상태를 한눈에 이해할 수 있다.

![충분한 정보를 제공하는 상태 표시기의 예](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-accessibility-examples.png)

충분한 정보를 제공하는 상태 표시기의 예

<a id="outlines"></a>

### 윤곽선

현재의 아이콘 표시기는 정적이며 인라인 또는 다른 컴포넌트 옆에서 사용한다. 상호작용 요소가 아니고, 기호와 배경 모양의 색상 사이에 충분한 대비가 있으므로 윤곽선이 필요하지 않다.

하지만 모양 표시기는 모양과 색상에만 의존하므로 스크린 리더 사용자와 색상을 구분하기 어려운 사람에게 충분한 접근성을 제공하지 못할 수 있다. 따라서 접근성을 높이려면 윤곽선과 텍스트를 함께 사용해야 한다. 특히 Carbon 라이트 테마에서 주황이나 노랑 같은 밝은 상태 색상을 사용할 때 중요하다.

![아이콘 표시기와 모양 표시기의 윤곽선](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/status-outlines.png)

기호가 있는 아이콘 표시기에는 윤곽선이 필요 없지만, 기호가 없는 모양 표시기에는 윤곽선이 필요함을 보여 주는 예

<a id="related"></a>

## 관련 항목

**컴포넌트**

- [로딩](https://www.carbondesignsystem.com/building-blocks/core/components/loading)
- [데이터 테이블](https://www.carbondesignsystem.com/building-blocks/core/components/data-table)
- [알림](https://www.carbondesignsystem.com/building-blocks/core/components/notification)
- [진행 표시기](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator)

**패턴**

- [알림](notifications.md)

<a id="references"></a>

## 참고 자료

- Nick Babich, [UI에서 시스템 상태의 가시성을 전달하는 네 가지 방법](https://uxplanet.org/4-ways-to-communicate-the-visibility-of-system-status-in-ui-14ff2351c8e8), (UX Planet, 2020)
- Aurora Harley, [시스템 상태의 가시성(사용성 휴리스틱 1)](https://www.nngroup.com/articles/visibility-system-status/), (Nielsen Norman Group, 2018)
- Miklos Philips, [알림 디자인 종합 가이드](https://uxdesign.cc/a-comprehensive-guide-to-notification-design-2fff67f08b7a), (UX Planet, 2020)
- Kim Salazar, [표시기, 검증, 알림: 올바른 전달 방식 선택](https://www.nngroup.com/articles/indicators-validations-notifications/), (Nielsen Norman Group, 2015)

<a id="feedback"></a>

## 피드백

[GitHub](https://github.com/carbon-design-system/ibm-products/issues/new/choose)에 피드백, 질문, 기능 요청 또는 그 밖의 의견을 남겨 개선에 참여할 수 있다.
