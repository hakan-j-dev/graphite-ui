# Tile — 타일 / 접근성 (accessibility)

- 원문: [tile / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/tile/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

타일은 정보, 안내, 다음 단계, 시작하기 자료 등 다양한 콘텐츠를 보여 주는 유연한 컨테이너다.

<a id="overview"></a>

## 개요

아래에 보인 특정 경우에는 디자인 주석이 필요하다. 하지만 표준 타일 컴포넌트에는 Carbon이 이미 접근성을 반영했다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

<a id="non-interactive-and-interactive-tiles"></a>

#### 대화형이 아닌 타일과 대화형 타일

타일은 버튼과 링크 같은 대화형 요소나 행동을 담는 대화형이 아닌 컨테이너가 될 수 있다. 또는 안에 대화형 요소 없이 타일 자체가 직접 대화형(클릭 가능, 선택 가능, 펼침 가능)일 수 있다.

대화형이 아닌 타일에서 사용자는 `Tab`을 눌러 타일이나 타일 그룹 안의 실행 가능한 요소 사이를 이동할 수 있다. 타일 안의 마지막 대화형 요소를 지나면 `Tab`을 눌러 타일 밖으로, 즉 그룹의 다음 타일(타일 그룹이 있으면)이나 탭 순서의 다음 컴포넌트로 이동할 수 있다.

대화형 타일에서 사용자는 `Tab`을 눌러 타일 자체 사이를 이동할 수 있다. 이 타일 사이를 탭으로 이동하면 현재 선택된 타일 주변에 포커스 표시가 나타나, 포커스가 있고 상호작용할 준비가 되었다는 시각 단서를 준다. 클릭 가능한 타일은 `Enter`를 눌러 실행할 수 있다.

![링크가 있는 대화형이 아닌 타일과 다른 행동이 없는 대화형 타일의 탭 정지 위치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-accessibility-1.png)

_링크가 있는 대화형이 아닌 타일과 다른 행동이 없는 대화형 타일의 탭 정지 위치 예시_

<a id="selectable-tiles"></a>

#### 선택 가능한 타일

선택 가능한 타일은 단일 선택이나 다중 선택으로 구성할 수 있다.

단일 선택 타일에서는 그룹을 탭 정지 위치 하나로 다룬다. 기본적으로 Carbon은 미리 선택된 항목을 요구하지 않는다. 선택이 없으면 포커스는 그룹의 첫 항목에 온다. 사용자는 화살표 키(위/아래나 왼쪽/오른쪽)로 항목 사이를 이동할 수 있다. `Tab`을 누르면 포커스가 단일 선택 타일 그룹을 벗어나 다음 컴포넌트로 옮겨 간다.

다중 선택 타일에서는 `Tab`을 눌러 각 타일로 이동하고 `Space`나 `Enter`를 눌러 선택하거나 선택 해제한다.

이 동작은 라디오 버튼과 체크박스 컴포넌트를 바탕으로 한다. 이 탐색 차이는 체크박스는 선택 하나를 하나의 요소로 나타내지만, 라디오 버튼 그룹은 버튼들이 함께 서로 배타적인 선택을 이루므로 하나의 요소로 다룬다는 원칙에 따른다.

![단일 선택과 다중 선택 기능이 있는 선택 가능한 타일의 탭 정지 위치와 탐색 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-accessibility-2.png)

_단일 선택과 다중 선택 기능이 있는 선택 가능한 타일의 탭 정지 위치와 탐색 예시_

<a id="expandable-tiles"></a>

#### 펼침 타일

대화형이 아닌 타일, 대화형 타일과 비슷하게 펼침 타일도 두 유형이 있다. 대화형 요소가 있는 것과 없는 것이다.

대화형이 아닌 펼침 타일에서 사용자는 `Tab`으로 타일 안의 대화형 요소 사이를 이동할 수 있다. 펼침 아이콘 버튼으로 이동한 뒤 `Space`나 `Enter`를 누르면 타일이 펼쳐지거나 접힌다.

대화형 펼침 타일에서는 `Space`나 `Enter`를 눌러 타일을 펼치거나 접을 수 있다.

![대화형이 아닌 펼침 타일의 탭 정지 위치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-accessibility-3.png)

_대화형이 아닌 펼침 타일의 탭 정지 위치 예시_

![대화형 펼침 타일의 탭 정지 위치 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-accessibility-4.png)

_대화형 펼침 타일의 탭 정지 위치 예시_

<a id="design-recommendations"></a>

## 디자인 권장 사항

다음 경우에는 디자인 주석이 필요하다.

<a id="interactive-elements"></a>

### 대화형 요소

매우 복잡한 타일에서는 직접 대화형인 타일 위에 대화형 요소를 두지 않는다. 실행 가능한 표면 위에서 행동이 겹치면 안 되기 때문이다. 대신 테두리가 없는 대화형이 아닌 기본 타일을 쓴다.

![툴팁, 정의 툴팁, 버튼 같은 대화형 요소가 있는 기본 타일 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-accessibility-5.png)

_툴팁, 정의 툴팁, 버튼 같은 대화형 요소가 있는 기본 타일 예시_

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 대화형 타일에는 목적이 분명하도록 설명적인 라벨을 넣는다. [접근 가능한 이름 지정](https://able.ibm.com/rules/archives/latest/doc/en-US/aria_accessiblename_exists.html)을 지키도록 타일 컴포넌트에 `aria-label`이나 `aria-labelledby`를 제공한다.
- 장식 이미지에는 빈 `alt` 속성(`alt=""`)을 주고, 정보를 주는 이미지에는 내용을 전달하는 설명적인 `alt` 글을 넣는다.
- 추가 고려 사항은 [ARIA 작성 지침](https://w3c.github.io/aria-practices/#tooltip)을 참고한다.

![대화형 요소가 있는 대화형이 아닌 타일의 라벨 주석 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-accessibility-6.png)

_대화형 요소가 있는 대화형이 아닌 타일의 라벨 주석 예시_

![선택 가능한 대화형 타일 그룹의 라벨 주석 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/tile-accessibility-7.png)

_선택 가능한 대화형 타일 그룹의 라벨 주석 예시_
