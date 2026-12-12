# Carbon 기초 규격

Carbon v11에서 제공하는 기초와 패키지의 공통 계약을 설명한다. 원본 규격의 전체 범위는 [Carbon 참고 문서](../references/docs/foundations/README.md)에 있다. 이관할 컴포넌트는 Carbon 원본의 유효한 역할과 척도에서 선택한다. 업무별 역할과 크기 선택은 소비자가 정한다.

## 원본과 연결

원본은 [참고 환경](../references/carbon-reference/README.md)에 고정한다. 생성 결과는 [색상](../src/styles/colors.css), [글자](../src/styles/type.css), [간격과 그리드](../src/styles/foundations.css)이며 모션 계약도 같은 생성 명령으로 갱신한다. 소비자는 공개 `theme.css` 또는 `styles.css`를 사용한다.

### 상태 표시의 글자와 색상

2026-10-26에 고정한 `@carbon/styles` 1.118.0의 ShapeIndicator와 상태 토큰을 대조했다. 원본은 기본 12px(`helper-text-01`)와 선택 14px(`body-compact-01`) 모두 `line-height: unset`을 적용한다. SCSS를 읽어 `type-shape-indicator-12`와 `type-shape-indicator-14`를 생성하며 공통 글자 역할은 바꾸지 않는다. 모양 16px, 모양과 이름 사이 `spacing-03`, 글자 `text-secondary`도 원본을 따른다. 호출자가 표시 크기를 선택한다.

모양의 아홉 `status-*` 토큰은 원본 IconIndicator SCSS의 테마 연결과 `@carbon/themes` 11.84.0의 `statusTokens`에서 생성한다. 주황·노랑의 윤곽 색은 어두운 테마에서 같은 채움 색으로 연결되는 원본 규칙을 유지한다. 알림의 `support-*` 색이나 직접 색상 값으로 대체하지 않는다. 종류와 모양의 연결은 [StatusIndicator](components/status-indicator.md), 업무값의 연결은 업무 문서가 정한다.

compact의 DefinitionTooltip은 원본 button reset을 별도 `type-definition-term`으로 제공한다. Popover의 간격과 화살표 치수는 같은 SCSS에서 생성하며 화면에서 재정의하지 않는다.

## 앱 쉘의 원본 글자 규격

앱 쉘은 고정한 `@carbon/styles`의 부품별 SCSS와 reset을 읽어 필요한 글자 유틸리티를 생성한다. `type-ui-shell-label`과 `type-ui-shell-label-regular`는 이름·접두어, `type-ui-shell-text`는 부모의 굵기를 유지하는 메뉴 문구, `type-ui-shell-action`은 공통 IconButton 위의 전역 행동, `type-ui-shell-menu`는 네이티브 햄버거 버튼에 대응한다. 원본의 행간·자간과 상속 관계를 유지하며 접이식 메뉴 아래의 일반·현재 링크 굵기는 해당 부품의 부모 상태에서 정한다. 공개 헤더 탐색 링크의 별도 행간은 `type-ui-shell-nav-item`, 검색 결과·설명·강조와 패널 제목은 각각의 고유 역할로 생성한다. 메뉴 너비·그림자·현재 항목 표시, 검색의 치수·모션과 패널 링크의 여백·구분선도 해당 고정 원본에서 추출한다.

이 유틸리티는 공통 `type-*` 역할이나 Carbon 토큰을 덮어쓰지 않는다. 원본 파일 경로와 추출 결과는 참고 환경 JSON의 `typography.components`에 남긴다. 숨김 mixin과 Popover 그림자는 같은 원본에서 `componentStyles`로 추출하며 생성 CSS의 유틸리티와 컴포넌트 속성으로 연결한다. 원본과의 차이와 적용 범위는 [앱 쉘 점검](components/ui-shell-audit.md)에 있다. 글꼴 계열은 이미 연결한 현재 기초를 사용한다.

