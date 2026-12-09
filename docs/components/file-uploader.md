# FileUploader

2026-10-28에 [공식 사용 지침](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/guidelines), [규격](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/specifications), [접근성](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/accessibility)과 [Svelte 문서](https://svelte.carbondesignsystem.com/components/FileUploader.md)를 직접 확인했다. 공개 계약은 고정 `carbon-components-svelte` **0.113.1**의 FileUploader 계열 여섯 부품과 `filter-incoming-files`, `format-file-size`, `sync-input-files` 원본을 기준으로 한다. 외형은 `@carbon/styles` **1.118.0**의 FileUploader·Button·Form·Loading 규칙을 적용하며, 파일 크기 표시와 고정판 아이콘 버튼 툴팁은 Svelte 전용 CSS를 함께 확인했다.

파일 선택과 드롭을 통해 업로드할 목록을 관리하는 부품이다. 실제 네트워크 업로드는 호출자가 수행하고 `status` 또는 파일별 상태 함수로 진행·완료·오류를 표현한다. 허용 형식과 크기는 설명에 적고 삭제 버튼의 설명에는 해당 파일명을 포함한다. 공통 규격과 입력 배치는 [기초](../foundations.md)와 [패턴](../patterns.md)을 따른다.

## 공개 구현과 계약

여섯 공개 구현은 `ui/Filename.svelte`, `FileUploader.svelte`, `FileUploaderButton.svelte`, `FileUploaderDropContainer.svelte`, `FileUploaderItem.svelte`, `FileUploaderSkeleton.svelte`다. 행 마크업은 내부 `FileUploaderRow.svelte`, 검증·표시·입력 동기화와 클래스 조합은 `file-uploader.ts`에 둔다. 기존 Carbon Svelte 구현이나 CSS를 실행 의존성으로 사용하지 않는다.

| 부품                      | 공개 계약                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| FileUploader              | `status="uploading"`, `fileStatus`, `fileInvalid`, `fileErrorSubject`, `fileErrorBody`, `fileSize=false`, `disabled=false`, `accept=[]`, `maxFileSize`, 바인딩 가능한 `files=[]`, `multiple=false`, `preventDuplicate=false`, `orderFiles="append"`, `clearFiles()`. `labelTitle=""`, `labelDescription=""`, `buttonLabel=""`, `kind="primary"`, `size="small"`, `iconDescription`, `name=""`, 바인딩 가능한 입력 `ref=null`. 제목·설명 슬롯은 `labelTitleChildren`·`labelDescriptionChildren` snippet으로 제공한다. 나머지 네이티브 속성은 바깥 `div`로 전달한다. |
| FileUploaderButton        | `accept=[]`, 바인딩 가능한 `files=[]`, `multiple=false`, `maxFileSize`, `preventDuplicate=false`, `disabled=false`, `disableLabelChanges=false`, `kind="primary"`, `size="small"`, 바인딩 가능한 `labelText="Add file"`, 자동 `id`, `name=""`, 바인딩 가능한 입력 `ref=null`. `icon`, `iconDescription`, `tooltipAlignment="center"`, `tooltipPosition="bottom"`, `hideTooltip=false`와 `labelChildren` snippet을 제공한다. 나머지 네이티브 속성은 숨긴 `input`에 전달한다.                                                                                        |
| FileUploaderDropContainer | `accept=[]`, 바인딩 가능한 `files=[]`, `multiple=false`, `maxFileSize`, `preventDuplicate=false`, `validateFiles=(files)=>files`, `labelText="Add file"`, `role="button"`, `disabled=false`, `tabindex="0"`, 자동 입력 `id`, `name=""`, 바인딩 가능한 입력 `ref=null`와 `labelChildren` snippet. 나머지 네이티브 속성은 바깥 `div`로 전달한다.                                                                                                                                                                                                                     |
| FileUploaderItem          | `status="uploading"`, `size="default"`, `iconDescription`, `invalid=false`, `errorSubject=""`, `errorBody=""`, 자동 `id`, `name=""`, `fileSize`. 나머지 네이티브 속성은 바깥 `span`으로 전달한다. 숫자 `fileSize`는 십진 단위로 표시하고 문자열은 그대로 표시한다.                                                                                                                                                                                                                                                                                                 |
| Filename                  | `status="uploading"`, `iconDescription`, `file`, `fileName=""`, `invalid=false`. 상태에 따라 작은 Loading·삭제 버튼과 오류 아이콘·완료 아이콘을 표시한다. 나머지 네이티브 속성은 해당 상태의 Loading·버튼·SVG에 전달한다.                                                                                                                                                                                                                                                                                                                                          |
| FileUploaderSkeleton      | `hideLabelTitle=false`, `hideLabelDescription=false`와 바깥 `div`의 네이티브 속성. 제목·설명 SkeletonText와 기본 높이의 버튼 Skeleton을 표시한다.                                                                                                                                                                                                                                                                                                                                                                                                                  |

버튼은 `primary`, `secondary`, `tertiary`, `ghost`, `danger`, `danger-tertiary`, `danger-ghost`를 모두 제공한다. 고정 Svelte 크기는 `small`, `field`, `default`, `lg`, `xl`이며 v11의 `sm`, `md`, `lg`, `xl`, `2xl` 높이에 각각 대응한다. FileUploaderItem은 `default`, `field`, `small`을 제공한다. 고정 FileUploader의 파일 행은 버튼 크기와 별개로 기본 행 크기를 유지한다.

`icon`이 있고 레이블과 snippet이 없으면 아이콘 전용 버튼이다. 툴팁은 네 방향과 위·아래의 세 정렬을 지원하며, 고정판의 좌·우 정렬은 항상 세로 중앙이다. `hideTooltip`은 시각 설명을 숨기면서 접근성 이름을 유지한다. 독립 버튼은 선택된 파일명 또는 `N files`로 레이블을 바꾸며, 목록을 비우면 최초 레이블로 돌아간다. `disableLabelChanges`는 자동 파일명 변경을 막는다.

## 파일 목록과 이벤트

Svelte 4의 이벤트는 같은 의미의 Svelte 5 콜백으로 옮겼다.

| 부품                      | 콜백                                                                                                                                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| FileUploader              | `onchange(CustomEvent<readonly File[]>)`, `onadd`·`onremove`의 실제 추가·삭제 파일 배열, `onclear(CustomEvent<void>)`, `onrejected`의 `{file, reason}` 배열. 바깥 클릭·마우스와 파일 삭제 버튼의 클릭·키보드를 전달한다. |
| FileUploaderButton        | `onchange`의 현재 전체 파일 배열, `onrejected`의 거절 배열, 숨긴 입력의 `onclick`과 보이는 버튼의 `onkeydown`.                                                                                                           |
| FileUploaderDropContainer | `onadd`와 `onchange` 모두 변경 후 전체 파일 배열. `onrejected`, 입력의 `onclick`, 트리거의 `onkeydown`, 바깥 `ondragover`·`ondragleave`·`ondrop`.                                                                        |
| FileUploaderItem          | `ondelete(CustomEvent<string>)`의 항목 `id`. 행의 마우스 이벤트도 전달한다.                                                                                                                                              |
| Filename                  | 삭제 버튼의 네이티브 `onclick`·`onkeydown`.                                                                                                                                                                              |
| FileUploaderSkeleton      | 바깥 클릭과 마우스 이벤트.                                                                                                                                                                                               |

- `maxFileSize`는 바이트 단위이며 한계와 같은 크기는 허용한다. 초과 파일은 `reason="size"`로 알린다. 중복은 기존 목록의 `name`, `size`, `lastModified`를 비교하며 `reason="duplicate"`로 알린다. 같은 입력 묶음 안의 새 파일끼리는 별도로 제거하지 않는 고정판 동작을 유지한다.
- FileUploader는 버튼이 다시 전달한 기존 File 객체를 유지하면서 새 객체의 중복을 검사한다. `orderFiles`는 끝에 추가, 앞에 추가 또는 `(existing, added)` 함수로 목록 순서를 정한다. File 객체별 안정적인 키를 사용해 재정렬과 삭제 때 다른 행을 다시 만들지 않는다.
- `multiple`은 네이티브 선택기의 다중 선택과 목록의 추가·교체를 정한다. 고정 DropContainer의 `multiple=false`는 새 묶음으로 교체하며, 한 드롭에 들어온 여러 파일을 하나로 잘라내지는 않는다.
- `accept`의 배열·문자열은 네이티브 입력으로 전달한다. 고정판은 드롭 파일의 MIME·확장자를 자동으로 거절하지 않는다. DropContainer의 `validateFiles`는 크기·중복 검사 뒤에 실행하고, 반환에서 빠진 파일은 `reason="invalid"`로 알린다.
- 선택·드롭·외부 바인딩의 최종 목록은 `DataTransfer`로 숨긴 입력에 동기화한다. 따라서 네이티브 폼에는 허용된 현재 목록이 전달된다. 지원하지 않는 브라우저에서는 예외를 막고 컴포넌트 목록을 유지하는 원본 대체 동작을 보존한다.
- 입력을 누를 때 네이티브 값을 먼저 비워 같은 파일을 다시 고를 수 있다. 파일 선택기를 닫아 `cancel`이 발생하면 기존 목록을 입력에 복원한다. 폼 `reset`은 네이티브 파일 입력만 비우며 목록 바인딩을 지우는 별도 API는 아니다.
- FileUploader는 목록 차이를 확인한 뒤 `tick()` 이후 추가·삭제를 알린다. 메서드나 외부 바인딩으로 전체 목록을 비우거나 마지막 행을 삭제하면 `change([])`와 `clear`도 알린다. 단순 외부 재정렬은 추가·삭제로 알리지 않는다.
- `fileSize=true`·`"decimal"`은 십진 단위, `"binary"`는 이진 단위이며 함수는 파일과 인덱스를 받아 표시 문자열을 반환한다. 각 파일의 비동기 진행·오류도 호출자가 `fileStatus` 등 함수로 갱신한다.

## 접근성과 원본 차이

Filename의 `iconDescription`은 문자열 또는 `{file, fileName, status, invalid}`를 받는 함수다. 빈 문자열은 상태별 기본값인 `uploading`, `Remove file`, `Upload complete`로 돌아간다. FileUploaderItem에서는 `file`이 없고 `fileName`은 `name`이다. 이 고정판은 파일명을 기본 접근성 이름에 자동으로 붙이지 않으므로 사용처에서 설명 함수를 제공한다.

드롭 트리거는 원본의 `label[role=button]`을 네이티브 `button[type=button]`으로 옮겼다. 공개 `role`·`tabindex`와 입력 참조·키보드 이벤트는 유지하며 Enter·Space의 네이티브 활성화로 선택기를 연다. 이 구조는 Svelte 5 접근성 진단을 숨기지 않고 버튼 동작을 제공한다. 비활성 입력과 드롭은 새 선택을 막고 탭 순서에서 제외한다. 고정 FileUploader의 `disabled`는 기존 행의 삭제를 막지 않는다.

고유 치수는 `references/carbon-reference/file-uploader-rules.mjs`가 원본에서 추출한다. 파일 행의 크기 표시·작은 크기의 가로 배치는 Svelte 전용 규칙이고, RTL 배치는 논리 간격으로 유지한다. 아이콘 툴팁의 빠른 등장, Loading과 Skeleton 모션은 각각 원본을 사용하며 동작 줄이기 설정을 따른다.

현재 온라인 Svelte 문서의 `minFileSize`, `fullWidth`, `capture`, `directory`, 폼·크기 문맥, DropContainer의 파일 종류 거절, 비활성 행 삭제 방지, 오류 `role=alert`와 파일명 연결, 추가 파일 크기 별칭, `FileDownloadItem`은 고정판 이후 범위다. 이 문서의 완료 범위에 섞지 않으며 [전체 이식](../component-parity.md)에서 별도로 대조한다. 공식 React의 파일명 넘침 툴팁은 아래 범위만 추가했으며 나머지 고정 Svelte 계약을 유지한다.

## 잘린 파일명 전체 설명

2026-10-29에 위 공식 사용·규격·접근성 안내를 다시 확인하고, 공식 React **1.118.0**의 [FileUploaderItem](../../references/carbon-reference/upstream/file-uploader-item-react-1.118.0.tsx)과 [Tooltip](../../references/carbon-reference/upstream/tooltip-react-1.118.0.tsx)을 대조했다. 이 추가 범위는 전체 파일명을 드러내는 Tooltip이며 고정 Svelte의 파일 목록·크기 표시·삭제·상태 API를 다른 React 계약으로 바꾸지 않는다. `Filename`은 상태 아이콘 부품으로 유지하고 파일명이 있는 공통 `FileUploaderRow`에서 설명을 연결한다.

처음 마운트한 뒤와 `name`이 바뀔 때만 실제 파일명 p의 `offsetWidth < scrollWidth`를 측정한다. 잘리지 않으면 기존 p를 유지하고 탭 정지를 추가하지 않는다. 서버에서도 측정하지 않고 기존 p와 전체 문자열을 출력한다. 원본처럼 컨테이너·창 너비나 글꼴 변경만으로 넘침 여부를 다시 결정하지 않는다. 이미 표시한 설명의 래퍼 너비는 원본 반응형 규칙을 계속 따른다.

잘린 이름은 네이티브 버튼 안의 p로 표시하고 같은 전체 이름을 기본 bottom Tooltip의 레이블로 연결한다. Tooltip은 기존 공용 `IconButtonTooltip`의 이벤트·DOM 본체를 재사용하며 아이콘용 외형 대신 공식 기본 외형을 선택한다. hover의 진입·이탈 지연, 즉시 키보드 포커스 표시, Escape 닫기와 Tab 이탈을 유지한다. 파일명 버튼의 Enter·Space는 파일을 삭제하지 않으며 다음 Tab은 기존 삭제 조작으로 이동한다. 파일 크기 표시와 작은 행의 가로 배치도 유지한다.

기본·좁은 화면·오류 래퍼와 버튼 reset은 고정 v11 FileUploader SCSS를 따른다. 고유 치수와 기본 Tooltip 간격·caret, 원본의 410px 이하 전환점은 `file-uploader-rules.mjs`가 추출하고 생성 CSS로 연결한다. 오류 상태는 원본의 별도 너비와 안쪽 여백을 사용한다. 기본 Tooltip의 중앙 정렬·최대 너비·자동 화면 가장자리 보정 없음 정책을 유지한다. 이 정책을 적용한 이식본의 작은 행과 `fileSize` 조합에서는 390px RTL 화면에서 긴 설명의 일부가 화면 밖으로 나가는 것을 확인했다. 작은 행과 파일 크기는 고정 Svelte의 조합이다. 별도 공식 React 1.118.0 Tooltip에 같은 트리거 치수·좌표를 전달한 실제 브라우저 대조에서는 설명 본문의 위치·너비·높이와 화면 밖으로 나간 오른쪽 끝이 이식본과 일치했다. 이 대조는 Tooltip 자체이며 React FileUploader의 같은 파일 크기 조합을 재현한 결과와 구분한다. 설명과 접근성 레이블의 문자열은 전체 파일명이다.

## 검증

독립 화면은 `src/lib/component-preview/FileUploaderPreview.svelte`, 반복 조작은 `scripts/component-tests/file-uploader.mjs`다. 실행 중인 미리보기에서 `npm run test:browser -- file-uploader`로 확인한다. `scripts/tests/file-uploader.test.mjs`는 원본과 파일 검증·단위 표시를 대조하고 여섯 공개 부품의 초기 서버 HTML을 확인한다.

2026-10-28 Chromium의 390·768·1280px × white·g100에서 파일 선택, 드롭, 크기·중복·사용자 검증, 추가·교체·정렬, 외부 파일 바인딩과 안정적인 행, 초기화와 삭제 이벤트, 숨긴 입력의 폼 값, 상태·오류·크기 표시와 snippet, 입력 ref, 모든 버튼 종류·크기·비활성, 아이콘 설명과 Skeleton을 확인했다. RTL의 행 배치, 강제 색상 외곽선, 대비 설정 more·less·custom의 점선, 동작 줄이기의 전환·Skeleton 중지도 확인했다. Enter로 실제 파일 선택기를 열고 CLI의 파일 선택으로 파일을 추가한 뒤 트리거에 포커스가 유지되는 것을 확인했다. 파일 선택 취소는 브라우저 `cancel` 이벤트와 목록 복원 경로를 검사했다. 원본 v11 CSS와 7종 버튼의 기본·호버·포커스·활성 및 중첩 상태를 실제 계산 스타일로 대조했다.

2026-10-29에는 기존 `file-uploader`의 위 여섯 조건을 다시 통과했다. 새 `FileUploaderFilenamePreview.svelte`와 `file-uploader-filename.mjs`도 같은 여섯 조건에서 트리거·간격·본문의 연속 hover와 포커스·Escape·Tab·Enter·Space, 짧은 이름의 탭 제외, 이름 변경 재측정과 resize만으로 재측정하지 않기, 상태·크기·오류의 18개 조합과 파일 크기 표시, 전체 FileUploader의 같은 행 사용, RTL의 행·설명 중앙 정렬과 열린 행 제거를 확인했다. 409·410·411px의 원본 전환점도 확인했다. 닫힌 표와 본문의 가로 넘침, 브라우저 오류·경고가 없었다. 열린 설명의 가장자리 한계는 위 원본 차이로 구분한다.

서버 검증에는 긴 이름의 상태·행 크기·오류 18개 조합을 추가해 고정 Svelte 원본과 파일명·크기·오류 p를 대조했다. 모든 서버 조합은 설명 버튼·Tooltip을 만들기 전의 기존 표시를 유지했다. 원본 치수의 추출과 깨진 선택자·값의 실패, 생성 전환점도 회귀 검사했다.

운영체제 파일 선택기의 모든 동작, 물리 기기 드래그·터치, 화면 낭독기의 실제 낭독과 업로드 서버 API를 확인한 결과는 아니다. 저장소 전체 format·verify는 통합 결과에서 별도로 기록한다.
