# Content switcher — 콘텐츠 전환기 / 접근성 (accessibility)

- 원문: [content-switcher / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher/accessibility)
- 원문 갱신일: 2026-09-11
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

콘텐츠 전환기로 사용자는 화면의 같은 공간에서 둘 이상의 콘텐츠 구역 사이를 전환할 수 있다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

탭처럼 콘텐츠 전환기도 자동형이나 수동형일 수 있다. 두 경우 모두 콘텐츠 전환기는 탭 정지 위치 하나를 차지하고, 화살표 키로 콘텐츠 탭 사이를 이동한다.

![사용자가 콘텐츠 전환기로 탭 이동한 뒤 왼쪽·오른쪽 화살표 키로 선택을 바꾼다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-accessibility-4.png)

_수동형과 자동형 콘텐츠 전환기의 기본 키보드 상호작용은 같다._

수동형과 자동형 콘텐츠 전환기의 기본 키보드 상호작용은 같다.

자동형과 수동형 전환기는 실행 방식이 다르다. 다음 그림은 All 콘텐츠 탭이 선택되고 포커스가 있을 때 오른쪽 화살표 키를 누르면 변형마다 어떻게 되는지 보여 준다.

자동형 전환기에서는 포커스와 선택이 같이 움직인다. 사용자가 화살표로 탭에 이동하면 그 탭이 선택되고 전환기 아래 콘텐츠 구역이 실시간으로 갱신된다.

수동형 전환기에서는 사용자가 아래 콘텐츠 구역을 갱신하지 않고 화살표로 콘텐츠 탭 사이를 이동할 수 있다. 사용자가 오른쪽 화살표를 누르면 All 콘텐츠 탭은 선택된 채로 남고 포커스만 Read 탭으로 옮겨 간다. Read 탭을 선택하려면(그리고 전환기 아래 콘텐츠 구역을 갱신하려면) `Enter`나 `Space`를 누른다.

![자동형 콘텐츠 전환기에서는 화살표 키만으로 선택된 탭이 바뀐다. 수동형에서는 화살표로 콘텐츠 탭에 이동한 뒤 Space와 Enter 키로 선택한다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-accessibility-5.png)

_자동형 콘텐츠 전환기에서는 화살표 키만으로 선택된 탭이 바뀐다. 수동형에서는 화살표로 콘텐츠 탭에 이동한 뒤 Space와 Enter 키로 선택한다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

<a id="indicate-which-variant-to-implement"></a>

### 구현할 변형을 표시한다

자동형과 수동형 전환기는 와이어프레임에서 눈으로 구분할 수 없다. 그래서 디자이너는 팀이 구현하기로 정한 변형을 주석으로 단다. 이 선택은 주로 콘텐츠 구역의 정보를 갱신할 때 생길 수 있는 지연에 관한 기술적 고려 사항이므로, 아키텍트나 개발자가 논의에 참여해야 한다.

![전환기를 자동형으로 구현할지 수동형으로 구현할지 주석을 단다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/content-switcher-accessibility-6.png)

_전환기를 자동형으로 구현할지 수동형으로 구현할지 주석을 단다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 콘텐츠 전환기는 `tablist`로 구현하고, 각 콘텐츠 탭은 `tab` 역할을 가진 `button`으로 구현한다.
- 선택된 콘텐츠 탭에는 `aria-selected="true"`와 `tabindex="0"` 속성이 있다. 다른 모든 탭에서는 이 속성 값이 `"false"`와 `"-1"`이다.
- 추가 고려 사항은 [탭에 관한 ARIA 작성 지침](https://www.w3.org/WAI/ARIA/apd/patterns/tabs/)을 참고한다.
- 수동형 콘텐츠 전환기의 접근성 고려 사항은 [선택이 포커스를 자동으로 따르게 할지 정하기](https://www.w3.org/WAI/ARIA/apd/practices/keyboard-interface/#deciding-when-to-make-selection-automatically-follow-focus)를 참고한다.
