# UI shell right panel — UI 셸 오른쪽 패널 / 접근성 (accessibility)

- 원문: [ui-shell-right-panel / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel/accessibility)
- 원문 갱신일: 2026-10-02
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

오른쪽 패널은 Carbon UI 셸의 일부이며, 여러 제품에서 일관된 경험을 만드는 공유 상호작용 패턴을 제공한다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

전환기 버튼은 UI 셸 헤더의 마지막 항목이다. 버튼을 (`Space`나 `Enter`로) 실행하면 본문 영역 위에 오른쪽 패널이 열린다. 패널의 모든 실행 가능한 링크는 `Tab`으로 이동할 수 있다. 링크를 (`Enter`로) 실행하면 새 콘텐츠를 불러오고 오른쪽 패널이 닫힌다. `Esc`를 누르거나 전환기 버튼을 다시 실행해도(실행하면 X 아이콘으로 바뀐다) 패널을 닫을 수 있다.

![오른쪽 패널 키보드 실행 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/right-panel-a11y-1.png)

_전환기 버튼을 Enter나 Space로 실행하면 오른쪽 패널이 나타나고 사라진다._

![오른쪽 패널 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/right-panel-a11y-2.png)

_링크는 Tab으로 이동하고 Enter 키로 실행한다. 링크를 실행하거나 Esc 키를 누르면 패널이 닫힌다._

<a id="design-recommendations"></a>

## 디자인 권장 사항

<a id="annotating-the-switcher-button-name"></a>

### 전환기 버튼 이름 주석

필요하면 디자이너가 오른쪽 패널의 범위에 맞게 아이콘 전용 전환기 버튼의 이름을 바꿔야 할 수 있다. 디자인 맥락에 따라 흔한 버튼 이름은 “Switch site”나 “App switcher”다.

![전환기 버튼에 "app switcher" 주석이 있다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/right-panel-a11y-3.png)

_디자인에서 필요하면 전환기 버튼의 이름 변경을 주석으로 단다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 오른쪽 패널은 `<nav>` 구역에 있다.
- 오른쪽 패널의 모든 링크는 `<ul>` 구조에 있으며, 보조 기술에 추가 정보를 준다.
