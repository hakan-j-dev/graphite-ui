# AI label — AI 라벨 / 접근성 (accessibility)

- 원문: [ai-label / accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/accessibility)
- 원문 갱신일: 2026-09-30
- 번역 기준일: 2026-10-24
- 작성 방식: [번역 범위](../README.md)에서 제외한 절 이외의 본문·제목·목록·표·이미지·캡션을 원문 순서대로 전체 번역했다. 토큰·코드·수치는 원문을 유지했다.
- 저작권·라이선스: IBM Carbon Design System 자료를 번역하고 Markdown으로 변환했다. [Apache License 2.0](../../LICENSE-carbon-website)을 함께 보관한다. 이미지는 원문 공개 주소로 연결한다.

AI 라벨은 UI에서 AI를 식별한다. AI 아이콘을 시각적으로 알아보게 하여 투명성을 높이고, 설명 가능성 팝오버를 연다.

<a id="what-carbon-provides"></a>

## Carbon이 제공하는 것

AI 라벨에는 접근성 주석이 필요 없다. 하지만 Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

<a id="keyboard-interactions"></a>

### 키보드 상호작용

AI 라벨은 트리거 버튼이다. AI 라벨은 탭 순서에 있고 `Enter`나 `Space`로 실행한다. 실행하면 설명 가능성 팝오버가 열리고 닫히며, 포커스는 트리거에 남는다.

팝오버에 대화형 요소가 있으면 `Tab`을 눌러 팝오버의 첫 컴포넌트로 포커스를 옮긴다. 팝오버에 대화형이 아닌 글만 있거나 포커스가 팝오버의 마지막 컴포넌트에 있으면 `Tab`을 누를 때 팝오버가 닫히고 포커스가 페이지의 다음 탭 정지 위치로 옮겨 간다. 열린 팝오버에서 `Esc`를 누르면 팝오버가 닫히고 포커스가 트리거로 돌아간다.

![AI 라벨 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-accessibility-1.png)

<a id="input-interactions"></a>

#### 입력 상호작용

AI 라벨은 사용자 입력 안에 나타날 수 있으며, 이때 탭 정지 위치가 하나 더 생긴다. 예를 들어 텍스트 입력은 평소처럼 포커스를 받고(기존 값이 선택된다), 그다음 AI 라벨이 두 번째 탭 정지 위치가 된다. 사용자가 AI가 채운 기존 값을 (`Delete` 키로) 지우면 AI 라벨은 `revert` 아이콘으로 바뀐다. 이 아이콘을 실행하면 AI가 채운 값이 입력에 복원된다.

![AI 라벨 키보드 상호작용 예시](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-accessibility-3.png)

![되돌리기 버튼이 AI 라벨을 대신하지만, 키보드 탐색과 조작은 그 밖에는 비슷하다.](https://s3.us-south.cloud-object-storage.appdomain.cloud/cxp-prod-payload-cms/ai-label-accessibility-4.png)

<a id="development-considerations"></a>

## 개발 고려 사항

Carbon을 수정하거나 맞춤 컴포넌트를 만들 때는 다음 사항을 기억한다.

- 아이콘 버튼에는 `aria-label="AI - Show information"`이 있다.
- 버튼은 `aria-expanded`로 토글팁 표시 여부를 설정하고 `aria-controls`로 콘텐츠로의 탐색을 처리한다.
