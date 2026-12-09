# UI shell left panel — UI 셸 왼쪽 패널 / 접근성 (accessibility)

- 원문: [ui-shell-left-panel / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel/accessibility)
- 원문 갱신일: 2026-10-02
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

왼쪽 패널은 Carbon UI 셸의 일부이며, 여러 제품에서 일관된 경험을 만드는 공유 상호작용 패턴을 제공한다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interaction"></a>

### 키보드 상호작용

왼쪽 패널은 펼칠 수 있는 구역(흔히 “하위 메뉴”라고 함)과 콘텐츠 링크로 구성된다. 모든 항목은 `Tab`으로 이동할 수 있다. 접힌 구역을 `Space`나 `Enter`로 전환하면 펼쳐져 추가 링크가 나타난다. 링크를 (`Enter`로) 실행하면 본문 영역이 갱신되고 포커스가 페이지 맨 위로 돌아간다. 그 링크는 현재 페이지임을 보여 주도록 굵게 바뀐다(탭 순서에는 남지만 더 이상 실행할 수 없다).

![UI 셸 왼쪽 패널 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/left-nav-accessibility-1.png)

_하위 메뉴와 링크는 Tab으로 이동한다. Space와 Enter 키는 하위 메뉴를 펼치고 접으며, Enter 키는 링크를 실행한다._

<a id="non-persistent-left-panel"></a>

### 상시 보이지 않는 왼쪽 패널

작은 화면에서, 또는 콘텐츠를 약 175%로 확대하면 Carbon은 반응형으로 왼쪽 패널을 ‘햄버거’ 버튼 뒤에 숨긴다. 이 버튼은 UI 셸 헤더 시작 부분에 나타난다. 버튼을 (`Space`나 `Enter`로) 실행하면 왼쪽 패널이 나타난다. 왼쪽 패널은 본문 영역 위에 겹치며, 본문은 흔히 어두워진다. 햄버거 버튼 아이콘은 X로 바뀌며, 왼쪽 패널을 닫으려면 이 버튼을 실행해야 한다.

![햄버거 버튼 키보드 상호작용](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/left-nav-accessibility-2.png)

_햄버거 버튼은 왼쪽 패널을 펼치고 접는다._

왼쪽 패널은 “사이드 레일” 변형으로도 구현할 수 있다. 사이드 레일은 키보드로 이동하거나 마우스를 올리면 왼쪽에서 미끄러져 나타난다. 나타난 왼쪽 패널 안의 키보드 상호작용은 바뀌지 않는다. 사용자가 탭으로 왼쪽 패널을 벗어나면 사이드 레일이 미끄러져 사라진다.

![사용자가 왼쪽 패널 위치로 탭 이동하면 사이드 레일이 펼쳐진다](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/left-nav-accessibility-3.png)

_사이드 레일은 마우스 올림이나 포커스 때 펼쳐지고, 마우스 올림이나 포커스가 없으면 접힌다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 왼쪽 패널은 `aria-label="Side navigation"`이 있는 `<nav>` 구역에 있다.
- 왼쪽 패널의 모든 항목은 중첩된 `<ul>` 구조에 있으며, 보조 기술에 추가 정보를 준다.
- 각 ‘하위 메뉴’는 `aria-expanded`가 있는 `<button>`으로 구현한다.
- 실행한 링크에는 `aria-current="page"` 속성을 준다.
