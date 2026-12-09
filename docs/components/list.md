# OrderedList, UnorderedList, ListItem

관련 내용을 순서나 표식으로 묶는 기본 목록이다. 여러 열의 비교·선택은 StructuredList나 DataTable이 맡는다. 목록 안의 링크·입력은 각각의 네이티브 조작을 유지하며 목록 자체에 선택·키보드 이동 정책을 추가하지 않는다. 공통 규격은 [기초 규격](../foundations.md), 전체 진행은 [전체 이식](../component-parity.md)을 따른다.

## 원본과 공개 계약

2026-10-28 공식 [사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/list/guidelines), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/list/accessibility), [OrderedList API](https://svelte.carbondesignsystem.com/components/OrderedList.md), [UnorderedList API](https://svelte.carbondesignsystem.com/components/UnorderedList.md)를 확인했다. 공개 동작과 타입은 고정 Svelte 0.113.1의 세 소스·타입, 외형은 Styles 1.118.0의 `components/list/_list.scss`를 대조했다. ListItem은 별도 온라인 Markdown 대신 이 두 문서의 하위 항목 예시와 실제 소스를 확인했다.

| 부품          | 전체 계약                                                                                |
| ------------- | ---------------------------------------------------------------------------------------- |
| OrderedList   | `nested=false`, `native=false`, `expressive=false`, `children`과 네이티브 ol 속성·이벤트 |
| UnorderedList | `nested=false`, `expressive=false`, `children`과 네이티브 ul 속성·이벤트                 |
| ListItem      | `children`과 네이티브 li 속성·이벤트                                                     |

실행 코드는 Svelte 5와 Tailwind이며 원본 컴포넌트·CSS를 실행 의존성으로 사용하지 않는다. class·style·ARIA·data 속성과 원본 마우스 이벤트를 포함한 네이티브 콜백은 실제 ol·ul·li에 전달한다. OrderedList의 `start`·`reversed`·`type`과 ListItem의 `value`도 전달하며, 그 의미는 네이티브 번호 표시를 선택했을 때 브라우저가 처리한다.

## 번호, 중첩과 글자

기본 OrderedList는 직접 자식 ListItem의 CSS counter로 번호를 표시한다. native는 브라우저 decimal 표식을 사용한다. nested에서는 두 방식 모두 lower-latin 표식으로 전환한다. native가 꺼진 기본 counter는 네이티브 `start`·`reversed`·`value`에 따라 바뀌지 않는 고정 원본 동작을 유지한다.

UnorderedList는 기본 en dash, nested는 텍스트용 작은 사각 표식을 사용한다. 원본의 논리 방향 여백·표식 위치·중첩 항목 안쪽 여백을 기존 Carbon 간격 토큰에 연결했다. RTL에서도 시작 방향을 따른다. 긴 항목은 본문 영역에서 줄바꿈하고 임의로 자르지 않는다.

기본 글자는 body-01, expressive는 body-02다. 원본처럼 expressive 목록 아래의 모든 nested 목록에는 body-02가 적용되며, 자식의 expressive 기본값이 부모의 규칙을 취소하지 않는다. mixed ordered/unordered 중첩도 같은 규칙을 적용한다.

세 부품의 원본에는 Skeleton·disabled·별도 상태·모션 API가 없다. RecursiveList나 VirtualList를 조합한 기능은 각각의 공개 부품 범위에 남기며, 기본 목록 구현으로 완료 처리하지 않는다.

## 검증

`ListPreview.svelte`와 `npm run test:browser -- list`로 Chromium 390·768·1280px × white·g100을 확인했다. 기본·네이티브·중첩 전환, 표식과 counter·여백, expressive의 여러 단계 상속, start·reversed·li value, 동적 항목 추가·제거, 빈 목록, 클릭·마우스 전달을 검사했다. Tab은 목록 자체를 건너 내부 링크로 이동하고 Enter는 링크 목적지로 이동했다.

RTL, 강제 색상, 동작 줄이기와 마운트 전환에서도 표식·내용·링크 포커스를 확인했다. 가로 넘침과 런타임 오류는 없었고, 어두운 RTL 화면의 실제 캡처로 표식과 들여쓰기를 확인했다. 물리 기기와 화면 낭독기 실사용은 포함하지 않는다. 저장소 통합 결과는 전체 이식 기록에 남긴다.
