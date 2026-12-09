# Number input — 숫자 입력 / 접근성 (accessibility)

- 원문: [number-input / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

숫자 입력으로 사용자는 숫자 값을 입력하고, 두 칸짜리 제어로 값을 조금씩 늘리거나 줄일 수 있다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

Carbon 숫자 입력은 HTML 기본 컴포넌트의 동작을 그대로 따른다. 숫자 입력은 탭 정지 위치 하나를 차지한다. 포인터로 조작하는 + 버튼과 - 버튼은 탭 순서에 없다. 입력에 포커스가 있으면 화살표 키로 키보드 사용자도 값을 조금씩 조정할 수 있다. 또한 사용자는 입력에 숫자 값을 직접 입력할 수 있다. 숫자만 입력할 수 있다.

![숫자 입력은 Tab으로 이동하고 화살표 키나 숫자 직접 입력으로 바꾼다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-accessibility-1.png)

_숫자 입력은 Tab으로 이동하고 화살표 키나 숫자 직접 입력으로 바꾼다._

<a id="error-handling"></a>

### 오류 처리

Carbon은 오류와 경고 메시지를 보조 기술에 제공한다. 이는 설명 없이 알파벳 입력만 막는 HTML 기본 숫자 입력보다 나아진 점이다. Carbon은 오류나 경고 아이콘도 더하고, 추가 시각 단서로 오류 메시지를 빨간색으로 표시한다.

![메시지는 보조 기술에 전달되며, 오류를 시각적으로 알리는 데 색만 쓰지 않는다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-accessibility-2.png)

_메시지는 보조 기술에 전달되며, 오류를 시각적으로 알리는 데 색만 쓰지 않는다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

아래에 보인 특정 경우에는 디자인 주석이 필요하다. 하지만 표준 숫자 입력 컴포넌트에는 Carbon이 이미 접근성을 반영했다.

<a id="cue-users-for-value-and-step"></a>

### 값과 증감 단위를 사용자에게 미리 알린다

Carbon은 입력의 최솟값과 최댓값을 설정하는 기능을 제공한다. 숫자 입력에 제한을 둘 때 디자이너는 사용자가 오류 메시지로 제한을 알게 하지 말고 미리 경고해야 한다. 특히 디자이너가 증감 단위(step) 값을 바꾸면 더 그렇다. 증감 단위는 +/- 버튼이나 화살표 키를 쓸 때 바뀌는 폭을 정한다. 사용자가 증감 단위와 맞지 않는 값을 직접 입력하면 뚜렷한 이유 없이 거부되므로 미리 알리는 것이 중요하다.

![도움말 글로 허용되는 입력 범위를 사용자에게 알린다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/number-input-accessibility-3.png)

_도움말 글로 허용되는 입력 범위를 사용자에게 알린다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 이 점을 기억한다.

- Carbon은 `aria-describedby`로 도움말 글과 오류 메시지를 입력과 연결한다.
- 빨간 오류 SVG 아이콘에는 `aria-hidden="true"`가 설정되어 있다. 도움말 글이 같은 정보를 주기 때문이다.
