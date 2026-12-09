# Button — 버튼 / 접근성 (accessibility)

- 원문: [button / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/button/accessibility)
- 원문 갱신일: 2026-10-15
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

버튼은 행동을 시작할 때 사용한다. 버튼 라벨은 사용자가 버튼과 상호작용하면 어떤 행동이 일어나는지 나타낸다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

버튼은 `Tab`으로 이동하고 `Space`나 `Enter`로 선택한다.

![버튼 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-accessibility-1.png)

_Carbon 버튼은 기대하는 상호작용을 유지한다._

<a id="behavior"></a>

### 동작

글 라벨을 항상 보여 주지 않는 아이콘 전용 버튼은 마우스 올림과 포커스 때 라벨을 드러낸다. 아이콘 전용 버튼으로 메뉴를 열면 Carbon에서는 별도 컴포넌트로 다룬다. [드롭다운](../dropdown/guidelines.md)과 [넘침 메뉴](../menu-buttons/guidelines.md#overflow-menu)를 참고한다.

![포인터를 아이콘 전용 버튼에 올리면 'Close'라는 이름이 보인다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-accessibility-2.png)

_아이콘 전용 버튼은 마우스 올림과 포커스 때 라벨이 자동으로 드러난다._

![실행한 버튼이 메뉴에 선택지 3개를 보여 준다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-accessibility-7.png)

_메뉴를 여는 버튼은 Carbon에서 별도 컴포넌트다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

다음 경우에는 디자인 주석이 필요하다.

<a id="labeling"></a>

### 라벨 지정

라벨을 항상 보여 주지 않는 버튼에는 마우스 올림이나 포커스 때 드러날 라벨을 주석으로 단다.

![연필 아이콘 버튼에 'label=Rename' 주석이 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/button-accessibility-8.png)

_알맞은 툴팁이 나타나도록 아이콘 전용 버튼의 라벨을 주석으로 단다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 링크를 버튼으로 ‘바꿔 쓴’ 경우에는 `Space` 키로도 실행되도록 코드를 작성해야 한다(링크는 기본적으로 `Enter`로만 실행되기 때문이다).
- 토글 버튼은 `aria-pressed` 값을 `"true"`와 `"false"` 사이에서 바꾸거나, 아이콘 모양 변화를 반영하는 이름 변경(예: “play” / “pause”)으로 접근성을 지원할 수 있다.
- 추가 고려 사항은 [ARIA 작성 지침](https://www.w3.org/TR/wai-aria-practices-1.2/#button)을 참고한다.
