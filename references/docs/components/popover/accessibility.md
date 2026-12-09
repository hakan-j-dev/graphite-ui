# Popover — 팝오버 / 접근성 (accessibility)

- 원문: [popover / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/popover/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

팝오버는 현재 화면을 떠나지 않고 추가 정보, 맥락, 행동을 주도록 페이지 콘텐츠 위에 나타나는 층이다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

팝오버는 트리거로 아이콘 버튼을 쓴다. 이 버튼은 탭 순서에 있고 `Enter`나 `Space`로 실행한다. 실행하면 팝오버가 열리고 닫히며, 포커스는 트리거에 남는다.

팝오버에 대화형 요소가 있으면 `Tab`을 눌러 팝오버의 첫 컴포넌트로 포커스를 옮긴다. 팝오버에 대화형이 아닌 글만 있거나 포커스가 팝오버의 마지막 컴포넌트에 있으면 `Tab`을 누를 때 팝오버가 닫히고 포커스가 페이지의 다음 탭 정지 위치로 옮겨 간다.

![아이콘 버튼 트리거와 팝오버 안의 대화형 요소는 페이지 탭 순서에 있다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-a11y-4.png)

_아이콘 버튼 트리거와 팝오버 안의 대화형 요소는 페이지 탭 순서에 있다._

![Space나 Enter로 팝오버를 열고 닫으며, Esc를 누르거나 마지막 컴포넌트에서 Tab을 눌러 닫는다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/popover-a11y-5.png)

_Space나 Enter로 팝오버를 열고 닫으며, Esc를 누르거나 마지막 컴포넌트에서 Tab을 눌러 닫는다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 아이콘 버튼에는 아이콘이 무엇인지 정의하거나 설명하는 `aria-label`이 있다.
- 버튼은 `aria-expanded`로 팝오버 표시 여부를 설정하고 `aria-controls`로 콘텐츠로의 탐색을 처리한다.