AI 장식의 글자·그라데이션·표면과 배치 보정도 고정 원본에서 생성한다. AILabel, 선택 컨트롤, 텍스트 입력, 타일과 표의 장식 상태는 같은 기초 토큰을 소비하며, 컴포넌트별 고유 계산은 참고 환경의 추출 모듈에서 확인한다. 생성값을 소비하는 컴포넌트에서 기초 역할을 다시 정의하지 않는다.

## 간격과 2x 그리드

2026-10-28 전체 원본 이식에서 공통 그리드와 별개인 부품 고유 규격을 확인했다. Accordion 콘텐츠의 원본 480·640px 전환은 원본 SCSS에서 `accordion-content-medium`·`accordion-content-wide` 변형으로 생성한다. 화면의 mobile·tablet·desktop 구분이나 그리드 전환점은 바꾸지 않는다. TreeView의 `type-tree-node-label`과 Loading의 `type-loading-small`, 회전·종료 시간과 곡선도 원본에서 추출한다. NumberInput·TextArea·Breadcrumb·Slider·StructuredList의 고유 치수와 ProgressBar의 진행률 미정 상태의 모션도 같은 방식으로 추출한다. ProgressIndicator의 라벨 행간과 FormLabel의 별도 행간은 각각 `type-progress-indicator-label`·`type-form-label`로 생성하며 공통 글자 역할을 바꾸지 않는다. FormGroup의 Svelte 전용 메시지와 Fluid label 위치도 고정 Svelte CSS에서 추출한다. Tabs·FileUploader·Portal의 고유 치수와 이전 Tooltip 트리거의 `type-tooltip-content-trigger`·`type-tooltip-icon-trigger`도 같은 원본 추출 경계를 따른다. ContainedList의 인접 행 구분선 겹침, DataTable의 고정 헤더 높이와 정렬 버튼 글자·모션, DatePicker의 입력·달력·Fluid 위치와 TimePicker의 고유 너비도 고정 SCSS에서 추출한다. Box의 공개 표시 조건과 PageHeader Grid의 최대 너비 전환도 고정 Svelte CSS에서 각 부품의 변형으로 생성한다. Text의 명시 글꼴 계열·굵기·기울임과 성공 색도 같은 원본 추출 경계를 따른다. 생성값의 출처와 형식은 참고 환경 검사에서 확인하며 소비하는 코드에서 재정의하지 않는다. 원본이 제공하는 선택적 Link·Button 색상과 Popover 위치 속성은 `initial`로 선언해 테마 fallback을 유지한다. 호출자는 여기에 Carbon 색상 토큰을 전달할 수 있으며, 고정된 기초 토큰과 원본 치수의 재정의는 계속 금지한다.

간격은 생성한 Carbon spacing·fluid spacing 토큰을 사용한다. 조합별 간격은 해당 컴포넌트의 규격과 [입력 흐름](patterns.md)에 따라 선택한다.

### 컴포넌트 배치 간격

2026-10-25에 [Carbon Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms)의 독립 폼과 컨테이너 안의 폼 간격을 확인했다. 일반 콘텐츠는 Carbon 간격 토큰을 쓰고, 여러 입력을 쌓는 컨테이너는 `data-form-spacing`으로 문맥을 명시한다. 같은 파일 이름이나 특정 화면의 현재 마크업에 의존하지 않는 공통 규칙이다.

| 값           | 입력 사이 간격                            | 선택하는 문맥                              |
| ------------ | ----------------------------------------- | ------------------------------------------ |
| `standalone` | `spacing-07`                              | 전용 페이지의 일반 폼                      |
| `contained`  | `spacing-06`                              | 대화상자와 패널 안의 폼                    |
| `compact`    | `spacing-05`                              | 더 좁은 컨테이너와 이 밀도를 채택한 로그인 |
| `fluid`      | 0                                         | Fluid 입력을 붙여 배치할 때만 선택         |
| `inherit`    | 가장 가까운 폼의 선택, 없으면 `contained` | 주소처럼 여러 폼에서 쓰는 내부 입력 조합   |

