# Select — 선택 입력 / 접근성 (accessibility)

- 원문: [select / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/select/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

선택 입력(select)으로 사용자는 값 목록에서 선택지 하나를 고를 수 있으며, 정확한 입력과 일관된 데이터 선택을 돕는다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖의 접근성 고려 사항도 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

선택 입력 컴포넌트는 `Tab`으로 이동하고 `Space`나 `Up`, `Down` 화살표 키로 연다. 현재 선택된 선택지가 포커스를 받는다. 화살표 키로 선택지 사이를 이동한다. 개별 글자 키를 누르면 그 글자로 시작하는 첫 선택지로 목록 안에서 이동할 수 있다. 선택지는 `Space`나 `Enter` 키로 고르며, 이때 선택 입력도 닫힌다. `Esc`를 누르면 선택된 선택지를 바꾸지 않고 선택 입력을 닫는다.

![선택 입력 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-accessibility-1.png)

_선택 입력은 Tab으로 이동한다. Space와 화살표 키로 선택지 목록을 연다._

![Editor 선택지가 이미 선택된 상태에서 Previewer 선택지에 포커스가 있는 열린 선택 입력 그림](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/select-accessibility-2.png)

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- Carbon은 `disabled`, `hidden`, `selected` 속성을 함께 써서, 선택 입력이 열렸을 때 “Choose an option” 같은 기본 안내 문구가 선택지 목록에 나타나지 않게 한다.
- 이 컴포넌트는 HTML `select` 요소로 만들며 스타일 지정이 제한된다. 생김새 대부분은 브라우저가 정한다.
