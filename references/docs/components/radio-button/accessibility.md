# Radio button — 라디오 버튼 / 접근성 (accessibility)

- 원문: [radio-button / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

서로 배타적인 선택지 그룹에서 하나만 고를 수 있을 때 라디오 버튼을 쓴다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

라디오 버튼에는 접근성 주석이 필요 없다. 하지만 Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

라디오 버튼 그룹은 탭 정지 위치 하나를 차지한다. Carbon은 기본으로 선택된 항목을 요구하지 않으며, 선택이 없으면 항상 첫 항목이 포커스를 받는다. 사용자는 화살표 키(위/아래나 왼쪽/오른쪽)로 선택한 라디오 버튼을 바꾼다. `Tab`을 다시 누르면 포커스가 라디오 버튼 그룹을 벗어나 다음 컴포넌트로 옮겨 간다.

![라디오 버튼 그룹으로 탭 이동한 뒤 화살표로 선택을 바꾸는 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-accessibility-1.png)

_라디오 버튼 그룹은 탭 정지 위치 하나이며 라디오 버튼은 화살표 키로 선택한다._

<a id="labeling-and-states"></a>

### 라벨과 상태

Carbon은 라디오 버튼과 그룹의 라벨을 화면 낭독기와 그 밖의 보조 기술에 전달한다. Carbon은 라디오 버튼 그룹의 항목 수 같은 상태와 맥락 정보도 제공한다.

!["color group, Purple radio button checked, 2 of 3"](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/radio-button-accessibility-2.png)

_Carbon이 제공하는 정보를 바탕으로 한 JAWS 화면 낭독기 출력_

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 이 점을 기억한다.

- Carbon은 `fieldset`과 `legend`로 라디오 버튼 묶음을 묶고 라벨을 단다.
- Carbon은 `label`과 `for`로 라디오 버튼과 라벨을 프로그램상 연결한다.
- 필수 라디오 버튼 그룹은 라벨이나 `aria-required`로 프로그램상 밝혀야 한다.
- 추가 고려 사항은 [ARIA 작성 지침](https://www.w3.org/WAI/ARIA/apg/patterns/radiobutton/)을 참고한다.