소비자는 표의 폼 문맥에 맞춰 입력 그룹 간격을 연결한다. 입력 순서와 업무 의미는 소비자에서 정한다.

### 화면 구간과 반응형 전환

2026-10-24 사용자 결정으로 화면 너비를 다음 세 구간으로 구분한다. 이름은 기기 종류를 감지한 결과가 아니라 현재 브라우저 화면 너비를 뜻한다.

| 구간     | 화면 너비               | Tailwind 별칭 | 대표 검증 너비 |
| -------- | ----------------------- | ------------- | -------------- |
| 모바일   | 672px 미만              | `mobile:`     | 390px          |
| 태블릿   | 672px 이상, 1056px 미만 | `tablet:`     | 768px          |
| 데스크탑 | 1056px 이상             | `desktop:`    | 1280px         |

모든 화면 변경은 세 구간의 대표 너비에서 표시와 조작을 각각 확인한다. 구간별 상호작용의 설계는 [화면 구간별 상호작용](patterns.md#화면-구간별-상호작용), 추가 경계 검사는 [검증 기준](README.md#검증)을 따른다.

- 별칭은 [theme.css](../src/styles/theme.css) 한곳에서 Carbon `md`·`lg`에 연결한다. 태블릿 이상은 `md:`, 데스크탑 이상은 `lg:`를 사용한다. 넓은 화면의 그리드·목차처럼 별도 단계가 필요한 경우에도 원본 `xlg`·`max` 전환점만 사용한다.
- `sm`은 극히 좁은 화면의 보정이 필요한 예외적인 경우에만 검토한다. 일반적인 모바일·태블릿·데스크탑 구분에 새 경계로 사용하지 않는다.
- 컴포넌트의 형태·표시·열 수를 너비에 따라 바꿀 때는 지정된 Tailwind 변형을 사용한다. 개별 컴포넌트에 직접 미디어 쿼리, 임의 너비 변형이나 별도의 반응형 별칭을 추가하지 않는다.
- 컴포넌트가 놓인 칸을 기준으로 한 컨테이너 쿼리와 `clientWidth` 등의 개별 너비 분기는 사용하지 않는다. 같은 화면 너비에서는 왼쪽 메뉴나 주변 콘텐츠 때문에 칸이 좁아졌다는 이유로 버튼·입력·선택지의 형태를 다시 바꾸지 않는다. 열 수가 달라지는 `auto-fit`·`auto-fill` 대신 구간별 열 수를 정한다.
- JavaScript에서 메뉴 상태나 네이티브 옵션을 동기화해야 할 때도 원본의 같은 화면 경계를 이상(`>=`)·미만(`<`)으로 비교한다. 다른 너비로 계산하거나 별도의 경계를 추가하지 않는다. 자동 검사는 원본에서 경계를 읽으며 이 수치표를 검사기에 복제하지 않는다.
- 콘텐츠의 자연스러운 줄바꿈·가로 스크롤, 툴팁 위치와 긴 글자 높이의 측정은 형태를 바꾸는 반응형 분기와 구분한다. 모션 줄이기·기기 테마·호버 가능 여부의 조건은 그대로 유지한다.

상시 왼쪽 메뉴는 데스크탑에서 본문 옆에 자리를 만든다. 모바일·태블릿에서는 접힌 채 시작하고 열 때 본문 위에 겹친다. 메뉴 너비는 256px다.

## 조작의 너비와 배치 문맥

2026-10-26 사용자 승인으로 버튼과 텍스트 콘텐츠 스위처는 배치 문맥에 따라 너비를 정한다. 같은 날 Carbon v11의 [Button](https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines)의 유동 너비와 관련 버튼 묶음, [Content switcher](https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher/guidelines)의 내용 기준·그리드 기준 너비를 직접 확인했다. 원본이 허용하는 선택지 중 아래 사용 기준을 패키지의 `layout` API로 제공한다. 컴포넌트 스타일의 고정 원본은 각 컴포넌트 문서에서 구분한다.

| 문맥        | 선택 기준                                               | 너비 동작                                            |
| ----------- | ------------------------------------------------------- | ---------------------------------------------------- |
| `block`     | 폼·카드·섹션에서 행동이나 내용 전환이 전용 행을 사용    | 관련 콘텐츠 영역의 양 끝에 맞춰 배정받은 영역을 채움 |
| `inline`    | 제목·입력 옆이나 툴바에서 다른 내용·조작과 한 줄을 공유 | 실제 글자·아이콘과 원본 여백에 필요한 너비를 사용    |
| 아이콘 전용 | 글자 없이 아이콘으로 실행하거나 보기 전환               | 크기별 정사각형 규격을 유지                          |

문맥은 배치의 목적을 뜻한다. 좁은 화면에서 인라인 조작이 자연스럽게 다음 줄로 내려가도 전용 행으로 바꾸지 않는다. 버튼 이름·강조 종류·글자 수·처리 중 상태로 문맥을 선택하지 않는다. 화면 전환은 기존 [화면 구간 기준](#화면-구간과-반응형-전환)을 따른다.

부모 조합은 기존 그리드에서 콘텐츠 영역을 배정하고, 조작은 그 안에서 위 문맥에 맞춰 동작한다. 전용 행은 폼이면 입력 영역, 카드면 카드 안쪽 영역에 맞춘다. 화면 전체 너비로 일괄 확장하거나 버튼마다 새 픽셀 너비를 지정하지 않는다. 원본 컴포넌트가 별도 영역을 정하는 경우에는 그 조합이 영역을 배정한다. 예를 들어 [Modal](components/modal.md)은 원본의 단일 버튼 영역을 오른쪽 절반에 둔다.

- 글자 버튼 하나는 `layout`을 명시한다. 관련된 글자 버튼 여러 개는 `ButtonGroup`의 `layout`을 정하고 자식 버튼은 각 칸을 채운다. 전용 행에서는 전체 영역을 균등하게 나누고, 인라인 묶음에서는 가장 긴 버튼에 필요한 너비에 맞춰 같은 너비를 쓴다. 아이콘 전용 버튼은 이 묶음에 넣지 않는다.
- 텍스트 콘텐츠 스위처도 `layout`을 명시한다. 전체 묶음이 배정된 영역을 채우거나 내용 너비를 쓰고, 내부 항목은 항상 같은 너비로 나눈다. 내부 항목의 경계까지 페이지 그리드 선에 맞출 필요는 없다.
- 버튼의 긴 문구는 줄바꿈으로 높이를 늘리고, 스위처의 긴 문구는 원본의 말줄임과 전체 이름 표시를 따른다. 선택지의 문구를 줄이거나 아이콘으로 바꾸어 너비 문제를 숨기지 않는다.
- 호출자는 `class`·`style`·부모 선택자로 조작의 너비·최소/최대 너비·flex 배분을 덮어쓰지 않는다. 그리드 영역 배정은 부모가 맡고 내부 아이콘의 규격은 컴포넌트가 맡는다.

로그인·비밀번호 저장·빈 상태의 행동과 목록 페이지 이동은 전용 행이다. 페이지 제목의 등록·저장 행동, 제목 옆 주문 유형·계정 상태 스위처, 표 툴바와 주소 검색은 인라인 조작이다. 주문 등록 상단의 좌우 행동 배치는 유지하며 화면 너비에 따라 역할을 다시 분류하지 않는다.

`ui/component-width`와 `check:component-width`는 같은 엔진으로 문맥 누락·유효하지 않은 값, 묶음 자식의 별도 문맥, 아이콘의 확장, 정적으로 확인되는 너비 덮어쓰기를 검사한다. import 별칭과 조건부 클래스·변수, 인라인 스타일, 공통 CSS와 부모 선택자도 확인한다. 배치 목적 자체를 자동 추론하지 않으며 런타임에만 만들어지는 클래스와 일반 프로그램의 모든 실행 경로를 증명하지 않는다. 실제 균등 너비·영역 정렬·넘침·포커스·로딩 중 크기는 [브라우저 검증](README.md#검증)에서 확인한다.

검증(2026-10-26): 실제 공통 컴포넌트와 페이지·인증·주문·계정 소스를 사용하는 독립 미리보기에서 밝은·어두운 테마의 390·768·1280px를 확인했다. 전용 행과 입력 영역의 양 끝, 묶음의 같은 너비, 인라인 내용 너비, 긴 한글·영문·공백 포함 문구, 스위처의 전체 이름 표시, 아이콘 정사각형과 로딩 중 너비 유지를 측정했다. 클릭·자동/수동 키보드 전환, 비활성, 로딩 중 Enter 중복 실행 차단, 모달 한 개·두 개 버튼의 원본 영역·높이와 닫기·포커스 복귀를 확인했다. 목록의 검색·빈 상태 행동과 검색 입력 포커스 복귀, 인증 폼의 빈 값 오류, 오류 화면의 같은 너비와 키보드 이동도 세 너비에서 확인했다. 320·671·672·1055·1056px의 긴 문구에서 문서 전체 가로 넘침과 버튼 내부 가로 넘침이 없었다. 목록 예시 데이터와 조회 주소 이동 대체를 사용한 UI 검증이며 실제 인증·계정 변경·주문 저장 API, 물리 기기와 화면 낭독기 검증은 포함하지 않는다.

## 모션과 접근성

- 모션의 시간과 곡선은 `@carbon/motion`에서 선택한다. 현재 앱의 연결 함수가 모든 이식 컴포넌트의 구현 수단으로 고정된 것은 아니다. 운영체제의 동작 줄이기를 따른다.
- 키보드 조작과 행간·자간 변경에서도 읽기와 입력이 가능해야 한다. 실제 조작과 화면 확인은 [검증 기준](README.md#검증)에 따른다.

## 색상과 테마

`data-theme`으로 white, g10, g90, g100을 선택한다. `data-layer` 1·2·3은 원본 레이어 토큰을 연결한다. 테마 저장·기기 설정 선택과 업무별 색상 역할은 소비자가 관리하며 원본 토큰을 재정의하지 않는다.

상태 표시·콘텐츠 전환·알림의 컴포넌트 색상도 고정한 `@carbon/themes`의 원본 component token에서 네 테마별로 생성한다. 토스트 그림자는 고정한 알림 SCSS, 경고 아이콘의 세부 도형 색은 원본 `@carbon/colors`에서 추출한다. 생성 절차는 기존 기초 토큰을 덮어쓰거나 비슷한 색으로 대체하지 않는다.

## 스크롤바

`scrollbar-explicit`은 네이티브 스크롤바의 치수와 색을 Carbon spacing·border·icon 토큰에 연결한다. `--cf-scrollbar-track`으로 트랙의 역할을 선택할 수 있다. `overflow-*-auto` 또는 `overflow-*-scroll`의 선택과 스크롤 영역의 업무 의미는 소비자가 정한다. 해당 스타일을 지원하지 않는 환경은 브라우저 기본 스크롤바를 유지한다.

## 기초 규격의 독립 대조

[실행 코드](../scripts/component-reference/foundations/check.mjs)는 소비 앱이나 실행 중인 미리보기 서버에 연결하지 않는다. IBM의 실제 SCSS와 배포한 Graphite CSS를 서로 다른 Chromium 문서에서 비교한다. [고정 참고 환경](../references/carbon-reference/README.md)과 패키지 의존성을 설치한 뒤 저장소 루트에서 실행한다. 기존 Carbon 비교 환경이 준비돼 있으면 첫 명령을 생략한다.

```sh
npm install --prefix output/playwright/carbon-table --no-save --ignore-scripts --no-fund --no-audit @carbon/react@1.118.0 @carbon/icons-react@11.91.0 react@19.2.0 react-dom@19.2.0 esbuild@0.25.12 sass@1.109.0
npm --prefix references/carbon-reference run check:tokens
node scripts/component-reference/foundations/generate-icons.mjs --check
npm run build
node scripts/component-reference/foundations/check.mjs
```

2026-12-13 측정 결과는 `output/playwright/foundations/`의 `summary.json`과 조건별 원자료에 남겼다. `differences.json`에는 기본 글꼴과 본문 초기화의 차이도 포함한다.

| 검사 대상 | 확인 범위와 결과                                                                                                                                                                                                                  | 구분할 조건                                                                                                                                   |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 색상      | white·g10·g90·g100 × 각 3개 레이어 × 공통 32개와 레이어별 15개 역할. 두 소비 경로의 계산된 글자색·배경색·경계색·아이콘 채움색 1,128개 일치                                                                                        | 실제 CSS 속성에 토큰을 사용했다. 모든 컴포넌트 상태에서 합성한 색상은 별도 검사한다.                                                          |
| 글자      | `theme.css`로 생성한 58종과 `styles.css`에 실린 41종을 각 15개 폭에서 비교했다. 390·768·1280px와 42·66·82·99rem의 직전·경계·직후에서 크기·굵기·행간·자간이 일치했다. 공통 sans 지정 시 글꼴 계열과 한글·영문 표본 폭도 일치했다.  | 사전 빌드에는 유동 글자 11종과 heading 04~07, legal 01~02의 개별 클래스가 없다. 기본값과 공통 조건을 분리한다.                                |
| 모션      | 원본 11.55.0과 패키지 11.54.0의 시간 6개·곡선 6개, 패널 토큰, 메뉴 진입·퇴장과 알림의 펼침·접힘을 확인했다. 일반·동작 줄이기에서 시간과 완료 상태가 일치했다.                                                                     | Svelte 보간 함수는 브라우저의 베지어 곡선에서 6개 지점을 확인했다. 중간 방향 전환과 개별 부품의 모션은 별도 검사한다.                         |
| 아이콘    | Svelte 공개 이름 2,781개의 JS·타입 경로를 확인했다. IBM과 파일명이 같은 2,636종에서 크기별 도형이 있는 70종과 기준용 Add·Close·Switcher를 16·20·24·32px로 비교했다. 292개 조합의 SVG를 기본 배율로 그렸을 때 픽셀 차이는 0개였다. | 도형 속성이나 좌표계가 달라도 픽셀이 같은 38개 조합은 유지했다. 나머지 아이콘, 개별 부품의 색상·위치·클리핑, 다른 브라우저·배율은 미확인이다. |

### 글꼴과 행간

[IBM type SCSS](../references/carbon-reference/node_modules/@carbon/type/scss/_styles.scss)와 [배포 CSS](../references/carbon-reference/node_modules/@carbon/styles/css/styles.css)는 `@carbon/type` 11.70.0의 JS와 고정 행간 3개가 달랐다. `expressive-heading-01`은 JS에서 17.5px, 실제 CSS에서 20px였다. `heading-07`과 `productive-heading-07`은 JS에서 64.746px, 실제 CSS에서 64.26px였다. [생성기](../references/carbon-reference/export-tokens.mjs)는 고정 행간을 배포 CSS에서 읽는다. 2026-12-13에 확인한 [웹 Type sets](https://www.carbondesignsystem.com/building-blocks/foundations/typography/type-sets)에 따라 [CSS 생성기](../references/carbon-reference/runtime-css.mjs)는 `heading-06`과 `heading-07` 및 같은 역할의 `productive` 별칭에 각각 50/42, 64/54를 적용한다. 배포 CSS는 기본 배율에서 각각 50.358px, 64.26px이다. 웹 문서가 지정한 `helper-text-01`과 `helper-text-02`는 부모 굵기와 관계없이 Regular(400)로 생성한다. 고정 JS 원본에는 두 역할의 굵기가 없다. 유동 보간은 기존 JS를 사용한다. [테스트](../references/carbon-reference/tests/reference.test.mjs)는 행간과 대체 글꼴이 다른 원본을 구분한다.

[원본 글꼴 목록](../references/carbon-reference/node_modules/@carbon/type/scss/_font-family.scss)은 IBM Plex Mono·Serif 다음 순서에 `system-ui`를 둔다. JS는 Menlo·Georgia를 둬서 코드와 인용 6종의 표본 폭이 달랐다. 이제 두 계열은 원본 CSS에서 읽는다. 기존 소비자의 `--font-family-sans` 설정은 유지한다.

기본 sans는 IBM Plex Sans를 첫 후보로 지정하고 앱에서 `--font-family-sans`를 바꿀 수 있다. 이전 측정에서는 Graphite의 첫 후보가 Arial이었다. 역할을 지정하지 않은 본문은 기본 16px에서 행간이 각각 16px, 24px다. `body-01`은 두 구현 모두 행간 20px다. 기본값의 차이는 그대로 기록한다. 공통 조건은 양쪽에 `system-ui, sans-serif`를 지정했다. 이 측정은 원본 SCSS의 reset·theme·layer·글자 규칙을 사용한다. IBM의 원격 웹폰트를 불러오지 않는다. 같은 CSS를 선언해도 한쪽에만 실제 웹폰트가 로드되면 글자 폭이 다를 수 있다. 특정 소비자 글꼴의 설치나 실제 표시를 보증하지 않는다. `text-rendering`과 `-webkit-font-smoothing`은 계산값을 비교했다. Firefox 전용 속성은 미확인이다. Svelte 0.113.1의 흰색 CSS에 같은 이름으로 존재하는 34개 글자 역할은 별도 참고 자료로 `svelte.json`에 기록했다.

### 아이콘 원본과 갱신

[아이콘 생성기](../scripts/component-reference/foundations/generate-icons.mjs)는 Apache-2.0인 `@carbon/icons-react` 11.91.0의 `lib/<이름>.js`에서 [측정한 크기](../scripts/component-reference/foundations/icon-sizes.json)의 도형만 추출한다. [라이선스](../LICENSE)와 IBM 저작권 표기를 유지한다. 생성물은 `src/lib/icons/`에 둔다. 원본을 변경할 때 `--check` 없이 생성기를 실행하고 빌드와 비교를 반복한다. 소비자에게 React 의존성을 추가하지 않는다.

- `original-icons.json`은 `carbon-icons-svelte` 13.16.0과 IBM을 비교한다. 픽셀이 다른 44종 55개 조합은 16px 40개, 20px 9개, 24px 6개다. 16배 확대 시 45개는 한쪽이 완전히 차고 다른 쪽이 완전히 빈 픽셀이 있었다. 10개는 가장자리에서만 차이를 관찰했다. 그 차이의 원인이 안티앨리어싱뿐인지는 미확인이다.
- `icons.json`은 같은 조건으로 Graphite 공개 경로를 검사한다. 교체한 55개 조합은 SVG 좌표계·도형·속성까지 일치했다. 내부에서 쓰는 정렬·경고·알림·검색 아이콘도 해당 크기만 연결했다. 예를 들어 구조화 목록의 ArrowUp은 16px, 데이터 테이블은 20px로 서로 다르다.
- [공통 SVG](../src/lib/icons/CarbonGlyph.svelte)는 크기와 제목 바인딩, 접근성, SVG 속성을 유지한다. 사용자 지정 `viewBox`와 나머지 크기는 기존 Svelte에 맡긴다. 공개 경로는 `graphite-ui/icons/<이름>.js`다. 작업본 복사본에서 `npm pack --ignore-scripts`로 비교했다. 새 Svelte·선언 파일 90개와 관련 import를 기존 방식으로 돌린 대조군은 760,369바이트였다. 같은 시점의 전체 패키지는 777,740바이트로 압축 17,371바이트, 압축 해제 후 60,067바이트 늘었다. `package-size.json`은 이 시점의 기록이다. 소비 앱의 전송량은 미측정이다.
