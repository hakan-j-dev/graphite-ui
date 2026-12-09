# Form — 폼 / 접근성 (accessibility)

- 원문: [form / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/form/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

폼은 구조화된 화면 안에서 사용자가 데이터를 제공하거나 옵션을 구성하게 하는 관련 입력 제어의 그룹이다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 폼을 이루는 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="information-icons"></a>

### 정보 아이콘

폼의 흔한 어려움은 폼을 너무 빽빽하게 만들지 않으면서 사용자에게 추가 정보를 드러내는 방법이다. Carbon은 정보 아이콘 [토글팁](../toggletip/guidelines.md)을 제공하여 이런 정보를 예측 가능하고 키보드로 접근할 수 있게 한다. 토글팁은 버튼이며 탭 순서에 있다. `Space`와 `Enter`로 팁을 열고 `Esc`로 닫는다.

![텍스트 입력에서 정보 아이콘이 별도로 포커스를 받는 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/form-accessibility-1.png)

_토글팁 패턴으로 폼 도움말 글을 키보드로 접근할 수 있게 한다._

<a id="error-handling"></a>

### 오류 처리

Carbon은 텍스트 입력 같은 여러 컴포넌트에 접근 가능한 인라인 오류·경고 메시지를 반영한다. 오류 상태는 보조 기술에도 프로그램상 전달된다.

<a id="design-recommendations"></a>

## 디자인 권장 사항

다음 상황에는 디자인 주석과 고려가 필요하다.

<a id="identify-requirements-at-the-start-of-the-form"></a>

### 폼 시작 부분에서 요구 사항을 밝힌다

전통적으로 폼 시작 부분의 범례가 필수 필드에 쓰는 기호(흔히 별표)를 알리고, 해당하는 각 필드의 라벨에 그 기호를 되풀이한다. 지금도 이것이 가장 접근성이 좋은 구현으로 여겨진다. 하지만 [선택 필드와 필수 필드](guidelines.md#optional-versus-required-fields)에서 다루듯이 Carbon은 필수 필드와 선택 필드 중 어느 쪽이든 표시할 입력으로 정할 수 있게 한다. 특히 선택 필드만 표시할 때는 폼 앞에 안내를 두어 필수 필드와 선택 필드 중 무엇을 표시했는지 맥락을 준다. 전통적인 문구는 “All fields are required unless marked as optional”(또는 그 반대)이다. 자세한 내용은 Equal Access Toolkit의 [필수 필드](https://www.ibm.com/able/toolkit/design/visual/#required-fields) 항목을 참고한다.

관례상 단순한 사용자 이름/비밀번호 로그인 폼에는 맥락이 사용자에게 분명하므로 이런 안내가 필요 없다(필수 표시도 필요 없다).

<a id="be-familiar-with-the-accessibility-of-common-form-components"></a>

### 흔한 폼 컴포넌트의 접근성을 잘 알아 둔다

다음 항목에는 각각 고유한 접근성 고려 사항이 있으며, 폼 경험 전체를 개선한다.

- [Checkbox](../checkbox/accessibility.md)
- [Date picker](../date-picker/accessibility.md)
- [Dropdown](../dropdown/accessibility.md)
- [파일 업로더](../file-uploader/accessibility.md)
- [로딩](../loading/accessibility.md)
- [Modal](../modal/accessibility.md)
- [알림](../notification/accessibility.md)
- [Number input](../number-input/accessibility.md)
- [Radio button](../radio-button/guidelines.md)
- [Select](../select/accessibility.md)
- [슬라이더](../slider/accessibility.md)
- [Text input](../text-input/guidelines.md)

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon 패턴을 수정하거나 맞춤 폼이나 입력 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 폼은 `<form>` 요소로 감싸야 한다.
- 필수 필드는 라벨이나 `aria-required`로 프로그램상 밝혀야 한다.
- [접근 가능한 이름 지정](https://able.ibm.com/rules/archives/latest/doc/en-US/aria_accessiblename_exists.html)을 지키도록 컴포넌트에 `aria-label`, `aria-labelledby`, `title` 중 하나를 제공한다
- 도움말 글과 그 밖의 안내는 `aria-describedby`나 다른 접근 가능한 기법으로 사용자에게 전달한다. [입력과 라벨을 프로그램상 연결하기](https://www.ibm.com/able/toolkit/develop/user-input/#inputs)를 참고한다.
- 추가 고려 사항은 [ARIA 작성 지침](https://www.w3.org/TR/wai-aria-practices-1.2/#checkbox)을 참고한다.
