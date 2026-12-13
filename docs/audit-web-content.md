# 콘텐츠·상태·피드백의 웹 기준 점검

2026-12-14. Carbon 공식 웹의 사용 지침·사양·접근성과 보관한 웹 문서를 확인했다. 아래 유지는 해당 조작 또는 규격에 한정한다. 웹에서 정하지 않은 속성 이름과 별칭은 적합성 판정의 근거로 쓰지 않았다.

## 수정

- [진행 막대](https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar/guidelines)는 RTL에서 라벨이 오른쪽, 값이 왼쪽이다. 고정된 왼쪽 자동 여백을 논리 방향 시작 여백으로 교체했다.
- [아코디언](https://www.carbondesignsystem.com/building-blocks/core/components/accordion/specifications#margin-right)의 여백은 뷰포트가 아닌 아코디언 너비를 사용한다. 420px부터 64px, 640px부터 25%를 적용했다. 640px에서 표와 본문이 달라 ‘640px 이상’이라는 본문을 적용했다.
- [포함 목록 사용](https://www.carbondesignsystem.com/building-blocks/core/components/contained-list/guidelines)과 [크기 표](https://www.carbondesignsystem.com/building-blocks/core/components/contained-list/specifications#size)에 따라 기본 행을 48px로 바꿨다. 페이지 XL은 머리글 48px와 행 64px, 펼침 목록은 머리글 32px와 행 48px이다. 구조 표의 포괄적 설명보다 변형별 크기 표와 사용 지침을 적용했다.
- [데이터 표 사용](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)은 밀도 요구가 없을 때 md 40px을 기본으로 명시한다. 표·스켈레톤·가상화·행 높이 메뉴에 적용했다. 48px은 lg다. [도구 막대 사양](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/specifications#toolbar)은 24·32·48px을 기재한다. 사용 지침의 두 크기 설명과 행 높이 일치 지침이 충돌하며 md 조합은 미확인이다. md에는 별도 변형을 추가하지 않았다. xs부터 xl까지 행과 도구 막대의 실제 조합은 24/24, 32/32, 40/48, 48/48, 64/48px이다.
- [구조화 목록](https://www.carbondesignsystem.com/building-blocks/core/components/structured-list/guidelines)은 선택형에서 한 행만 허용하고 맞붙임을 제외한다. 복수 선택과 배열값을 제거했다. 폼 초기화 시 라디오와 바인딩이 어긋나던 동작도 수정했다. 초기화 구현 방법은 웹 미규정이다.
- [행동형 알림](https://www.carbondesignsystem.com/building-blocks/core/components/notification/accessibility)은 행동으로 포커스를 옮기고 내부에서 순환한다. 포커스 생략 옵션과 역할별 예외를 제거했다. [안내형](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines#callout)은 정보·경고와 관련 링크만 제공하며 성공·오류와 자체 행동 버튼을 제외했다.
- [모달](https://www.carbondesignsystem.com/building-blocks/core/components/modal/specifications#button-structure)은 일반 버튼 1·2·3개의 폭이 각각 50·50·25%다. 웹 미규정인 4개 이상에만 적용하던 좁은 화면의 순서·색·세로 배치 예외를 제거했다. 진행형의 분리 배치는 자동 판별하지 않는다.
- [태그](https://www.carbondesignsystem.com/building-blocks/core/components/tag/guidelines)는 작은 크기에서 장식 아이콘을 생략하라는 권고를 적용했다. 선택형도 18·24·32px을 제공한다.
- [AI 라벨](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/accessibility)은 키보드와 포커스 콜백이 있어도 Escape로 닫고 트리거로 돌아가며 Tab으로 영역을 벗어나면 닫힌다. [되돌리기](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/guidelines)도 일반 클릭 콜백에 가려지지 않도록 수정했다.
- [코드 조각](https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet/guidelines)은 복사 성공의 기본 문구를 웹의 ‘Copied to clipboard’로 맞췄다.

## 유지와 미확인

- [목록](https://www.carbondesignsystem.com/building-blocks/core/components/list/accessibility)은 정적 항목을 Tab 순서에서 제외한다.
- [로딩](https://www.carbondesignsystem.com/building-blocks/core/components/loading/accessibility)과 [인라인 로딩](https://www.carbondesignsystem.com/building-blocks/core/components/inline-loading/accessibility)의 작업 상태 안내를 유지했다. [스켈레톤](https://www.carbondesignsystem.com/building-blocks/core/patterns/loading)의 줄별 반복 너비 계산은 웹 미규정이다.
- [진행 표시기](https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator/guidelines)의 좌우 이동을 유지했다. 동적 삽입 순서에 대한 규칙은 미확인이다.
- [타일](https://www.carbondesignsystem.com/building-blocks/core/components/tile/guidelines)은 기존과 기능 플래그의 두 시각 변형을 명시한다. 선택 체크 표시와 체크박스를 모두 지원한다.
- [트리](https://www.carbondesignsystem.com/building-blocks/core/components/tree-view/guidelines)의 단일 탭 진입과 방향키 탐색을 유지했다.
- [상태 표시](https://www.carbondesignsystem.com/building-blocks/core/patterns/status-indicators)는 모양·색·이름을 함께 제공한다. 압축형 툴팁의 좌표 계산은 패턴에서 확인하지 못했다.
- [Core 목록](https://www.carbondesignsystem.com/building-blocks/core/components/overview/components)에 ActionSheet의 별도 웹 규격이 없어 웹 일치 여부는 미확인이다.
