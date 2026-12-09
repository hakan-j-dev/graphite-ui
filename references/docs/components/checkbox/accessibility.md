# Checkbox — 체크박스 / 접근성 (accessibility)

- 원문: [checkbox / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

체크박스는 목록에서 선택할 항목이 여러 개일 때 쓴다. 사용자는 항목을 0개, 1개, 또는 몇 개든 선택할 수 있다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

각 체크박스는 `Tab`으로 이동하고 `Space`로 하나씩 선택한다. 이는 기존 HTML 상호작용 패턴과 같다.

![체크박스 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-accessibility-4.png)

_Carbon 체크박스는 기대하는 상호작용을 유지한다._

<a id="grouping"></a>

### 묶기

체크박스 그룹은 화면 낭독기가 체크박스 묶음을 제대로 감지하고 그룹 라벨을 읽도록 Carbon이 이미 코드를 제공한다.

![그룹 라벨이 있는 체크박스 항목](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-accessibility-5.png)

_Carbon이 묶인 체크박스의 접근성을 처리한다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

다음 경우에는 디자인 주석이 필요하다.

<a id="meaningful-order"></a>

### 의미 있는 순서

체크박스는 여러 열에 나타날 수 있다. 항목에 의미 있는 순서(예: 요일)가 있으면 탭 순서가 행 방향인지 열 방향인지 주석으로 단다. [탭 순서 지정](https://www.ibm.com/able/#tab-order)을 참고한다.

![‘열 방향으로 이동’ 안내가 있는 체크박스](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/checkbox-accessibility-6.png)

_체크박스 행에 의미 있는 이동 순서가 있으면 주석을 단다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 체크박스는 `<fieldset>`과 `<legend>`로 묶는다.
- 일부만 선택된(indeterminate) 3상태 체크박스는 `aria-checked`를 `"mixed"`로 설정한다. 자세한 내용은 사용 지침 탭의 [동작](guidelines.md#behaviors)을 참고한다.
- 추가 고려 사항은 [ARIA 작성 지침](https://www.w3.org/WAI/ARIA/apg/#checkbox)을 참고한다.
