# Text input — 텍스트 입력 / 접근성 (accessibility)

- 원문: [text-input / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

텍스트 입력으로 사용자는 짧은 입력과 긴 입력에 자유 형식 글을 입력할 수 있으며, 다양한 데이터 입력 요구를 지원한다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

Carbon은 컴포넌트에 키보드 조작을 내장하여 시각 장애인과 키보드로 조작하는 사용자의 경험을 개선한다. Carbon은 그 밖에도 여러 접근성 고려 사항을 반영하며, 일부는 아래에 설명한다.

<a id="keyboard-navigation"></a>

### 키보드 탐색

Carbon의 텍스트 입력과 텍스트 영역은 HTML 기본 컴포넌트의 조작을 그대로 따른다. 각 입력 필드는 탭 정지 위치이며, 앞에 있는 정보 아이콘도 탭 정지 위치다(`Enter`/`Space`로 열고 `Esc`로 닫는다). 비밀번호 입력에서는 Carbon이 `Enter`나 `Space`로 비밀번호 값의 표시 여부를 바꾸는 키보드 조작 기능을 제공한다.

![텍스트 입력 키보드 탐색 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-accessibility-1.png)

_각 입력은 탭 정지 위치이며 정보 아이콘도 탭 정지 위치다._

<a id="keyboard-interaction"></a>

### 키보드 상호작용

포커스가 있으면 사용자는 입력 필드에 바로 입력할 수 있다. 입력에 이미 있는 글은 포커스 때 강조되고, 사용자가 입력을 시작하면 바뀐다(텍스트 영역에 이미 있는 글은 포커스 때 강조되지 않고, 커서가 시작 위치나 사용자가 이전에 상호작용한 지점에 놓인다). 사용자는 표준 화살표 키와 수정 키(Windows는 `Ctrl`, Mac은 `Option`)로 텍스트 입력과 텍스트 영역 안에서 상호작용할 수 있다.

![텍스트 영역의 키보드 조작 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-accessibility-2.png)

_사용자는 화살표 키와 수정 키로 텍스트 입력과 텍스트 영역 안을 이동할 수 있다._

<a id="labeling-and-helper-text"></a>

### 라벨과 도움말 글

Carbon은 입력의 라벨과 도움말 글을 화면 낭독기 같은 보조 기술에 프로그램상 전달한다. 텍스트 입력의 오류 메시지도 접근 가능하게 드러난다.

![출시일 라벨과 날짜 입력 도움말 글이 접근 가능하게 제공되는 모습](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/text-input-accessibility-3.png)

_라벨과 도움말 글은 접근 가능하게 제공된다._

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 라벨은 `for` 속성으로 입력과 올바르게 연결한다.
- 도움말 글은 `aria-describedby`로 보조 기술에 전달한다.
