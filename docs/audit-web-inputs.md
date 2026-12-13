# 입력·폼 공식 웹 검토

2026-12-14 · Carbon 웹의 Guidelines, Specifications, Accessibility를 기준으로 입력 관련 18개 디렉터리를 검토했다. 링크는 판정한 항목의 원문이다. [보관 번역](../references/docs/components/README.md)은 용어와 항목을 찾는 데 사용했다. 유지 판정은 아래에 명시한 항목에 한정한다. API 이름과 별칭 자체를 Carbon 요구로 간주하지 않는다.

## 수정

- [Dropdown · Sizing / Fluid inputs heights](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines)의 공통 지침에 따라 Dropdown·ComboBox·MultiSelect·검색형 MultiSelect의 메뉴 높이를 통일했다. 포털이나 변형에 따른 높이 예외는 없다. 일반 항목은 필드와 같은 높이, 유동형은 64px, 유동형의 좁은 항목은 40px이다. 포털에서 크기를 중간으로 초기화하던 분기를 없애고 가상 목록의 행 높이 계산에도 같은 값을 적용했다.

- [Search · Sizing / Default input heights](https://www.carbondesignsystem.com/building-blocks/core/components/search/guidelines)에서 기본 중간 크기는 40px이다. 검색과 Skeleton의 미지정 높이를 48px에서 40px로 바꿨다. Fluid는 64px이다.
- [File uploader · Sizing, Drop zone](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/guidelines) 및 [규격 · Sizes](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/specifications)에 따라 기본 40px, 선택 가능한 높이 32·40·48px로 버튼·파일 행·Skeleton을 맞췄다. 버튼의 lg·xl은 48px에 대응한다. 드롭은 기본 복수다. 한 개로 제한하면 유효한 첫 파일을 채택한다. 여러 파일 중 우선순위는 구현 선택이다. [접근성 · Development considerations](https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader/accessibility)에 따라 삭제 버튼에서 대상 파일명을 확인할 수 있게 했다.
- [Text input · Keyboard interaction](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/accessibility)에서 한 줄은 포커스 시 기존 내용을 선택한다. TextInput과 PasswordInput의 기본값을 바꿨다. TextArea는 자동으로 선택하지 않는다.
- [Number input · Default values](https://www.carbondesignsystem.com/building-blocks/core/components/number-input/guidelines)는 빈 초기값을 피하고 보통 1을 권한다. 입력값 생략 시 1을 기본으로 삼았다. 범위·시작값·증감 단계를 반영한다. 명시한 0과 빈 값, 빈 값 허용을 구분한다.
- [Slider · Keyboard](https://www.carbondesignsystem.com/building-blocks/core/components/slider/guidelines)는 Shift와 방향키로 기본 10단계를 이동한다. 전체 범위를 나누던 계산을 단계 배수로 바꿨다. [접근성 · Error handling](https://www.carbondesignsystem.com/building-blocks/core/components/slider/accessibility)에 따라 범위 입력을 허용값으로 조정하면 사용자에게 알린다. 읽기 전용에서 숫자 입력을 숨겨도 핸들로 이동해 값을 확인할 수 있다.

## 유지와 확인 한계

- [Checkbox · Keyboard interactions](https://www.carbondesignsystem.com/building-blocks/core/components/checkbox/accessibility)는 개별 Tab과 Space, [Radio button · Keyboard interaction](https://www.carbondesignsystem.com/building-blocks/core/components/radio-button/accessibility)은 그룹 내 한 번의 Tab과 방향키 선택, [Toggle · Keyboard interaction](https://www.carbondesignsystem.com/building-blocks/core/components/toggle/accessibility)은 Enter·Space 전환과 작은 크기의 체크 표시를 유지한다. 라디오의 세로 배치는 권장 사항이며 가로도 허용한다.
- [Dropdown · Sizing](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines) 및 [Keyboard interactions](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/accessibility)에 따라 기본 40px, 명시한 폼 크기, 단일 선택의 열기와 선택, 다중 선택의 항목 전환, ComboBox의 Space 문자 입력과 Esc 지우기를 유지한다. ListBox의 내부 이벤트 전달 방식과 가상화 기준은 웹에 없다.
- [Select · Anatomy](https://www.carbondesignsystem.com/building-blocks/core/components/select/guidelines)는 빈 첫 항목이나 첫 선택지 사전 선택을 허용한다. 네이티브 선택과 명시적 빈 항목을 유지한다.
- [Date picker · Default input heights](https://www.carbondesignsystem.com/building-blocks/core/components/date-picker/guidelines)의 날짜·시간 32·40·48px와 달력 크기 독립성을 유지한다. 시간대와 오전·오후 선택은 호출자가 구성한다. 달력 엔진 옵션과 장식·삭제·상태 아이콘 동시 배치의 정확한 여백은 미확인이다.
- [Form · Development considerations](https://www.carbondesignsystem.com/building-blocks/core/components/form/accessibility)에 따라 Form과 FluidForm은 네이티브 폼을 사용한다. [Form · Anatomy](https://www.carbondesignsystem.com/building-blocks/core/components/form/guidelines)의 레이블·도움말·필수 표시 문구는 사용 맥락에 따라 지정한다. 그룹별 여백 옵션 이름과 내부 문맥 전달은 웹이 정하지 않는다.
- [Text input · Text area](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/guidelines)의 여러 줄 높이 조절과 [Keyboard interaction](https://www.carbondesignsystem.com/building-blocks/core/components/text-input/accessibility)의 비밀번호 전환을 유지한다. CopyInput 독립 규격, 장식 별칭 우선순위, 입력별 프레임워크 이벤트 순서는 웹에서 확인하지 못했다.

## 검증 범위

Chromium 390·768·1280px, white·g100에서 파일 선택·드롭, 검색, 한 줄·비밀번호 포커스, 숫자 기본값과 폼 제출, 슬라이더 키보드·포인터·보정·값 설명을 확인했다. 파일 업로더와 슬라이더의 서버 렌더링 검사도 통과했다. [포털 조작 검증](../scripts/component-tests/dropdown-portal.mjs)은 기본 테마에서 세 너비와 네 변형, 일반 32·48px 및 유동형 64·40px, 포털 켬·끔을 조합한 96건을 통과했다. 방향키로 열고 실제 포털 사용 여부와 두 항목의 높이를 확인한 뒤 Esc로 닫았다. 미수정 항목은 정적 검토다. 물리 기기와 화면 낭독기 실제 음성은 확인하지 않았다.
