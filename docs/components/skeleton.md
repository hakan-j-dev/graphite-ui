# Skeleton

초기 콘텐츠의 구조를 미리 표시하는 공용 부품이다. `SkeletonText`, `SkeletonPlaceholder`, `SkeletonIcon`은 각각 텍스트 줄, 콘텐츠 영역, 아이콘 자리를 표현한다. 업무 데이터나 로딩 완료 시점은 호출부가 관리한다.

## 원본과 전체 계약

2026-10-28에 [Carbon Loading 패턴](https://www.carbondesignsystem.com/building-blocks/core/patterns/loading), [Svelte SkeletonText](https://svelte.carbondesignsystem.com/components/SkeletonText.md), [SkeletonPlaceholder](https://svelte.carbondesignsystem.com/components/SkeletonPlaceholder.md)를 확인했다. 고정 Svelte 0.113.1의 세 구현·타입·`css-length.js`와 Styles 1.118.0의 `skeleton-styles`, `skeleton`, `keyframes` 원본을 대조했다.

| 부품                  | 공개 계약과 동작                                                                                                                                                                              |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SkeletonText`        | `lines=3`, `heading=false`, `paragraph=false`, `width="100%"`. 한 줄은 p, 문단은 div와 여러 p를 렌더링한다. 문단의 너비는 원본의 세 값 반복 계산식으로 정하며 px와 상대 너비 분기를 보존한다. |
| `SkeletonPlaceholder` | `size`, `width`, `height`. 숫자는 px, 문자열은 CSS 길이로 전달한다. width와 height가 각각 size보다 우선하며 0도 유지한다. 기본 크기는 SCSS에서 생성한 전용 속성으로 제공한다.                 |
| `SkeletonIcon`        | 기본 size는 16이며 원본처럼 Placeholder를 감싼다. 16·20·24·32 외의 사용자 숫자와 width·height 덮어쓰기도 허용한다.                                                                            |

세 부품 모두 최상위 요소에 네이티브 속성·class·style·이벤트를 전달한다. 원본처럼 기본 `aria-hidden`을 제공하고 pointer-events를 제거하며 입력·탭 정지를 만들지 않는다. 모션은 기존 공용 `animateSkeleton`을 사용한다. 동작 줄이기 변경과 제거 시 애니메이션을 정리하고 고대비에서는 시스템 팔레트를 유지한다.

최신 온라인 Svelte 문서의 `ai`, `noMargin`은 고정 0.113.1에 없는 API다. 이번 고정판 구현에 포함됐다고 기록하지 않으며, [전체 이식](../component-parity.md)의 최신·AI 변형 대조에 남긴다.

## 검증

`SkeletonPreview.svelte`와 `npm run test:browser -- skeleton`으로 Chromium 390·768·1280px와 white·g100을 검증했다. 제목·문단 전환과 줄 수 변경, 픽셀·상대 너비 계산, 네이티브 속성·이벤트, 크기 우선순위·문자열·0, 아이콘 크기, 제거·재생성, 원본 모션 주기를 확인했다. RTL·강제 색상·동작 줄이기 전환과 복귀를 조작했고 가로 넘침과 브라우저 실행 오류는 없었다. 모바일 어두운 화면의 배치도 렌더링해 확인했다.

전체 저장소 검사 결과는 [진행 기록](../component-parity.md)을 따른다. 이 결과는 물리 기기·화면 낭독기·VSCode 확장 진단을 대신하지 않는다.
