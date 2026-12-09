# Carbon 전체 컴포넌트 이식

공식 Carbon Core UI 컴포넌트 41종과 필요한 하위 부품·상태·변형을 이식한다. 이 문서와 [대조 목록](component-parity.json)은 구현의 진행과 근거를 관리한다.

**현재 진행:** 공식 41종 중 완료 **41종**, 미완료 **0종**이다. 필요한 하위 부품과 공식 AI·Fluid 변형의 구현·검증을 포함한다.

고정 Svelte 대조 목록에서 범위에 포함한 공개 부품 204개도 모두 검증했다. 범위 밖 58개는 원본 참조 목록에 유지하며 이번 완료 집계에 포함하지 않는다.

## 기준과 완료 단위

- 동작과 공개 계약은 고정 `carbon-components-svelte` 0.113.1의 실제 소스·타입·내부 의존성을 확인한다. 외형은 고정 `@carbon/styles` 1.118.0과 [기초 규격](foundations.md)을 따른다. 온라인 문서의 새 API와 React에만 있는 API는 버전을 구분해 기록한다.
- 작업 범위는 공식 41종과 필요한 부품이다. 직접 import 외에도 문맥 제공·소비, 이름 있는 슬롯과 공식 조합에 필요한 요소를 포함한다. `SessionStorage`·`RelativeTime` 등 별도 편의 기능은 제외한다. JSON에는 원본 대조를 위해 공개 export 262개를 보존하고 `workScope`로 공식 컴포넌트(`core`), 직접·조합 의존(`dependency`), 범위 밖(`excluded`)을 구분한다. 제외는 기존 코드 삭제를 뜻하지 않는다. 함수·action·컨텍스트는 이를 소비하는 부품의 내부 의존성으로 확인한다.
- [공식 Core 목록](https://www.carbondesignsystem.com/building-blocks/core/components/overview/components)은 2026-10-28에 확인한 41종을 기준으로 한다. 로컬 문서 디렉터리 수나 Svelte export 개수는 완료 집계 단위가 아니다. AI label과 각 컴포넌트의 AI·Fluid 변형도 해당 공식 범주의 완료 판정에 포함한다. Svelte export 목록에 없다는 이유로 공식 범위를 제외하지 않는다.
- 한 부품의 완료는 공개 props·기본값·바인딩·이벤트·콘텐츠 슬롯·상태·네이티브 속성 전달, 키보드·포커스·접근성, 내부 의존 부품과 스타일·모션 분기까지 실제 Svelte 코드로 구현하고 검증한 상태다. Svelte 5에서는 같은 의미의 snippet과 콜백으로 이식한다.
- `Quantity`·`Dates`·`Time` 같은 업무 조합은 원본 공용 부품과 구분한다. 사용자 요청으로 유지하는 서비스 차이는 업무 래퍼에서 보존하고 공용 원본 API를 축소하지 않는다.
- 완료한 부품마다 문서와 JSON 목록을 함께 갱신한다. JSON의 `coreComponents`는 공식 41종 진행을, `components`의 상태는 고정 export별 구현·검증 상태를 나타낸다. 범위 안의 미완료 작업은 유지한다. 검증 기준은 [공통 기준](README.md#검증)을 따른다.

## 독립 검증

`npm run preview`로 실제 `src/lib/`를 사용하는 독립 화면을 연다. 주소는 `http://127.0.0.1:5178/scripts/component-preview.html?component=loading`이며 `component` 값은 예시 파일 이름에서 `Preview`를 뺀 이름이다. 예를 들어 `tree-view`는 `TreeViewPreview.svelte`에 대응한다.

검증 화면은 `src/lib/component-preview/`에 보관하며 원본과 함께 실행하는 비교 화면은 `scripts/component-reference/`에 분리한다. 서비스 라우트에서는 불러오지 않는다. 예시의 상태 조작, 기본·오류·비활성·긴 문구, 네 테마와 방향 선택을 반복 검증에 사용한다. 예시가 존재하는 것만으로 완료를 판정하지 않으며 실제 조작 결과는 해당 컴포넌트 문서에 기록한다. Storybook을 추가하지 않는다.

저장한 브라우저 조작은 `npm run test:browser -- <이름>`으로 반복한다. 이름을 생략하면 등록한 모든 검증을 순서대로 실행한다. 미리보기 서버가 먼저 실행되어 있어야 한다. 이 검증은 로그인이나 업무 데이터를 사용하지 않는다.

## 진행

공식 컴포넌트 단위로 완료 41종, 미완료 0종이다. TextArea·PasswordInput은 Text input에, ComboBox는 Dropdown에, TimePicker는 Date picker에 포함한다. Skeleton과 필요한 내부 부품을 별도 공식 컴포넌트로 중복 집계하지 않는다.

| 공식 컴포넌트      | 상태 | 검증한 범위                                                              |
| ------------------ | ---- | ------------------------------------------------------------------------ |
| Accordion          | 완료 | 구현·브라우저·통합 검증 완료                                             |
| AI label           | 완료 | 전체 API·7크기·설명·되돌리기·정적 배치 96조합 검증 완료                  |
| Breadcrumb         | 완료 | 전체 API·넘침 메뉴·좁은 화면 조합 검증 완료                              |
| Button             | 완료 | 본체 전체 API, ButtonSet·Skeleton·ActionSet·BadgeIndicator 구현·검증     |
| Checkbox           | 완료 | 전체 API·개별·그룹 AI 배치·설명·폼과 기존 선택 검증 완료                 |
| Code snippet       | 완료 | 구현·브라우저·통합 검증 완료                                             |
| Contained list     | 완료 | 구현·브라우저·서비스 연결 검증 완료                                      |
| Content switcher   | 완료 | 구현·브라우저·서비스 연결 검증 완료                                      |
| Data table         | 완료 | 전체 API·AI 네 범위·이전 slug·선택·확장·서비스 목록 검증 완료            |
| Date picker        | 완료 | 전체 날짜·시간 API·AI·기존 입력의 원본·브라우저·통합 검증 완료           |
| Dropdown           | 완료 | 전체 API·ListBox·ComboBox·AI·기존 배송 선택 검증 완료                    |
| File uploader      | 완료 | 전체 API·파일명 Tooltip·브라우저 검증 완료                               |
| Form               | 완료 | 전체 계약·기본/Fluid AI 아홉 입력·폼·복원·통합 검증 완료                 |
| Inline loading     | 완료 | 구현·브라우저·통합 검증 완료                                             |
| Link               | 완료 | 구현·브라우저·통합 검증 완료                                             |
| List               | 완료 | 구현·브라우저·통합 검증 완료                                             |
| Loading            | 완료 | 구현·브라우저·통합 검증 완료                                             |
| Menu               | 완료 | 전체 API·하위 부품·서비스 메뉴 연결 검증 완료                            |
| Menu buttons       | 완료 | 전체 API·하위 부품·서비스 메뉴 연결 검증 완료                            |
| Modal              | 완료 | 전체 API·AI 표면·설명·중첩·서비스 모달 검증 완료                         |
| Multiselect        | 완료 | 전체 API·그룹·가상화·폼·AI·Fluid·Skeleton·공통 회귀 검증 완료            |
| Number input       | 완료 | 전체 API·AI·되돌리기·기존 숫자 입력 검증 완료                            |
| Pagination         | 완료 | Main·Nav·Skeleton·원본 대조·브라우저·통합 검증 완료                      |
| Popover            | 완료 | 구현·브라우저·통합 검증 완료                                             |
| Progress bar       | 완료 | 구현·브라우저·통합 검증 완료                                             |
| Progress indicator | 완료 | 구현·브라우저·통합 검증 완료                                             |
| Radio button       | 완료 | 전체 API·개별·그룹 AI 배치·설명·폼과 기존 선택 검증 완료                 |
| Search             | 완료 | 구현·브라우저·서비스 연결 검증 완료                                      |
| Select             | 완료 | 전체 API·AI·되돌리기·네이티브 폼·기존 선택 검증 완료                     |
| Slider             | 완료 | 전체 API·범위·숨긴 입력 값 Tooltip·브라우저 검증 완료                    |
| Structured list    | 완료 | 구현·브라우저·통합 검증 완료                                             |
| Tabs               | 완료 | 전체 API·PageHeader·Box·Text·Heading·Section·Stack·기존 탭 검증 완료     |
| Tag                | 완료 | 전체 API·AI 표시·설명·서비스 필터 검증 완료                              |
| Text input         | 완료 | 전체 API·TextInput·TextArea AI·되돌리기·Fluid 도움말·기존 인증 검증 완료 |
| Tile               | 완료 | 전체 API·다섯 leaf AI·대비·선택·이동 아이콘 flag·서비스 선택 검증 완료   |
| Toggle             | 완료 | 구현·브라우저·통합 검증 완료                                             |
| Toggletip          | 완료 | 구현·브라우저·통합 검증 완료                                             |
| Tooltip            | 완료 | TooltipDefinition 전체 계약·브라우저 검증 완료                           |
| Tree view          | 완료 | 구현·브라우저·통합 검증 완료                                             |
| UI shell           | 완료 | 전체 공개 계약·공식 조합·브라우저·서비스 검증 완료                       |

공식 변형이나 필요한 조합 부품이 남아 있는 항목은 기본 기능의 검증 여부와 관계없이 미완료로 분류한다.

## 통합 검증

2026-10-29에 공식 41종과 필요한 부품·변형이 `npm run format`과 `npm run verify`의 전체 통합 검사를 통과했으며 CLI 오류·경고는 0개다. 실제 브라우저의 조작·표시 검증은 각 컴포넌트 문서와 `scripts/component-tests/`에서 확인한다. CLI 검사와 VSCode 확장 진단은 구분한다. 업무 데이터 저장·배포나 물리 기기·화면 낭독기 검증을 이 결과에 포함하지 않는다.

전체 완료는 공식 41종과 필요한 부품·변형의 구현·검증 및 해당 범위의 패키지 직접 사용과 호환 CSS 정리를 마친 상태다.
